"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import {
    Mic, MicOff, PhoneCall, Users, Radio, BellRing, Download,
    Volume2, VolumeX, ArrowLeft, LogOut, Play, ShieldCheck, AlertTriangle, Clock,
    Video, VideoOff, Building2, Laptop, FileText, Copy, Check, Trash2, Send
} from "lucide-react";

interface Participant {
    userId: string;
    userName: string;
    role: string;
    mode: "TRONCO" | "RAMA";
    muted: boolean;
    cameraOn?: boolean;
    isSpeaking: boolean;
    clientLabel?: string;
    modeSinceMs: number;
    lastSeenMs: number;
}

interface OfficeEvent {
    id: string;
    userId: string;
    userName: string;
    kind: string;
    mode: "TRONCO" | "RAMA";
    clientLabel?: string;
    timestamp: string;
}

interface OfficeClip {
    id: string;
    userId: string;
    userName: string;
    mode: "TRONCO" | "RAMA";
    clientLabel?: string;
    url: string;
    startedAt: string;
    endedAt: string;
    durationSec: number;
    spokenSec: number;
    sizeBytes: number;
}

interface LocalClip {
    id: string;
    mode: "TRONCO" | "RAMA";
    clientLabel: string;
    url: string;
    durationSec: number;
    spokenSec: number;
    at: string;
    uploaded: boolean;
}

interface TranscriptEntry {
    id: string;
    userId: string;
    userName: string;
    mode: "TRONCO" | "RAMA";
    clientLabel?: string;
    text: string;
    timestamp: string;
}

const RTC_CONFIG: RTCConfiguration = {
    iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }],
};

