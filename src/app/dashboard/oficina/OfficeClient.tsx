"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import {
    Mic, MicOff, PhoneCall, Users, Radio, BellRing, Download,
    Volume2, VolumeX, ArrowLeft, LogOut, Play, ShieldCheck, AlertTriangle, Clock
} from "lucide-react";

interface Participant {
    userId: string;
    userName: string;
    role: string;
    mode: "TRONCO" | "RAMA";
    muted: boolean;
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

export default function OfficeClient({
    meId,
    meName,
    isAdmin,
}: {
    meId: string;
    meName: string;
    isAdmin: boolean;
}) {
    const [joined, setJoined] = useState(false);
    const [mode, setMode] = useState<"TRONCO" | "RAMA">("TRONCO");
    const [muted, setMuted] = useState(false);
    const [keepLowTrunk, setKeepLowTrunk] = useState(false);
    const [clientLabel, setClientLabel] = useState("");
    const [micError, setMicError] = useState("");
    const [audioLevel, setAudioLevel] = useState(0);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [modeSinceMs, setModeSinceMs] = useState(Date.now());
    const [nowMs, setNowMs] = useState(Date.now());
    const [mySpokenToday, setMySpokenToday] = useState({ troncoSec: 0, ramaSec: 0 });
    const [localClips, setLocalClips] = useState<LocalClip[]>([]);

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

    // Refs for audio, WebRTC mesh & MediaRecorder
    const streamRef = useRef<MediaStream | null>(null);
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
            });
        });
        // Incoming group audio volume: 100% in TRONCO, 0% (or 15% whisper) in RAMA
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

        pc.onicecandidate = (e) => {
            if (e.candidate) sendSignal(remoteId, "ice", e.candidate);
        };

        pc.ontrack = (e) => {
            if (!remoteAudioElsRef.current[remoteId] && audioContainerRef.current) {
                const el = document.createElement("audio");
                el.autoplay = true;
                el.setAttribute("playsinline", "true");
                audioContainerRef.current.appendChild(el);
                remoteAudioElsRef.current[remoteId] = el;
            }
            const el = remoteAudioElsRef.current[remoteId];
            if (el) {
                el.srcObject = e.streams[0];
                el.volume = modeRef.current === "TRONCO" ? 1.0 : keepLowTrunkRef.current ? 0.15 : 0.0;
                el.play().catch(() => {});
            }
        };

        pc.onconnectionstatechange = () => {
            if (pc.connectionState === "failed" || pc.connectionState === "closed") {
                try { pc.close(); } catch { /* ignore */ }
                delete peersRef.current[remoteId];
                const el = remoteAudioElsRef.current[remoteId];
                if (el) { el.remove(); delete remoteAudioElsRef.current[remoteId]; }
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
        if (audioCtxRef.current) {
            try { await audioCtxRef.current.close(); } catch { /* ignore */ }
            audioCtxRef.current = null;
        }
        setJoined(false);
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
        const sInt = setInterval(pollState, 5000);
        const wInt = setInterval(pollSignals, 2200);
        return () => {
            stopped = true;
            clearInterval(sInt);
            clearInterval(wInt);
        };
    }, [meId, dateFilter, ensurePeer]);

    // Clean unmount
    useEffect(() => {
        return () => {
            if (chunkTimerRef.current) clearInterval(chunkTimerRef.current);
            if (analyserRafRef.current) cancelAnimationFrame(analyserRafRef.current);
        };
    }, []);

    // Group clips by user for the DAW timeline
    const ramaClips = clips.filter((c) => c.mode === "RAMA");
    const troncoClips = clips.filter((c) => c.mode === "TRONCO");

    return (
        <div className="min-h-screen bg-[#070b14] text-slate-100 px-3 py-5 sm:px-6">
            <div ref={audioContainerRef} className="hidden" />

            <div className="max-w-6xl mx-auto space-y-4">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0f172a] border border-slate-700/70 rounded-2xl px-4 py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                        <Link href="/dashboard/whatsapp/crm" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 shrink-0" title="Volver al CRM">
                            <ArrowLeft size={16} />
                        </Link>
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <h1 className="text-base sm:text-lg font-extrabold tracking-tight flex items-center gap-2">
                                    <Radio size={17} className="text-emerald-400" />
                                    Oficina Virtual ATOMIC
                                </h1>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                    livekitConfigured
                                        ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
                                        : "bg-sky-500/15 border-sky-400/35 text-sky-300"
                                }`}>
                                    {livekitConfigured ? "LiveKit SFU Conectado" : "WebRTC Mesh Directo (Piloto) + Grabación Multitrack"}
                                </span>
                            </div>
                            <p className="text-[11px] text-slate-400">
                                Sala siempre encendida · Switch <strong className="text-emerald-300">TRONCO</strong> ↔ <strong className="text-amber-300">RAMA</strong> sin cortar ni interferir · Conteo automático de segundos hablados.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-full font-semibold">{meName}</span>
                        {joined && (
                            <button onClick={leaveOffice} className="px-3 py-1.5 rounded-full bg-rose-600/20 hover:bg-rose-600/35 border border-rose-500/40 text-rose-300 text-xs font-bold inline-flex items-center gap-1 cursor-pointer">
                                <LogOut size={13} /> Salir
                            </button>
                        )}
                    </div>
                </div>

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
                                        Conéctate una sola vez al iniciar tu turno. Cuando atiendas un cliente o grabes un audio, desliza el switch a <strong className="text-amber-300">RAMA</strong> para hablar aislado sin interrumpir al grupo — todo queda registrado por pistas separadas.
                                    </p>
                                </div>
                                <button onClick={joinOffice} className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 hover:opacity-95 text-slate-950 font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer shadow-lg">
                                    <Mic size={17} /> Conectar Micrófono y Entrar al Tronco
                                </button>
                            </div>
                        ) : (
                            <>
                                {/* iPhone-style TRONCO <-> RAMA Switch */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div>
                                        <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">Enrutamiento de Audio</span>
                                        <div className={`text-xl font-extrabold mt-0.5 flex items-center gap-2 ${mode === "TRONCO" ? "text-emerald-300" : "text-amber-300"}`}>
                                            <span className={`w-3 h-3 rounded-full ${mode === "TRONCO" ? "bg-emerald-400 animate-pulse" : "bg-amber-400 animate-pulse"}`} />
                                            {mode === "TRONCO" ? "TRONCO — Reunión Equipo" : "RAMA — Cliente Aislado"}
                                        </div>
                                        <div className="text-xs text-slate-400 font-mono mt-0.5">
                                            En este modo: {fmtClock((nowMs - modeSinceMs) / 1000)}
                                        </div>
                                    </div>

                                    {/* Visual iPhone toggle */}
                                    <button
                                        type="button"
                                        onClick={() => handleSwitchMode(mode === "TRONCO" ? "RAMA" : "TRONCO")}
                                        className={`relative w-44 h-14 rounded-full p-1.5 transition-colors duration-200 cursor-pointer border shadow-inner shrink-0 ${
                                            mode === "TRONCO"
                                                ? "bg-emerald-600/30 border-emerald-400/60"
                                                : "bg-amber-600/35 border-amber-400/70"
                                        }`}
                                        aria-label="Cambiar entre TRONCO y RAMA"
                                    >
                                        <div className="absolute inset-0 flex items-center justify-between px-4 text-[10px] font-extrabold tracking-wider pointer-events-none">
                                            <span className={mode === "TRONCO" ? "opacity-0" : "text-emerald-200"}>TRONCO</span>
                                            <span className={mode === "RAMA" ? "opacity-0" : "text-amber-200"}>RAMA</span>
                                        </div>
                                        <div
                                            className={`w-11 h-11 rounded-full shadow-lg flex items-center justify-center transition-transform duration-200 ${
                                                mode === "TRONCO"
                                                    ? "translate-x-0 bg-emerald-400 text-slate-950"
                                                    : "translate-x-[120px] bg-amber-400 text-slate-950"
                                            }`}
                                        >
                                            {mode === "TRONCO" ? <Users size={18} /> : <PhoneCall size={18} />}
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
                                            {muted ? "Silenciado" : "Mic Activo"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={toggleKeepLow}
                                            className={`py-2 px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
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