function fmtClock(sec: number): string {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return h > 0
        ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`
        : `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function quitoTimeStr(iso: string): string {
    try {
        const d = new Date(new Date(iso).getTime() - 5 * 3600 * 1000);
        return d.toISOString().slice(11, 16);
    } catch {
        return "--:--";
    }
}

function RemotePeerTile({
    stream,
    label,
    isRama,
    hasVideo,
    volume,
}: {
    stream: MediaStream;
    label: string;
    isRama: boolean;
    hasVideo: boolean;
    volume: number;
}) {
    const vidRef = useRef<HTMLVideoElement | null>(null);
    useEffect(() => {
        const el = vidRef.current;
        if (!el) return;
        el.srcObject = stream;
        el.volume = volume;
        el.play().catch(() => {});
    }, [stream, volume]);

    return (
        <div className={`relative rounded-xl overflow-hidden border bg-[#09101f] aspect-video flex items-center justify-center ${
            isRama ? "border-amber-400/60" : "border-slate-700/80"
        }`}>
            <video
                ref={vidRef}
                autoPlay
                playsInline
                className={`w-full h-full object-cover ${hasVideo && !isRama ? "opacity-100" : "opacity-0 absolute"}`}
            />
            {(!hasVideo || isRama) && (
                <div className="flex flex-col items-center gap-1 text-slate-400">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-extrabold ${
                        isRama ? "bg-amber-500/20 text-amber-300" : "bg-emerald-500/20 text-emerald-300"
                    }`}>
                        {label.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="text-[10px] font-bold">
                        {isRama ? "En RAMA (privado)" : "Solo audio"}
                    </span>
                </div>
            )}
            <div className="absolute bottom-1.5 left-1.5 right-1.5 flex items-center justify-between">
                <span className="text-[10px] font-bold bg-black/65 text-white px-2 py-0.5 rounded-full truncate">
                    {label}
                </span>
                <span className={`w-2 h-2 rounded-full ${isRama ? "bg-amber-400" : "bg-emerald-400"}`} />
            </div>
        </div>
    );
}

export default function OfficeClient({
    meId,
    meName,
    isAdmin,
    embedded = false,
}: {
    meId: string;
    meName: string;
    isAdmin: boolean;
    embedded?: boolean;
}) {
    const [joined, setJoined] = useState(false);
    const [mode, setMode] = useState<"TRONCO" | "RAMA">("TRONCO");
    const [muted, setMuted] = useState(false);
    const [cameraOn, setCameraOn] = useState(false);
    const [keepLowTrunk, setKeepLowTrunk] = useState(false);
    const [clientLabel, setClientLabel] = useState("");
    const [micError, setMicError] = useState("");
    const [audioLevel, setAudioLevel] = useState(0);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [modeSinceMs, setModeSinceMs] = useState(Date.now());
    const [nowMs, setNowMs] = useState(Date.now());
    const [mySpokenToday, setMySpokenToday] = useState({ troncoSec: 0, ramaSec: 0 });
    const [localClips, setLocalClips] = useState<LocalClip[]>([]);
    const [remoteStreams, setRemoteStreams] = useState<Record<string, MediaStream>>({});

    // Server synced data
    const [dateFilter, setDateFilter] = useState("");
    const [participants, setParticipants] = useState<Participant[]>([]);
    const [events, setEvents] = useState<OfficeEvent[]>([]);
    const [clips, setClips] = useState<OfficeClip[]>([]);
    const [spokenByUser, setSpokenByUser] = useState<Record<string, { userName: string; troncoSec: number; ramaSec: number }>>({});
    const [livekitConfigured, setLivekitConfigured] = useState(false);
    const [pendingPing, setPendingPing] = useState<{ fromName: string; message: string; atIso: string } | null>(null);
    const [playingClipUrl, setPlayingClipUrl] = useState<string | null>(null);
    const [selectedBranchClip, setSelectedBranchClip] = useState<OfficeClip | null>(null);

    // Real-time Meeting Transcript (Web Speech API + Neon sync)
    const [transcriptEnabled, setTranscriptEnabled] = useState(true);
    const [transcriptSupported, setTranscriptSupported] = useState(true);
    const [transcriptLang, setTranscriptLang] = useState<"es-EC" | "es-419" | "es-ES" | "en-US">("es-EC");
    const [transcriptEntries, setTranscriptEntries] = useState<TranscriptEntry[]>([]);
    const [interimText, setInterimText] = useState("");
    const [transcriptStatus, setTranscriptStatus] = useState<"off" | "listening" | "paused" | "error" | "unsupported">("off");
    const [transcriptError, setTranscriptError] = useState("");
    const [transcriptFilter, setTranscriptFilter] = useState<"ALL" | "TRONCO" | "RAMA">("ALL");
    const [manualNote, setManualNote] = useState("");
    const [copiedTranscript, setCopiedTranscript] = useState(false);
    const [sttRetryNonce, setSttRetryNonce] = useState(0);
    const [sttEngine, setSttEngine] = useState<"browser" | "server">("browser");
    const transcriptEndRef = useRef<HTMLDivElement | null>(null);
    const recognitionRef = useRef<any>(null);
    const transcriptPermDeniedRef = useRef(false);
    const transcriptNetworkFailedRef = useRef(false);

    // Quito Server Clock, Schedule (09:30–17:00, lunch 13:00–14:00), Admin Overrides & 1h15m Break Prompt
    const [schedule, setSchedule] = useState<{
        isOpen: boolean;
        reason: string;
        label: string;
        quitoTime: string;
        quitoDate: string;
        openUntilMs: number | null;
        breakUntilMs: number | null;
    } | null>(null);
    const serverOffsetMsRef = useRef<number>(0);
    const [sessionStartedAtMs, setSessionStartedAtMs] = useState<number | null>(null);
    const [breakPromptDismissedAt, setBreakPromptDismissedAt] = useState<number>(0);
    const [breakPromptOpen, setBreakPromptOpen] = useState(false);
    const [customExtendMin, setCustomExtendMin] = useState<string>("30");
    const [controlBusy, setControlBusy] = useState(false);

    // Refs for audio, video, WebRTC mesh & MediaRecorder
    const streamRef = useRef<MediaStream | null>(null);
    const videoStreamRef = useRef<MediaStream | null>(null);
    const localVideoRef = useRef<HTMLVideoElement | null>(null);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const recChunksRef = useRef<Blob[]>([]);
    const recMetaRef = useRef<{ mode: "TRONCO" | "RAMA"; clientLabel: string; startedAt: string; spokenSec: number }>({
        mode: "TRONCO",
        clientLabel: "",
        startedAt: new Date().toISOString(),
        spokenSec: 0,
    });
    const peersRef = useRef<Record<string, RTCPeerConnection>>({});
    const remoteAudioElsRef = useRef<Record<string, HTMLAudioElement>>({});
    const audioContainerRef = useRef<HTMLDivElement | null>(null);
    const pendingSpokenRef = useRef(0);
    const modeRef = useRef<"TRONCO" | "RAMA">("TRONCO");
    const mutedRef = useRef(false);
    const cameraOnRef = useRef(false);
    const clientLabelRef = useRef("");
    const isSpeakingRef = useRef(false);
    const joinedRef = useRef(false);
    const keepLowTrunkRef = useRef(false);
    const modeSinceRef = useRef(Date.now());
    const lastPingIsoRef = useRef("");
    const chunkTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const analyserRafRef = useRef<number | null>(null);
    const audioCtxRef = useRef<AudioContext | null>(null);

    modeRef.current = mode;
    mutedRef.current = muted;
    cameraOnRef.current = cameraOn;
    clientLabelRef.current = clientLabel;
    isSpeakingRef.current = isSpeaking;
    joinedRef.current = joined;
    keepLowTrunkRef.current = keepLowTrunk;
    modeSinceRef.current = modeSinceMs;

    // Gentle chime for supervisor "Llamar de vuelta" ping
    const playPingChime = () => {
        try {
            const Ctx = window.AudioContext || (window as any).webkitAudioContext;
            const ctx = new Ctx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(660, ctx.currentTime);
            osc.frequency.setValueAtTime(880, ctx.currentTime + 0.14);
            gain.gain.setValueAtTime(0.12, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.45);
        } catch {
            // ignore autoplay block
        }
    };

    const applyAudioRouting = useCallback((nextMode: "TRONCO" | "RAMA", nextMuted: boolean, lowTrunk: boolean) => {
        // Outgoing mic to group peers: ON only when in TRONCO and not muted
        const stream = streamRef.current;
        if (stream) {
            stream.getAudioTracks().forEach((t) => {
                // Keep raw track active for local MediaRecorder; mute outbound via peer sender tracks!
                t.enabled = true;
            });
        }
        Object.values(peersRef.current).forEach((pc) => {
            pc.getSenders().forEach((sender) => {
                if (sender.track && sender.track.kind === "audio") {
                    sender.track.enabled = nextMode === "TRONCO" && !nextMuted;
                }
                if (sender.track && sender.track.kind === "video") {
                    sender.track.enabled = nextMode === "TRONCO" && cameraOnRef.current;
                }
            });
        });
        // Incoming group audio volume is applied reactively in RemotePeerTile
        Object.values(remoteAudioElsRef.current).forEach((el) => {
            el.volume = nextMode === "TRONCO" ? 1.0 : lowTrunk ? 0.15 : 0.0;
        });
    }, []);

    const uploadRecordedBlob = useCallback(async (blob: Blob, meta: { mode: "TRONCO" | "RAMA"; clientLabel: string; startedAt: string; spokenSec: number }) => {
        if (blob.size < 1200) return; // skip tiny empty headers
        const endedAt = new Date().toISOString();
        const durationSec = Math.max(1, Math.round((new Date(endedAt).getTime() - new Date(meta.startedAt).getTime()) / 1000));
        const localUrl = URL.createObjectURL(blob);
        const clipId = `loc_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;

        setLocalClips((prev) => [
            {
                id: clipId,
                mode: meta.mode,
                clientLabel: meta.clientLabel,
                url: localUrl,
                durationSec,
                spokenSec: meta.spokenSec,
                at: quitoTimeStr(meta.startedAt),
                uploaded: false,
            },
            ...prev,
        ].slice(0, 20));

        try {
            const fd = new FormData();
            const ext = blob.type.includes("ogg") ? "ogg" : blob.type.includes("mp4") ? "mp4" : "webm";
            fd.append("file", new File([blob], `oficina_${meta.mode}.${ext}`, { type: blob.type || "audio/webm" }));
            fd.append("mode", meta.mode);
            fd.append("clientLabel", meta.clientLabel);
            fd.append("startedAt", meta.startedAt);
            fd.append("endedAt", endedAt);
            fd.append("durationSec", String(durationSec));
            fd.append("spokenSec", String(Math.round(meta.spokenSec)));
            const res = await fetch("/api/oficina/chunks", { method: "POST", body: fd });
            if (res.ok) {
                setLocalClips((prev) => prev.map((c) => (c.id === clipId ? { ...c, uploaded: true } : c)));
            }
        } catch {
            // Keep local downloadable copy intact
        }
    }, []);

    const startNewSegment = useCallback((nextMode: "TRONCO" | "RAMA", label: string) => {
        const stream = streamRef.current;
        if (!stream) return;

        // Flush previous recorder cleanly
        const prevRec = recorderRef.current;
        if (prevRec && prevRec.state !== "inactive") {
            const closingMeta = { ...recMetaRef.current };
            const closingChunks = [...recChunksRef.current];
            prevRec.ondataavailable = (ev) => {
                if (ev.data && ev.data.size > 0) closingChunks.push(ev.data);
            };
            prevRec.onstop = () => {
                const blob = new Blob(closingChunks, { type: prevRec.mimeType || "audio/webm" });
                uploadRecordedBlob(blob, closingMeta);
            };
            try { prevRec.stop(); } catch { /* ignore */ }
        }

        // Start fresh isolated segment
        recChunksRef.current = [];
        recMetaRef.current = {
            mode: nextMode,
            clientLabel: nextMode === "RAMA" ? label : "",
            startedAt: new Date().toISOString(),
            spokenSec: 0,
        };
        const mimeOptions = ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];
        const chosenMime = mimeOptions.find((m) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(m));
        try {
            const rec = new MediaRecorder(stream, {
                ...(chosenMime ? { mimeType: chosenMime } : {}),
                audioBitsPerSecond: 32000,
            });
            rec.ondataavailable = (ev) => {
                if (ev.data && ev.data.size > 0) recChunksRef.current.push(ev.data);
            };
            rec.start();
            recorderRef.current = rec;
        } catch {
            recorderRef.current = null;
        }
    }, [uploadRecordedBlob]);

    const sendSignal = async (toId: string, type: string, payload: any) => {
        await fetch("/api/oficina/signal", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ toId, type, payload }),
        }).catch(() => {});
    };

    const capVideoBitrate = async (sender: RTCRtpSender) => {
        try {
            const params = sender.getParameters();
            if (!params.encodings || params.encodings.length === 0) {
                params.encodings = [{}];
            }
            params.encodings[0].maxBitrate = 180000; // ~180 kbps ultra-low bandwidth
            await sender.setParameters(params);
        } catch {
            // Browser may not support setParameters yet
        }
    };

    const ensurePeer = useCallback((remoteId: string, createOffer: boolean) => {
        if (peersRef.current[remoteId]) return peersRef.current[remoteId];
        const pc = new RTCPeerConnection(RTC_CONFIG);
        peersRef.current[remoteId] = pc;

        const stream = streamRef.current;
        if (stream) {
            stream.getAudioTracks().forEach((track) => {
                const sender = pc.addTrack(track, stream);
                if (sender.track) {
                    sender.track.enabled = modeRef.current === "TRONCO" && !mutedRef.current;
                }
            });
        }

        const vStream = videoStreamRef.current;
        if (vStream) {
            vStream.getVideoTracks().forEach((vTrack) => {
                const sender = pc.addTrack(vTrack, vStream);
                if (sender.track) {
                    sender.track.enabled = modeRef.current === "TRONCO" && cameraOnRef.current;
                }
                capVideoBitrate(sender);
            });
        }

        pc.onicecandidate = (e) => {
            if (e.candidate) sendSignal(remoteId, "ice", e.candidate);
        };

        pc.ontrack = (e) => {
            setRemoteStreams((prev) => {
                const existing = prev[remoteId];
                const merged = existing ? new MediaStream(existing.getTracks()) : new MediaStream();
                if (!merged.getTracks().some((t) => t.id === e.track.id)) {
                    merged.addTrack(e.track);
                }
                e.track.onended = () => {
                    setRemoteStreams((p2) => {
                        const cur = p2[remoteId];
                        if (!cur) return p2;
                        const cleaned = new MediaStream(cur.getTracks().filter((t) => t.id !== e.track.id));
                        return { ...p2, [remoteId]: cleaned };
                    });
                };
                return { ...prev, [remoteId]: merged };
            });
        };

        pc.onconnectionstatechange = () => {
            if (pc.connectionState === "failed" || pc.connectionState === "closed") {
                try { pc.close(); } catch { /* ignore */ }
                delete peersRef.current[remoteId];
                setRemoteStreams((prev) => {
                    const copy = { ...prev };
                    delete copy[remoteId];
                    return copy;
                });
            }
        };

        if (createOffer) {
            pc.createOffer()
                .then((offer) => pc.setLocalDescription(offer).then(() => sendSignal(remoteId, "offer", offer)))
                .catch(() => {});
        }
        return pc;
    }, []);

    const joinOffice = async () => {
        setMicError("");
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
                video: false,
            });
            streamRef.current = stream;

            // Voice Activity Detection + real-time bar visualizer
            const Ctx = window.AudioContext || (window as any).webkitAudioContext;
            const ctx = new Ctx();
            audioCtxRef.current = ctx;
            const src = ctx.createMediaStreamSource(stream);
            const analyser = ctx.createAnalyser();
            analyser.fftSize = 256;
            src.connect(analyser);
            const dataArr = new Uint8Array(analyser.frequencyBinCount);
            let lastFrame = performance.now();

            const tickVad = () => {
                const now = performance.now();
                const dt = Math.min(0.25, (now - lastFrame) / 1000);
                lastFrame = now;
                analyser.getByteFrequencyData(dataArr);
                const avg = dataArr.reduce((a, b) => a + b, 0) / dataArr.length;
                const norm = Math.min(100, Math.round((avg / 90) * 100));
                setAudioLevel(norm);
                const speaking = norm > 18 && !(modeRef.current === "TRONCO" && mutedRef.current);
                setIsSpeaking(speaking);
                if (speaking) {
                    pendingSpokenRef.current += dt;
                    recMetaRef.current.spokenSec += dt;
                }
                analyserRafRef.current = requestAnimationFrame(tickVad);
            };
            tickVad();

            const tNow = Date.now();
            setMode("TRONCO");
            setModeSinceMs(tNow);
            setJoined(true);
            startNewSegment("TRONCO", "");

            // Rotate TRONCO chunks every 30s so crashes never lose audio (zero Z662!)
            if (chunkTimerRef.current) clearInterval(chunkTimerRef.current);
            chunkTimerRef.current = setInterval(() => {
                if (joinedRef.current && modeRef.current === "TRONCO") {
                    startNewSegment("TRONCO", "");
                }
            }, 30000);

            await fetch("/api/oficina/state", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "switch", mode: "TRONCO", muted: false, modeSinceMs: tNow }),
            });
        } catch (err: any) {
            setMicError(
                err?.name === "NotAllowedError"
                    ? "Permiso de micrófono bloqueado. Habilítalo en el candado del navegador y cierra Zoom si lo tienes abierto."
                    : "No se pudo abrir el micrófono. Verifica que Zoom u otra app no lo tenga ocupado."
            );
        }
    };

    const leaveOffice = async () => {
        if (chunkTimerRef.current) clearInterval(chunkTimerRef.current);
        if (analyserRafRef.current) cancelAnimationFrame(analyserRafRef.current);
        // Save final active clip cleanly
        const rec = recorderRef.current;
        if (rec && rec.state !== "inactive") {
            const closingMeta = { ...recMetaRef.current };
            const closingChunks = [...recChunksRef.current];
            rec.ondataavailable = (ev) => {
                if (ev.data && ev.data.size > 0) closingChunks.push(ev.data);
            };
            rec.onstop = () => {
                uploadRecordedBlob(new Blob(closingChunks, { type: rec.mimeType || "audio/webm" }), closingMeta);
            };
            try { rec.stop(); } catch { /* ignore */ }
        }
        recorderRef.current = null;
        Object.values(peersRef.current).forEach((pc) => { try { pc.close(); } catch { /* ignore */ } });
        peersRef.current = {};
        Object.values(remoteAudioElsRef.current).forEach((el) => el.remove());
        remoteAudioElsRef.current = {};
        if (streamRef.current) {
            streamRef.current.getTracks().forEach((t) => t.stop());
            streamRef.current = null;
        }
        if (videoStreamRef.current) {
            videoStreamRef.current.getTracks().forEach((t) => t.stop());
            videoStreamRef.current = null;
        }
        setRemoteStreams({});
        if (audioCtxRef.current) {
            try { await audioCtxRef.current.close(); } catch { /* ignore */ }
            audioCtxRef.current = null;
        }
        setJoined(false);
        setCameraOn(false);
        setAudioLevel(0);
        setIsSpeaking(false);
        await fetch("/api/oficina/state", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "leave" }),
        }).catch(() => {});
    };

    const handleSwitchMode = async (nextMode: "TRONCO" | "RAMA") => {
        if (!joined || nextMode === mode) return;
        const tNow = Date.now();
        setMode(nextMode);
        setModeSinceMs(tNow);
        applyAudioRouting(nextMode, muted, keepLowTrunk);
        startNewSegment(nextMode, clientLabel);
        await fetch("/api/oficina/state", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                action: "switch",
                mode: nextMode,
                muted,
                clientLabel: nextMode === "RAMA" ? clientLabel : "",
                modeSinceMs: tNow,
            }),
        }).catch(() => {});
    };

    const toggleMute = () => {
        const next = !muted;
        setMuted(next);
        applyAudioRouting(mode, next, keepLowTrunk);
    };

    const toggleKeepLow = () => {
        const next = !keepLowTrunk;
        setKeepLowTrunk(next);
        applyAudioRouting(mode, muted, next);
    };

    const toggleCamera = async () => {
        if (!joined) return;
        if (cameraOn) {
            if (videoStreamRef.current) {
                videoStreamRef.current.getTracks().forEach((t) => t.stop());
                videoStreamRef.current = null;
            }
            if (localVideoRef.current) localVideoRef.current.srcObject = null;
            Object.values(peersRef.current).forEach((pc) => {
                pc.getSenders().forEach((s) => {
                    if (s.track && s.track.kind === "video") {
                        s.track.enabled = false;
                        try { pc.removeTrack(s); } catch { /* ignore */ }
                    }
                });
                pc.createOffer()
                    .then((offer) => {
                        const peerId = Object.keys(peersRef.current).find((k) => peersRef.current[k] === pc);
                        if (!peerId) return;
                        return pc.setLocalDescription(offer).then(() => sendSignal(peerId, "offer", offer));
                    })
                    .catch(() => {});
            });
            setCameraOn(false);
            cameraOnRef.current = false;
            return;
        }

        try {
            const vStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 320, max: 426 },
                    height: { ideal: 240, max: 240 },
                    frameRate: { ideal: 12, max: 15 },
                },
                audio: false,
            });
            videoStreamRef.current = vStream;
            setCameraOn(true);
            cameraOnRef.current = true;
            setTimeout(() => {
                if (localVideoRef.current && videoStreamRef.current) {
                    localVideoRef.current.srcObject = videoStreamRef.current;
                    localVideoRef.current.play().catch(() => {});
                }
            }, 50);

            const vTrack = vStream.getVideoTracks()[0];
            if (vTrack) {
                vTrack.enabled = modeRef.current === "TRONCO";
                for (const [peerId, pc] of Object.entries(peersRef.current)) {
                    const existingVideoSender = pc.getSenders().find((s) => s.track && s.track.kind === "video");
                    if (existingVideoSender) {
                        await existingVideoSender.replaceTrack(vTrack);
                        await capVideoBitrate(existingVideoSender);
                    } else {
                        const sender = pc.addTrack(vTrack, vStream);
                        await capVideoBitrate(sender);
                    }
                    const offer = await pc.createOffer();
                    await pc.setLocalDescription(offer);
                    await sendSignal(peerId, "offer", offer);
                }
            }
        } catch {
            setMicError("No se pudo encender la cámara (verifica permisos o si Zoom la tiene ocupada).");
        }
    };

    const sendRecallPing = async (targetUserId: string) => {
        await fetch("/api/oficina/state", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "ping", targetUserId }),
        });
    };

    const dismissPing = async () => {
        setPendingPing(null);
        await fetch("/api/oficina/state", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "ack_ping" }),
        }).catch(() => {});
    };

    // 1-second UI clock
    useEffect(() => {
        const t = setInterval(() => setNowMs(Date.now()), 1000);
        return () => clearInterval(t);
    }, []);

    // Keep local preview video element synced cleanly
    useEffect(() => {
        const el = localVideoRef.current;
        if (!el) return;
        if (cameraOn && videoStreamRef.current) {
            el.srcObject = videoStreamRef.current;
            el.play().catch(() => {});
        } else {
            el.srcObject = null;
        }
    }, [cameraOn, mode, joined]);

    // State polling + Heartbeat + WebRTC signaling loop
    useEffect(() => {
        let stopped = false;
        const pollState = async () => {
            try {
                if (joinedRef.current) {
                    const delta = Math.round(pendingSpokenRef.current * 10) / 10;
                    pendingSpokenRef.current = 0;
                    await fetch("/api/oficina/state", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            action: "heartbeat",
                            mode: modeRef.current,
                            muted: mutedRef.current,
                            cameraOn: cameraOnRef.current,
                            isSpeaking: isSpeakingRef.current,
                            clientLabel: clientLabelRef.current,
                            modeSinceMs: modeSinceRef.current,
                            spokenDeltaSec: delta,
                        }),
                    });
                }

                const qs = dateFilter ? `?date=${encodeURIComponent(dateFilter)}` : "";
                const res = await fetch(`/api/oficina/state${qs}`);
                if (!res.ok || stopped) return;
                const data = await res.json();
                setParticipants(data.participants || []);
                setEvents(data.events || []);
                setClips(data.clips || []);
                setSpokenByUser(data.spokenByUser || {});
                setLivekitConfigured(Boolean(data.livekitConfigured));
                if (typeof data.serverNowMs === "number") {
                    serverOffsetMsRef.current = data.serverNowMs - Date.now();
                }
                if (data.schedule) setSchedule(data.schedule);
                if (!dateFilter && data.date) setDateFilter(data.date);
                const mine = data.spokenByUser?.[meId];
                if (mine) setMySpokenToday({ troncoSec: Math.round(mine.troncoSec || 0), ramaSec: Math.round(mine.ramaSec || 0) });

                if (data.pendingPing) {
                    setPendingPing(data.pendingPing);
                    if (data.pendingPing.atIso !== lastPingIsoRef.current) {
                        lastPingIsoRef.current = data.pendingPing.atIso;
                        playPingChime();
                    }
                } else {
                    setPendingPing(null);
                }

                // Initiate WebRTC mesh offers deterministically (higher ID offers)
                if (joinedRef.current) {
                    for (const p of (data.participants || []) as Participant[]) {
                        if (p.userId !== meId && !peersRef.current[p.userId] && meId > p.userId) {
                            ensurePeer(p.userId, true);
                        }
                    }
                }
            } catch {
                // ignore transient network errors
            }
        };

        const pollSignals = async () => {
            if (!joinedRef.current || stopped) return;
            try {
                const res = await fetch("/api/oficina/signal");
                if (!res.ok) return;
                const data = await res.json();
                for (const msg of data.messages || []) {
                    const pc = ensurePeer(msg.fromId, false);
                    if (msg.type === "offer") {
                        if (pc.signalingState !== "stable") {
                            if (meId > msg.fromId) {
                                // Polite tie-breaker: rollback own pending offer? Higher ID wins -> ignore incoming
                                continue;
                            }
                            await pc.setLocalDescription({ type: "rollback" } as RTCSessionDescriptionInit).catch(() => {});
                        }
                        await pc.setRemoteDescription(new RTCSessionDescription(msg.payload));
                        const answer = await pc.createAnswer();
                        await pc.setLocalDescription(answer);
                        await sendSignal(msg.fromId, "answer", answer);
                    } else if (msg.type === "answer") {
                        if (pc.signalingState === "have-local-offer") {
                            await pc.setRemoteDescription(new RTCSessionDescription(msg.payload));
                        }
                    } else if (msg.type === "ice") {
                        await pc.addIceCandidate(new RTCIceCandidate(msg.payload)).catch(() => {});
                    }
                }
            } catch {
                // ignore
            }
        };

        pollState();
        const sInt = setInterval(() => {
            if (typeof document !== "undefined" && document.hidden) return;
            pollState();
        }, 8000);
        const wInt = setInterval(() => {
            if (typeof document !== "undefined" && document.hidden) return;
            pollSignals();
        }, 2500);
        return () => {
            stopped = true;
            clearInterval(sInt);
            clearInterval(wInt);
        };
    }, [meId, dateFilter, ensurePeer]);

    // Post a finalized transcript line or quick meeting note to Neon
    const submitTranscriptLine = useCallback(async (rawText: string) => {
        const clean = rawText.replace(/\s+/g, " ").trim();
        if (!clean) return;
        try {
            const res = await fetch("/api/oficina/transcript", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    text: clean,
                    mode: modeRef.current,
                    clientLabel: modeRef.current === "RAMA" ? clientLabelRef.current : undefined,
                }),
            });
            if (res.ok) {
                const data = await res.json();
                if (data?.entry) {
                    setTranscriptEntries((prev) =>
                        prev.some((x) => x.id === data.entry.id) ? prev : [...prev, data.entry]
                    );
                }
            }
        } catch {
            // transient network error
        }
    }, []);

    // Poll shared meeting transcript (pauses when tab is hidden)
    useEffect(() => {
        let stopped = false;
        const pollTranscript = async () => {
            if (stopped) return;
            if (typeof document !== "undefined" && document.hidden) return;
            try {
                const q = dateFilter ? `?date=${encodeURIComponent(dateFilter)}` : "";
                const res = await fetch(`/api/oficina/transcript${q}`);
                if (!res.ok) return;
                const data = await res.json();
                if (!stopped && Array.isArray(data.entries)) {
                    setTranscriptEntries(data.entries);
                }
            } catch {
                // ignore
            }
        };
        pollTranscript();
        const tInt = setInterval(pollTranscript, 6000);
        return () => {
            stopped = true;
            clearInterval(tInt);
        };
    }, [dateFilter]);

    // Auto-scroll transcript feed when new entries arrive
    useEffect(() => {
        if (transcriptEndRef.current) {
            transcriptEndRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
        }
    }, [transcriptEntries.length, interimText]);

    // Real-time STT listener: native Web Speech API first, automatic server AI fallback (Edge/Brave/Firefox/blocked networks)
    useEffect(() => {
        if (!joined || !transcriptEnabled || muted) {
            if (recognitionRef.current) {
                try { recognitionRef.current.onend = null; recognitionRef.current.stop(); } catch { /* ignore */ }
                recognitionRef.current = null;
            }
            setInterimText("");
            setTranscriptStatus(!joined ? "off" : "paused");
            return;
        }

        if (transcriptPermDeniedRef.current) {
            setTranscriptStatus("error");
            return;
        }

        const w = typeof window !== "undefined" ? (window as any) : null;
        const SpeechRec = w ? w.SpeechRecognition || w.webkitSpeechRecognition : null;

        // If browser lacks Web Speech API or it failed with network error, switch to server AI engine
        if (sttEngine === "browser" && (!SpeechRec || transcriptNetworkFailedRef.current)) {
            setTranscriptSupported(true);
            setTranscriptError("");
            setSttEngine("server");
            return;
        }

        // --- ENGINE 2: SERVER-SIDE AI TRANSCRIPTION (Works on Edge, Chrome, Brave, Firefox, Mobile) ---
        if (sttEngine === "server") {
            setTranscriptSupported(true);
            const stream = streamRef.current;
            if (!stream || typeof MediaRecorder === "undefined") {
                setTranscriptStatus("paused");
                return;
            }

            let active = true;
            let recorder: MediaRecorder | null = null;
            let loopTimer: any = null;
            let consecutiveErrors = 0;

            const preferredMime =
                MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
                    ? "audio/webm;codecs=opus"
                    : MediaRecorder.isTypeSupported("audio/webm")
                    ? "audio/webm"
                    : MediaRecorder.isTypeSupported("audio/ogg;codecs=opus")
                    ? "audio/ogg;codecs=opus"
                    : "";

            setTranscriptStatus("listening");
            setTranscriptError("");

            const runChunk = () => {
                if (!active || !joinedRef.current || mutedRef.current) return;
                const liveStream = streamRef.current;
                if (!liveStream) return;

                const audioTracks = liveStream.getAudioTracks().filter((t) => t.readyState === "live");
                if (audioTracks.length === 0) return;

                const chunkStream = new MediaStream(audioTracks);
                const chunks: Blob[] = [];
                const spokenAtStart = recMetaRef.current.spokenSec;

                try {
                    recorder = preferredMime
                        ? new MediaRecorder(chunkStream, { mimeType: preferredMime, audioBitsPerSecond: 32000 })
                        : new MediaRecorder(chunkStream);
                } catch {
                    setTranscriptStatus("error");
                    setTranscriptError("No se pudo iniciar la captura de audio para transcripción IA.");
                    return;
                }

                recorder.ondataavailable = (ev) => {
                    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
                };

                recorder.onstop = async () => {
                    if (!active) return;
                    const spokenDelta = recMetaRef.current.spokenSec - spokenAtStart;
                    const blob = new Blob(chunks, { type: preferredMime || "audio/webm" });

                    // Only send chunks with real detected speech to avoid hallucinations and save quota
                    if (spokenDelta >= 0.15 && blob.size >= 1500) {
                        setInterimText("Transcribiendo voz (IA)…");
                        try {
                            const fd = new FormData();
                            fd.append("audio", blob, `stt-${Date.now()}.webm`);
                            fd.append("lang", transcriptLang);
                            const res = await fetch("/api/oficina/transcribe-audio", {
                                method: "POST",
                                body: fd,
                            });
                            if (res.ok) {
                                consecutiveErrors = 0;
                                const data = await res.json();
                                const text = String(data?.text || "").trim();
                                if (text) {
                                    submitTranscriptLine(text);
                                }
                                setTranscriptStatus("listening");
                                setTranscriptError("");
                            } else {
                                consecutiveErrors += 1;
                                if (consecutiveErrors >= 3) {
                                    setTranscriptStatus("error");
                                    setTranscriptError("Servicio IA de transcripción temporalmente no disponible. Puedes reintentar o anotar abajo.");
                                    active = false;
                                }
                            }
                        } catch {
                            consecutiveErrors += 1;
                            if (consecutiveErrors >= 3) {
                                setTranscriptStatus("error");
                                setTranscriptError("Error de conexión con la transcripción IA. Puedes reintentar o anotar abajo.");
                                active = false;
                            }
                        } finally {
                            if (active) setInterimText("");
                        }
                    }

                    if (active && joinedRef.current && !mutedRef.current) {
                        loopTimer = setTimeout(runChunk, 120);
                    }
                };

                try {
                    recorder.start();
                    loopTimer = setTimeout(() => {
                        try {
                            if (recorder && recorder.state === "recording") recorder.stop();
                        } catch { /* ignore */ }
                    }, 4500);
                } catch {
                    if (active) loopTimer = setTimeout(runChunk, 1000);
                }
            };

            runChunk();

            return () => {
                active = false;
                if (loopTimer) clearTimeout(loopTimer);
                try {
                    if (recorder && recorder.state === "recording") {
                        recorder.onstop = null;
                        recorder.stop();
                    }
                } catch { /* ignore */ }
                setInterimText("");
            };
        }

        // --- ENGINE 1: BROWSER WEB SPEECH API (instant interim text on Google Chrome) ---
        setTranscriptSupported(true);
        let active = true;
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = transcriptLang;
        rec.maxAlternatives = 1;

        rec.onstart = () => {
            if (!active) return;
            setTranscriptStatus("listening");
            setTranscriptError("");
        };

        rec.onresult = (event: any) => {
            if (!active) return;
            let liveInterim = "";
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const resItem = event.results[i];
                const chunk = String(resItem?.[0]?.transcript || "").trim();
                if (!chunk) continue;
                if (resItem.isFinal) {
                    submitTranscriptLine(chunk);
                } else {
                    liveInterim += (liveInterim ? " " : "") + chunk;
                }
            }
            setInterimText(liveInterim);
        };

        rec.onerror = (ev: any) => {
            if (!active) return;
            const code = String(ev?.error || "");
            if (code === "not-allowed" || code === "service-not-allowed") {
                transcriptPermDeniedRef.current = true;
                setTranscriptStatus("error");
                setTranscriptError("Permiso de reconocimiento de voz denegado en el navegador.");
            } else if (code === "network") {
                // Seamless auto-fallback to server-side AI transcription (Edge / Brave / blocked networks)
                transcriptNetworkFailedRef.current = true;
                setTranscriptError("");
                setSttEngine("server");
            } else if (code === "no-speech" || code === "aborted") {
                // normal pauses in meeting
            } else {
                setTranscriptError(`Aviso STT: ${code}`);
            }
        };

        rec.onend = () => {
            if (!active) return;
            setInterimText("");
            if (joinedRef.current && !mutedRef.current && !transcriptPermDeniedRef.current && !transcriptNetworkFailedRef.current) {
                setTimeout(() => {
                    if (!active) return;
                    try { rec.start(); } catch { /* ignore */ }
                }, 400);
            }
        };

        recognitionRef.current = rec;
        try {
            rec.start();
        } catch {
            setTranscriptStatus("paused");
        }

        return () => {
            active = false;
            try { rec.onend = null; rec.stop(); } catch { /* ignore */ }
            if (recognitionRef.current === rec) recognitionRef.current = null;
            setInterimText("");
        };
    }, [joined, muted, transcriptEnabled, transcriptLang, sttRetryNonce, sttEngine, submitTranscriptLine]);

    // Track session start time for 1h 15m (75 min) break prompt
    useEffect(() => {
        if (joined && sessionStartedAtMs === null) {
            setSessionStartedAtMs(Date.now() + serverOffsetMsRef.current);
        } else if (!joined) {
            setSessionStartedAtMs(null);
            setBreakPromptOpen(false);
        }
    }, [joined, sessionStartedAtMs]);

    // Prompt every 1h 15m of continuous active session (10 min or 15 min standby break)
    useEffect(() => {
        if (!joined || !sessionStartedAtMs || schedule?.reason === "BREAK") return;
        const interval = setInterval(() => {
            const serverNow = Date.now() + serverOffsetMsRef.current;
            const elapsedMs = serverNow - sessionStartedAtMs;
            const sinceDismiss = serverNow - breakPromptDismissedAt;
            if (elapsedMs >= 75 * 60 * 1000 && sinceDismiss >= 75 * 60 * 1000) {
                setBreakPromptOpen(true);
            }
        }, 15000);
        return () => clearInterval(interval);
    }, [joined, sessionStartedAtMs, breakPromptDismissedAt, schedule?.reason]);

    const sendScheduleControl = async (action: "extend" | "start_test" | "clear_override" | "start_break" | "end_break", minutes?: number) => {
        setControlBusy(true);
        try {
            const res = await fetch("/api/oficina/state", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action, minutes }),
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok && data.schedule) {
                setSchedule(data.schedule);
                if (action === "start_break") {
                    setBreakPromptOpen(false);
                    setBreakPromptDismissedAt(Date.now() + serverOffsetMsRef.current);
                    if (!mutedRef.current) {
                        setMuted(true);
                        applyAudioRouting(modeRef.current, true, keepLowTrunkRef.current);
                    }
                }
                if (action === "end_break") {
                    setSessionStartedAtMs(Date.now() + serverOffsetMsRef.current);
                }
            }
        } finally {
            setControlBusy(false);
        }
    };

    const serverNowLiveMs = nowMs + serverOffsetMsRef.current;
    const quitoLiveClock = (() => {
        const d = new Date(serverNowLiveMs - 5 * 60 * 60 * 1000);
        return d.toISOString().slice(11, 16);
    })();
    const canEnterRoom = isAdmin || (schedule ? schedule.isOpen : true);
    const isStandbyBreak = schedule?.reason === "BREAK" && Boolean(schedule.breakUntilMs && schedule.breakUntilMs > serverNowLiveMs);
    const breakRemainingSec = isStandbyBreak && schedule?.breakUntilMs ? Math.max(0, Math.floor((schedule.breakUntilMs - serverNowLiveMs) / 1000)) : 0;

    const visibleTranscript = transcriptEntries.filter((e) =>
        transcriptFilter === "ALL" ? true : e.mode === transcriptFilter
    );

    const handleSendManualNote = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!manualNote.trim()) return;
        const txt = manualNote.trim();
        setManualNote("");
        await submitTranscriptLine(txt);
    };

    const handleCopyTranscript = async () => {
        const lines = visibleTranscript.map(
            (e) => `[${quitoTimeStr(e.timestamp)}] (${e.mode === "RAMA" ? `ESCRITORIO${e.clientLabel ? `: ${e.clientLabel}` : ""}` : "SALA"}) ${e.userName}: ${e.text}`
        );
        const full = `TRANSCRIPCIÓN OFICINA VIRTUAL ATOMIC (${dateFilter || "hoy"})\n\n${lines.join("\n")}`;
        await navigator.clipboard?.writeText(full).catch(() => {});
        setCopiedTranscript(true);
        setTimeout(() => setCopiedTranscript(false), 2000);
    };

    const handleDownloadTranscript = () => {
        const lines = visibleTranscript.map(
            (e) => `[${quitoTimeStr(e.timestamp)}] (${e.mode === "RAMA" ? `ESCRITORIO${e.clientLabel ? `: ${e.clientLabel}` : ""}` : "SALA"}) ${e.userName}: ${e.text}`
        );
        const content = `TRANSCRIPCIÓN OFICINA VIRTUAL ATOMIC (${dateFilter || "hoy"})\n========================================\n\n${lines.join("\n")}`;
        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `transcripcion-oficina-${dateFilter || "hoy"}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleClearTranscript = async () => {
        if (!confirm("¿Limpiar toda la transcripción de este día?")) return;
        const q = dateFilter ? `?date=${encodeURIComponent(dateFilter)}` : "";
        const res = await fetch(`/api/oficina/transcript${q}`, { method: "DELETE" });
        if (res.ok) setTranscriptEntries([]);
    };

    // Clean unmount
    useEffect(() => {
        return () => {
            if (chunkTimerRef.current) clearInterval(chunkTimerRef.current);
            if (analyserRafRef.current) cancelAnimationFrame(analyserRafRef.current);
            if (recognitionRef.current) {
                try { recognitionRef.current.onend = null; recognitionRef.current.stop(); } catch { /* ignore */ }
            }
        };
    }, []);

    // Group clips by user for the DAW timeline
    const ramaClips = clips.filter((c) => c.mode === "RAMA");
    const troncoClips = clips.filter((c) => c.mode === "TRONCO");

    return (
        <div className={embedded ? "w-full text-slate-100 rounded-3xl overflow-hidden" : "min-h-screen bg-[#070b14] text-slate-100 px-3 py-5 sm:px-6"}>
            <div ref={audioContainerRef} className="hidden" />

            <div className={embedded ? "w-full space-y-4" : "max-w-6xl mx-auto space-y-4"}>
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0f172a] border border-slate-700/70 rounded-2xl px-4 py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                        {!embedded && (
                            <Link href="/dashboard/whatsapp/crm" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 shrink-0" title="Volver al CRM">
                                <ArrowLeft size={16} />
                            </Link>
                        )}
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <h1 className="text-base sm:text-lg font-extrabold tracking-tight flex items-center gap-2">
                                    <Radio size={17} className="text-emerald-400" />
                                    Oficina Virtual ATOMIC · Sala Zoom Propia
                                </h1>
                                {(joined || schedule?.isOpen) && !isStandbyBreak && (
                                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-300 inline-flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                                        SESIÓN ABIERTA Y GRABANDO
                                    </span>
                                )}
                                <span className="text-[10.5px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-sky-300">
                                    Quito {quitoLiveClock} (UTC-5)
                                </span>
                            </div>
                            <p className="text-[11px] text-slate-400">
                                Horario: <strong className="text-slate-200">09:30–13:00</strong> · Almuerzo <strong className="text-slate-200">13:00–14:00</strong> · <strong className="text-slate-200">14:00–17:00</strong> (Quito). {schedule?.label || ""}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                        {embedded && (
                            <Link
                                href="/dashboard/oficina"
                                className="px-3 py-1.5 rounded-full bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-sky-300 text-xs font-bold inline-flex items-center gap-1"
                                title="Abrir la sala en pantalla completa"
                            >
                                Pantalla completa
                            </Link>
                        )}
                        <span className="text-xs text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-full font-semibold">{meName}</span>
                        {joined && (
                            <button onClick={leaveOffice} className="px-3 py-1.5 rounded-full bg-rose-600/20 hover:bg-rose-600/35 border border-rose-500/40 text-rose-300 text-xs font-bold inline-flex items-center gap-1 cursor-pointer">
                                <LogOut size={13} /> Salir
                            </button>
                        )}
                    </div>
                </div>

                {/* Admin Schedule Extension & Test Mode Bar */}
                {isAdmin && (
                    <div className="rounded-2xl border border-sky-500/30 bg-[#0d1629] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-extrabold text-sky-300 uppercase tracking-wider text-[10.5px]">Control Horario (Admin):</span>
                            <button
                                type="button"
                                disabled={controlBusy}
                                onClick={() => sendScheduleControl("extend", 10)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 font-bold cursor-pointer"
                            >
                                +10 min
                            </button>
                            <button
                                type="button"
                                disabled={controlBusy}
                                onClick={() => sendScheduleControl("extend", 60)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 font-bold cursor-pointer"
                            >
                                +1 hora
                            </button>
                            <div className="inline-flex items-center gap-1">
                                <input
                                    type="number"
                                    min={1}
                                    max={480}
                                    value={customExtendMin}
                                    onChange={(e) => setCustomExtendMin(e.target.value)}
                                    className="w-14 bg-[#09101f] border border-slate-700 rounded-lg px-2 py-1 text-center font-mono text-white"
                                />
                                <button
                                    type="button"
                                    disabled={controlBusy}
                                    onClick={() => sendScheduleControl("extend", Math.max(1, Number(customExtendMin) || 15))}
                                    className="px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 font-bold cursor-pointer"
                                >
                                    +min
                                </button>
                            </div>
                            <button
                                type="button"
                                disabled={controlBusy}
                                onClick={() => sendScheduleControl("start_test", 60)}
                                className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 font-bold cursor-pointer"
                            >
                                Abrir Sesión de Prueba
                            </button>
                            {(schedule?.reason === "EXTENDED" || schedule?.reason === "TEST_MODE") && (
                                <button
                                    type="button"
                                    disabled={controlBusy}
                                    onClick={() => sendScheduleControl("clear_override")}
                                    className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-200 font-bold cursor-pointer"
                                >
                                    Cerrar extensión
                                </button>
                            )}
                        </div>
                        {schedule?.openUntilMs && schedule.openUntilMs > serverNowLiveMs && (
                            <span className="font-mono text-[11px] text-emerald-300">
                                Abierta hasta {new Date(schedule.openUntilMs - 5 * 3600 * 1000).toISOString().slice(11, 16)} (Quito)
                            </span>
                        )}
                    </div>
                )}

                {/* Standby Break Banner */}
                {isStandbyBreak && (
                    <div className="rounded-2xl border-2 border-amber-400 bg-amber-500/15 p-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="text-amber-100 text-sm font-bold flex items-center gap-2">
                            <Clock size={18} className="text-amber-400" />
                            <span>Sesión en <strong>STANDBY (Descanso)</strong> · Regresamos en <span className="font-mono">{fmtClock(breakRemainingSec)}</span></span>
                        </div>
                        {isAdmin && (
                            <button
                                type="button"
                                onClick={() => sendScheduleControl("end_break")}
                                className="px-3.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs cursor-pointer"
                            >
                                Reanudar ahora
                            </button>
                        )}
                    </div>
                )}

                {/* 1h 15m Break Prompt Modal */}
                {breakPromptOpen && (
                    <div className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
                        <div className="bg-[#0f172a] border border-amber-400/50 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl text-white">
                            <h3 className="text-base font-extrabold flex items-center gap-2 text-amber-300">
                                <Clock size={18} /> Tiempo de sesión completado (1h 15m)
                            </h3>
                            <p className="text-xs text-slate-300 leading-relaxed">
                                ¿Deseas tomar un descanso de <strong>10</strong> o <strong>15 minutos</strong>? La sesión entrará en modo <strong>Standby</strong> sin cerrarse.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    onClick={() => sendScheduleControl("start_break", 10)}
                                    className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs cursor-pointer"
                                >
                                    Descanso 10 min
                                </button>
                                <button
                                    type="button"
                                    onClick={() => sendScheduleControl("start_break", 15)}
                                    className="flex-1 py-2.5 rounded-xl bg-orange-400 hover:bg-orange-300 text-slate-950 font-extrabold text-xs cursor-pointer"
                                >
                                    Descanso 15 min
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setBreakPromptOpen(false);
                                        setBreakPromptDismissedAt(Date.now() + serverOffsetMsRef.current);
                                    }}
                                    className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer"
                                >
                                    Continuar en sesión
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Recall ping banner */}
                {pendingPing && (
                    <div className="rounded-2xl border-2 border-amber-400 bg-amber-500/15 p-3.5 flex items-center justify-between gap-3 flex-wrap animate-pulse">
                        <div className="flex items-center gap-2.5 text-amber-200 text-xs sm:text-sm font-bold">
                            <BellRing size={18} className="text-amber-400 shrink-0" />
                            <span><strong>{pendingPing.fromName}:</strong> {pendingPing.message}</span>
                        </div>
                        <button onClick={dismissPing} className="px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-xs cursor-pointer">
                            Entendido
                        </button>
                    </div>
                )}

                {micError && (
                    <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-3 text-xs text-rose-200 flex items-center gap-2">
                        <AlertTriangle size={15} className="shrink-0" /> {micError}
                    </div>
                )}

                {/* Main Controls + iPhone-style Switch */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="lg:col-span-2 rounded-2xl border border-slate-700/70 bg-gradient-to-br from-[#0f172a] to-[#0b1322] p-5 space-y-5">
                        {!joined ? (
                            <div className="text-center py-8 space-y-4">
                                <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300">
                                    <Mic size={28} />
                                </div>
                                <div>
                                    <h2 className="text-lg font-extrabold">Entrar a la Sala Siempre Encendida</h2>
                                    <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
                                        Horario oficial: <strong>09:30–13:00</strong> y <strong>14:00–17:00</strong> hora de <strong>Quito, Ecuador</strong> (1 hora de almuerzo).
                                        {!canEnterRoom ? " Ahora mismo está fuera de horario." : " Desliza entre SALA y ESCRITORIO sin interrumpir."}
                                    </p>
                                </div>
                                {canEnterRoom ? (
                                    <button onClick={joinOffice} className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 hover:opacity-95 text-slate-950 font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer shadow-lg">
                                        <Mic size={17} /> {isAdmin && !schedule?.isOpen ? "Entrar en Modo Prueba (Admin)" : "Conectar Micrófono y Entrar a la Sala"}
                                    </button>
                                ) : (
                                    <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 font-bold">
                                        <Clock size={14} className="text-amber-400" /> {schedule?.label || "Sala cerrada fuera de horario"}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                {/* iPhone-style SALA (Lobby General) <-> ESCRITORIO (Oficina Personal) Switch */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div>
                                        <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">Switch del Grabador · Ubicación de Audio</span>
                                        <div className={`text-xl font-extrabold mt-0.5 flex items-center gap-2 ${mode === "TRONCO" ? "text-emerald-300" : "text-amber-300"}`}>
                                            {mode === "TRONCO" ? <Building2 size={20} className="text-emerald-400 shrink-0" /> : <Laptop size={20} className="text-amber-400 shrink-0" />}
                                            {mode === "TRONCO" ? "SALA — Lobby General" : "ESCRITORIO — Oficina Personal"}
                                        </div>
                                        <div className="text-xs text-slate-400 font-mono mt-0.5">
                                            En este modo: {fmtClock((nowMs - modeSinceMs) / 1000)} · <span className="font-sans">Sala = grupo | Escritorio = cliente aislado</span>
                                        </div>
                                    </div>

                                    {/* Visual iPhone toggle: Sala <-> Escritorio */}
                                    <button
                                        type="button"
                                        onClick={() => handleSwitchMode(mode === "TRONCO" ? "RAMA" : "TRONCO")}
                                        className={`relative w-52 h-14 rounded-full p-1.5 transition-colors duration-200 cursor-pointer border shadow-inner shrink-0 ${
                                            mode === "TRONCO"
                                                ? "bg-emerald-600/30 border-emerald-400/60"
                                                : "bg-amber-600/35 border-amber-400/70"
                                        }`}
                                        aria-label="Cambiar entre Sala General y Escritorio Personal"
                                        title="Sala = Lobby General (todos te oyen) · Escritorio = Oficina Personal (grabación aislada con cliente)"
                                    >
                                        <div className="absolute inset-0 flex items-center justify-between px-4 text-[10px] font-extrabold tracking-wider pointer-events-none">
                                            <span className={mode === "TRONCO" ? "opacity-0" : "text-emerald-200 inline-flex items-center gap-1"}>
                                                <Building2 size={12} /> SALA
                                            </span>
                                            <span className={mode === "RAMA" ? "opacity-0" : "text-amber-200 inline-flex items-center gap-1"}>
                                                ESCRITORIO <Laptop size={12} />
                                            </span>
                                        </div>
                                        <div
                                            className={`w-11 h-11 rounded-full shadow-lg flex items-center justify-center transition-transform duration-200 ${
                                                mode === "TRONCO"
                                                    ? "translate-x-0 bg-emerald-400 text-slate-950"
                                                    : "translate-x-[152px] bg-amber-400 text-slate-950"
                                            }`}
                                        >
                                            {mode === "TRONCO" ? <Building2 size={19} /> : <Laptop size={19} />}
                                        </div>
                                    </button>
                                </div>

                                {/* Optional client label for RAMA */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    <input
                                        value={clientLabel}
                                        onChange={(e) => setClientLabel(e.target.value)}
                                        placeholder="Etiqueta cliente/audio al pasar a RAMA (ej. Jorge Veloz)"
                                        className="bg-[#09101f] border border-slate-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-400"
                                    />
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={toggleMute}
                                            className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                                                muted
                                                    ? "bg-rose-500/20 border-rose-400/50 text-rose-300"
                                                    : "bg-slate-800 border-slate-700 text-slate-200"
                                            }`}
                                        >
                                            {muted ? <MicOff size={14} /> : <Mic size={14} />}
                                            {muted ? "Silenciado" : "Mic"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={toggleCamera}
                                            className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                                                cameraOn
                                                    ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                                                    : "bg-slate-800 border-slate-700 text-slate-300"
                                            }`}
                                            title="Video ligero 320×240 @ 12 fps (~180 kbps). Se pausa automáticamente al pasar a RAMA."
                                        >
                                            {cameraOn ? <Video size={14} /> : <VideoOff size={14} />}
                                            {cameraOn ? "240p ON" : "Cámara"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={toggleKeepLow}
                                            className={`py-2 px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                                                keepLowTrunk
                                                    ? "bg-sky-500/20 border-sky-400/40 text-sky-300"
                                                    : "bg-slate-800 border-slate-700 text-slate-400"
                                            }`}
                                            title="Al estar en RAMA, mantener el audio del Tronco bajito (15%)"
                                        >
                                            {keepLowTrunk ? <Volume2 size={14} /> : <VolumeX size={14} />}
                                            15%
                                        </button>
                                    </div>
                                </div>

                                {/* Compact Low-Bandwidth Video Grid (320x240 @ 12fps) */}
                                {(cameraOn || Object.keys(remoteStreams).length > 0) && (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                                        <div className={`relative rounded-xl overflow-hidden border bg-[#09101f] aspect-video flex items-center justify-center ${
                                            mode === "RAMA" ? "border-amber-400/60" : "border-emerald-500/40"
                                        }`}>
                                            <video
                                                ref={localVideoRef}
                                                muted
                                                autoPlay
                                                playsInline
                                                className={`w-full h-full object-cover scale-x-[-1] ${cameraOn && mode === "TRONCO" ? "opacity-100" : "opacity-0 absolute"}`}
                                            />
                                            {(!cameraOn || mode === "RAMA") && (
                                                <div className="flex flex-col items-center gap-1 text-slate-400">
                                                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-sm font-extrabold text-slate-200">
                                                        {meName.slice(0, 2).toUpperCase()}
                                                    </div>
                                                    <span className="text-[10px] font-bold">
                                                        {mode === "RAMA" ? "Cámara pausada (RAMA)" : "Tu cámara apagada"}
                                                    </span>
                                                </div>
                                            )}
                                            <div className="absolute bottom-1.5 left-1.5 right-1.5 flex items-center justify-between">
                                                <span className="text-[10px] font-bold bg-black/65 text-white px-2 py-0.5 rounded-full truncate">
                                                    Tú · {cameraOn && mode === "TRONCO" ? "240p" : "Audio"}
                                                </span>
                                                <span className={`w-2 h-2 rounded-full ${mode === "RAMA" ? "bg-amber-400" : "bg-emerald-400"}`} />
                                            </div>
                                        </div>

                                        {Object.entries(remoteStreams).map(([peerId, rStream]) => {
                                            const info = participants.find((p) => p.userId === peerId);
                                            const isRamaPeer = info?.mode === "RAMA";
                                            const hasVideoTrack = rStream.getVideoTracks().some((t) => t.readyState === "live") && Boolean(info?.cameraOn);
                                            return (
                                                <RemotePeerTile
                                                    key={peerId}
                                                    stream={rStream}
                                                    label={info?.userName || "Asesor"}
                                                    isRama={Boolean(isRamaPeer)}
                                                    hasVideo={hasVideoTrack}
                                                    volume={mode === "TRONCO" ? 1.0 : keepLowTrunk ? 0.15 : 0.0}
                                                />
                                            );
                                        })}
                                    </div>
                                )}

                                {/* Live Mic Visualizer + Spoken Seconds Today */}
                                <div className="rounded-xl bg-[#09101f] border border-slate-800 p-3.5 space-y-2">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-bold text-slate-300 flex items-center gap-1.5">
                                            <span className={`w-2 h-2 rounded-full ${isSpeaking ? "bg-emerald-400" : "bg-slate-600"}`} />
                                            {isSpeaking ? "Detectando voz real (grabando pista)" : "Silencio / espera"}
                                        </span>
                                        <span className="font-mono text-[11px] text-slate-400">
                                            Hoy · Tronco: <strong className="text-emerald-300">{fmtClock(mySpokenToday.troncoSec)}</strong> · Rama: <strong className="text-amber-300">{fmtClock(mySpokenToday.ramaSec)}</strong>
                                        </span>
                                    </div>
                                    <div className="h-3 rounded-full bg-slate-900 overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-75 ${
                                                mode === "TRONCO" ? "bg-gradient-to-r from-emerald-500 to-sky-400" : "bg-gradient-to-r from-amber-500 to-orange-400"
                                            }`}
                                            style={{ width: `${audioLevel}%` }}
                                        />
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Live Radar Sidebar */}
                    <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                                <Users size={14} className="text-sky-400" /> Radar en Vivo ({participants.length})
                            </h3>
                            {isAdmin && (
                                <span className="text-[10px] font-bold text-amber-300 bg-amber-500/15 border border-amber-400/30 px-2 py-0.5 rounded-full">
                                    Supervisor
                                </span>
                            )}
                        </div>
                        {participants.length === 0 ? (
                            <p className="text-xs text-slate-500 py-4 text-center">Nadie conectado ahora mismo.</p>
                        ) : (
                            <div className="space-y-2">
                                {participants.map((p) => (
                                    <div
                                        key={p.userId}
                                        className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                                            p.mode === "RAMA"
                                                ? "bg-amber-950/25 border-amber-500/40"
                                                : "bg-emerald-950/20 border-emerald-500/35"
                                        }`}
                                    >
                                        <div className="min-w-0">
                                            <div className="font-bold truncate flex items-center gap-1.5">
                                                <span className={`w-2 h-2 rounded-full shrink-0 ${
                                                    p.mode === "RAMA" ? "bg-amber-400" : p.isSpeaking ? "bg-emerald-400 animate-ping" : "bg-emerald-400"
                                                }`} />
                                                {p.userName}
                                                {p.cameraOn && p.mode === "TRONCO" && (
                                                    <Video size={11} className="text-emerald-400 shrink-0" />
                                                )}
                                            </div>
                                            <div className="text-[10.5px] text-slate-400 font-mono truncate">
                                                {p.mode === "RAMA" ? `EN RAMA · ${fmtClock((nowMs - p.modeSinceMs) / 1000)}${p.clientLabel ? ` · ${p.clientLabel}` : ""}` : p.muted ? "TRONCO (Mute)" : "TRONCO"}
                                            </div>
                                        </div>
                                        {isAdmin && p.userId !== meId && (
                                            <button
                                                type="button"
                                                onClick={() => sendRecallPing(p.userId)}
                                                className="px-2 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/40 text-amber-200 text-[10px] font-bold shrink-0 cursor-pointer"
                                                title="Enviar aviso visual/sonoro sin cortar su llamada"
                                            >
                                                Llamar
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Real-Time Meeting Transcript Panel */}
                <div className="erp-card rounded-2xl border p-4 space-y-3 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                            <h2 className="text-sm font-extrabold flex items-center gap-2">
                                <FileText size={15} style={{ color: "var(--theme-primary, #06b6d4)" }} />
                                Transcripción en Tiempo Real ({visibleTranscript.length})
                            </h2>
                            <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border inline-flex items-center gap-1 ${
                                    transcriptStatus === "listening"
                                        ? "bg-emerald-500/15 border-emerald-400/50 text-emerald-500"
                                        : transcriptStatus === "error" || transcriptStatus === "unsupported"
                                        ? "bg-amber-500/15 border-amber-400/50 text-amber-500"
                                        : "bg-slate-500/10 border-slate-400/30 erp-muted"
                                }`}
                            >
                                <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                        transcriptStatus === "listening" ? "bg-emerald-400 animate-pulse" : "bg-slate-400"
                                    }`}
                                />
                                {transcriptStatus === "listening"
                                    ? sttEngine === "server"
                                        ? "Transcribiendo en vivo (IA)"
                                        : "Escuchando tu voz en vivo"
                                    : transcriptStatus === "paused"
                                    ? "En pausa (mic mute / desactivado)"
                                    : transcriptStatus === "unsupported"
                                    ? "Sin STT en este navegador"
                                    : transcriptStatus === "error"
                                    ? "Error STT"
                                    : "Entra a la sala para dictar en vivo"}
                            </span>
                        </div>

                        <div className="flex items-center gap-1.5 flex-wrap">
                            {transcriptSupported && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            transcriptPermDeniedRef.current = false;
                                            setTranscriptEnabled((v) => !v);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                                            transcriptEnabled
                                                ? "bg-emerald-500/15 border-emerald-400/50 text-emerald-500"
                                                : "erp-card-alt erp-muted"
                                        }`}
                                    >
                                        {transcriptEnabled ? "STT ON" : "STT OFF"}
                                    </button>
                                    <select
                                        value={transcriptLang}
                                        onChange={(e) => setTranscriptLang(e.target.value as any)}
                                        className="erp-input border rounded-lg px-2 py-1 text-[11px] font-semibold"
                                        title="Idioma de transcripción"
                                    >
                                        <option value="es-EC">Español (EC)</option>
                                        <option value="es-419">Español (LatAm)</option>
                                        <option value="es-ES">Español (ES)</option>
                                        <option value="en-US">English (US)</option>
                                    </select>
                                </>
                            )}

                            <div className="flex rounded-lg border overflow-hidden text-[10.5px] font-bold" style={{ borderColor: "var(--erp-border)" }}>
                                {(["ALL", "TRONCO", "RAMA"] as const).map((f) => (
                                    <button
                                        key={f}
                                        type="button"
                                        onClick={() => setTranscriptFilter(f)}
                                        className={`px-2 py-1 cursor-pointer ${
                                            transcriptFilter === f
                                                ? "bg-emerald-500 text-slate-950"
                                                : "erp-card-alt erp-muted"
                                        }`}
                                    >
                                        {f === "ALL" ? "Todo" : f === "TRONCO" ? "Sala" : "Escritorio"}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={handleCopyTranscript}
                                disabled={visibleTranscript.length === 0}
                                className="erp-card-alt border px-2 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                                title="Copiar transcripción completa"
                            >
                                {copiedTranscript ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                                {copiedTranscript ? "Copiado" : "Copiar"}
                            </button>
                            <button
                                type="button"
                                onClick={handleDownloadTranscript}
                                disabled={visibleTranscript.length === 0}
                                className="erp-card-alt border px-2 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                                title="Descargar acta en .txt"
                            >
                                <Download size={12} /> .txt
                            </button>
                            {isAdmin && (
                                <button
                                    type="button"
                                    onClick={handleClearTranscript}
                                    disabled={transcriptEntries.length === 0}
                                    className="px-2 py-1 rounded-lg text-[11px] font-bold border border-rose-500/35 text-rose-400 hover:bg-rose-500/15 disabled:opacity-40 cursor-pointer"
                                    title="Limpiar transcripción del día (Solo Admin)"
                                >
                                    <Trash2 size={12} />
                                </button>
                            )}
                        </div>
                    </div>

                    {transcriptError && (
                        <div className="text-[11px] text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-1.5 flex items-center justify-between gap-2 flex-wrap">
                            <span>{transcriptError}</span>
                            <button
                                type="button"
                                onClick={() => {
                                    transcriptPermDeniedRef.current = false;
                                    transcriptNetworkFailedRef.current = false;
                                    setTranscriptError("");
                                    setSttRetryNonce((n) => n + 1);
                                }}
                                className="px-2 py-0.5 rounded-md border border-amber-400/50 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 font-bold text-[10.5px] cursor-pointer shrink-0"
                            >
                                Reintentar STT
                            </button>
                        </div>
                    )}

                    {/* Live synced transcript stream */}
                    <div className="erp-card-alt border rounded-xl p-3 max-h-64 overflow-y-auto space-y-2 text-xs">
                        {visibleTranscript.length === 0 && !interimText ? (
                            <p className="erp-muted text-[11.5px] py-4 text-center">
                                Aún no hay líneas transcritas hoy. Habla en la sala (Chrome / Edge) o escribe un acuerdo abajo.
                                Las líneas en <strong className="text-amber-500">ESCRITORIO</strong> son privadas entre el asesor y administración.
                            </p>
                        ) : (
                            visibleTranscript.map((item) => (
                                <div key={item.id} className="flex items-start gap-2 leading-relaxed">
                                    <span className="font-mono text-[10px] erp-muted shrink-0 mt-0.5">
                                        {quitoTimeStr(item.timestamp)}
                                    </span>
                                    <span
                                        className={`text-[9.5px] font-extrabold px-1.5 py-0.5 rounded shrink-0 mt-0.5 ${
                                            item.mode === "RAMA"
                                                ? "bg-amber-500/20 text-amber-500"
                                                : "bg-emerald-500/20 text-emerald-500"
                                        }`}
                                    >
                                        {item.mode === "RAMA" ? `ESC${item.clientLabel ? `: ${item.clientLabel}` : ""}` : "SALA"}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <span className="font-bold mr-1.5">{item.userName}:</span>
                                        <span className="break-words">{item.text}</span>
                                    </div>
                                </div>
                            ))
                        )}
                        {interimText && (
                            <div className="flex items-start gap-2 italic opacity-80 border-t pt-1.5" style={{ borderColor: "var(--erp-border)" }}>
                                <span className="text-[10px] font-mono text-emerald-500 shrink-0">LIVE</span>
                                <span className="font-semibold shrink-0">{meName}:</span>
                                <span>{interimText}…</span>
                            </div>
                        )}
                        <div ref={transcriptEndRef} />
                    </div>

                    {/* Quick manual note fallback */}
                    <form onSubmit={handleSendManualNote} className="flex items-center gap-2">
                        <input
                            value={manualNote}
                            onChange={(e) => setManualNote(e.target.value)}
                            placeholder="Escribir acuerdo, tarea o nota rápida en el acta en vivo..."
                            className="erp-input flex-1 border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                        />
                        <button
                            type="submit"
                            disabled={!manualNote.trim()}
                            className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                        >
                            <Send size={13} /> Anotar
                        </button>
                    </form>
                </div>

                {/* Spoken Seconds Summary + DAW Timeline */}
                <div className="rounded-2xl border border-slate-700/70 bg-[#0f172a] p-4 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <h2 className="text-sm font-extrabold flex items-center gap-2">
                                <Clock size={15} className="text-sky-400" />
                                Timeline Multitrack — Tronco &amp; Ramas ({dateFilter || "hoy"})
                            </h2>
                            <p className="text-[11px] text-slate-400">
                                Cada cambio de switch queda registrado como pista separada (adiós archivos <code className="bg-slate-800 px-1 rounded">Z662</code>). Nota: en Render el disco local es temporal; descarga tus clips importantes o conecta Cloudflare R2 para retención permanente.
                            </p>
                        </div>
                        <input
                            type="date"
                            style={{ colorScheme: "dark" }}
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                            className="bg-[#09101f] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs"
                        />
                    </div>

                    {/* Spoken Seconds KPI row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                        {Object.entries(spokenByUser).map(([uid, s]) => (
                            <div key={uid} className="rounded-xl bg-[#162033] border border-slate-700/60 p-3 text-xs">
                                <div className="font-bold truncate">{s.userName}</div>
                                <div className="flex justify-between mt-1.5 font-mono text-[11px]">
                                    <span className="text-emerald-300">Tronco: {fmtClock(s.troncoSec)}</span>
                                    <span className="text-amber-300">Rama: {fmtClock(s.ramaSec)}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* DAW visual tracks */}
                    <div className="space-y-3">
                        <div className="rounded-xl bg-[#09101f] border border-emerald-500/25 p-3">
                            <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-400 mb-2">
                                Pista TRONCO ({troncoClips.length} bloques)
                            </div>
                            {troncoClips.length === 0 ? (
                                <p className="text-[11px] text-slate-500">Sin bloques de tronco grabados hoy todavía.</p>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {troncoClips.map((c) => (
                                        <button
                                            key={c.id}
                                            type="button"
                                            onClick={() => { setSelectedBranchClip(c); setPlayingClipUrl(c.url); }}
                                            className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-[11px] font-mono text-emerald-200 inline-flex items-center gap-1.5 cursor-pointer"
                                        >
                                            <Play size={10} /> {c.userName.split(" ")[0]} · {quitoTimeStr(c.startedAt)} ({fmtClock(c.durationSec)})
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="rounded-xl bg-[#09101f] border border-amber-500/25 p-3">
                            <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-amber-400 mb-2">
                                Ramas Aisladas — Llamadas a Clientes ({ramaClips.length} clips)
                            </div>
                            {ramaClips.length === 0 ? (
                                <p className="text-[11px] text-slate-500">Cuando un asesor deslice a RAMA y vuelva a TRONCO, su llamada aparecerá aquí como un clip independiente.</p>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {ramaClips.map((c) => (
                                        <button
                                            key={c.id}
                                            type="button"
                                            onClick={() => { setSelectedBranchClip(c); setPlayingClipUrl(c.url); }}
                                            className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/30 border border-amber-400/45 text-[11px] font-mono text-amber-200 inline-flex items-center gap-1.5 cursor-pointer"
                                        >
                                            <PhoneCall size={10} /> {c.userName.split(" ")[0]} · {quitoTimeStr(c.startedAt)}–{quitoTimeStr(c.endedAt)} {c.clientLabel ? `· ${c.clientLabel}` : ""}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {playingClipUrl && selectedBranchClip && (
                            <div className="rounded-xl bg-[#111c33] border border-sky-400/40 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="text-xs min-w-0">
                                    <div className="font-bold text-white">
                                        {selectedBranchClip.mode === "RAMA" ? "🟠 RAMA" : "🟢 TRONCO"} · {selectedBranchClip.userName} {selectedBranchClip.clientLabel ? `— ${selectedBranchClip.clientLabel}` : ""}
                                    </div>
                                    <div className="text-[11px] text-slate-400 font-mono">
                                        {quitoTimeStr(selectedBranchClip.startedAt)}–{quitoTimeStr(selectedBranchClip.endedAt)} · Duración {fmtClock(selectedBranchClip.durationSec)} · Voz activa {fmtClock(selectedBranchClip.spokenSec)}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <audio controls autoPlay src={playingClipUrl} className="h-8 max-w-[260px]" />
                                    <a href={playingClipUrl} download className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200" title="Descargar audio .webm">
                                        <Download size={14} />
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Local session backup clips */}
                    {localClips.length > 0 && (
                        <div className="border-t border-slate-800 pt-3">
                            <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                                Respaldo Local de Esta Sesión ({localClips.length})
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {localClips.map((lc) => (
                                    <a
                                        key={lc.id}
                                        href={lc.url}
                                        download={`${meName}_${lc.mode}_${lc.at}.webm`}
                                        className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 inline-flex items-center gap-1.5 font-mono"
                                    >
                                        <Download size={11} /> {lc.mode} {lc.at} ({fmtClock(lc.durationSec)}) {lc.uploaded ? "✓" : "local"}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Recent Event Log */}
                    {events.length > 0 && (
                        <div className="border-t border-slate-800 pt-3">
                            <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
                                <ShieldCheck size={12} /> Últimos Eventos de Switch (Quito)
                            </div>
                            <div className="max-h-36 overflow-y-auto space-y-1 text-[11px] font-mono text-slate-300">
                                {events.slice(-20).reverse().map((ev) => (
                                    <div key={ev.id} className="flex items-center gap-2">
                                        <span className="text-slate-500">{quitoTimeStr(ev.timestamp)}</span>
                                        <span className={ev.kind === "SWITCH_RAMA" ? "text-amber-300" : ev.kind === "SWITCH_TRONCO" ? "text-emerald-300" : "text-sky-300"}>
                                            [{ev.kind}]
                                        </span>
                                        <span>{ev.userName}{ev.clientLabel ? ` → ${ev.clientLabel}` : ""}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
