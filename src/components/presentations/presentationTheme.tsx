"use client";

import React from "react";
import {
  Camera,
  KeyRound,
  Fingerprint,
  MonitorSmartphone,
  Layers,
  Lock,
  Car,
  ShieldAlert,
  Zap,
  BatteryCharging,
  Sun,
  Cpu,
  ShieldCheck,
  PlugZap,
  Cable,
  LampCeiling,
  Lightbulb,
  Sparkles,
  Flashlight,
  Bath,
  Utensils,
  Refrigerator,
  Home,
  Keyboard,
  Monitor,
  Battery,
  Plug,
  Fan,
  Wrench,
  Store,
  Bot,
  Blocks,
  Package,
  Smartphone,
  Tablet,
  Laptop,
  Gamepad2,
  Joystick,
  Headphones,
  HardDrive,
  Armchair,
} from "lucide-react";
import { PresentationConfig } from "@/lib/data/presentationsConfig";

export function PresentationIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Camera":
      return <Camera className={className} />;
    case "KeyRound":
      return <KeyRound className={className} />;
    case "Fingerprint":
      return <Fingerprint className={className} />;
    case "MonitorSmartphone":
      return <MonitorSmartphone className={className} />;
    case "Layers":
      return <Layers className={className} />;
    case "Lock":
      return <Lock className={className} />;
    case "Car":
      return <Car className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "BatteryCharging":
      return <BatteryCharging className={className} />;
    case "Sun":
      return <Sun className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "PlugZap":
      return <PlugZap className={className} />;
    case "Cable":
      return <Cable className={className} />;
    case "LampCeiling":
      return <LampCeiling className={className} />;
    case "Lightbulb":
      return <Lightbulb className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Flashlight":
      return <Flashlight className={className} />;
    case "Bath":
      return <Bath className={className} />;
    case "Utensils":
      return <Utensils className={className} />;
    case "Refrigerator":
      return <Refrigerator className={className} />;
    case "Home":
      return <Home className={className} />;
    case "Keyboard":
      return <Keyboard className={className} />;
    case "Monitor":
      return <Monitor className={className} />;
    case "Battery":
      return <Battery className={className} />;
    case "Plug":
      return <Plug className={className} />;
    case "Fan":
      return <Fan className={className} />;
    case "Wrench":
      return <Wrench className={className} />;
    case "Store":
      return <Store className={className} />;
    case "Bot":
      return <Bot className={className} />;
    case "Blocks":
      return <Blocks className={className} />;
    case "Smartphone":
      return <Smartphone className={className} />;
    case "Tablet":
      return <Tablet className={className} />;
    case "Laptop":
      return <Laptop className={className} />;
    case "Gamepad2":
      return <Gamepad2 className={className} />;
    case "Joystick":
      return <Joystick className={className} />;
    case "Headphones":
      return <Headphones className={className} />;
    case "HardDrive":
      return <HardDrive className={className} />;
    case "Armchair":
      return <Armchair className={className} />;
    default:
      return <Package className={className} />;
  }
}

export interface AccentPalette {
  text: string;
  badgeBg: string;
  badgeBorder: string;
  btnBg: string;
  btnHover: string;
  activeBorder: string;
  activeRing: string;
  glow: string;
  softPanel: string;
}

export function getAccentPalette(accent: PresentationConfig["accentColor"]): AccentPalette {
  switch (accent) {
    case "rose":
      return {
        text: "text-rose-400",
        badgeBg: "bg-rose-500/15",
        badgeBorder: "border-rose-500/30",
        btnBg: "bg-rose-600",
        btnHover: "hover:bg-rose-500",
        activeBorder: "border-rose-500",
        activeRing: "ring-rose-500/30",
        glow: "from-rose-600/20 via-rose-500/5 to-transparent",
        softPanel: "bg-rose-950/25 border-rose-500/25",
      };
    case "amber":
      return {
        text: "text-amber-400",
        badgeBg: "bg-amber-500/15",
        badgeBorder: "border-amber-500/30",
        btnBg: "bg-amber-600",
        btnHover: "hover:bg-amber-500",
        activeBorder: "border-amber-500",
        activeRing: "ring-amber-500/30",
        glow: "from-amber-600/20 via-amber-500/5 to-transparent",
        softPanel: "bg-amber-950/25 border-amber-500/25",
      };
    case "yellow":
      return {
        text: "text-yellow-300",
        badgeBg: "bg-yellow-500/15",
        badgeBorder: "border-yellow-500/30",
        btnBg: "bg-yellow-600",
        btnHover: "hover:bg-yellow-500",
        activeBorder: "border-yellow-400",
        activeRing: "ring-yellow-400/30",
        glow: "from-yellow-500/20 via-yellow-500/5 to-transparent",
        softPanel: "bg-yellow-950/25 border-yellow-500/25",
      };
    case "emerald":
      return {
        text: "text-emerald-400",
        badgeBg: "bg-emerald-500/15",
        badgeBorder: "border-emerald-500/30",
        btnBg: "bg-emerald-600",
        btnHover: "hover:bg-emerald-500",
        activeBorder: "border-emerald-500",
        activeRing: "ring-emerald-500/30",
        glow: "from-emerald-600/20 via-emerald-500/5 to-transparent",
        softPanel: "bg-emerald-950/25 border-emerald-500/25",
      };
    case "indigo":
      return {
        text: "text-indigo-400",
        badgeBg: "bg-indigo-500/15",
        badgeBorder: "border-indigo-500/30",
        btnBg: "bg-indigo-600",
        btnHover: "hover:bg-indigo-500",
        activeBorder: "border-indigo-500",
        activeRing: "ring-indigo-500/30",
        glow: "from-indigo-600/20 via-indigo-500/5 to-transparent",
        softPanel: "bg-indigo-950/25 border-indigo-500/25",
      };
    case "blue":
      return {
        text: "text-blue-400",
        badgeBg: "bg-blue-500/15",
        badgeBorder: "border-blue-500/30",
        btnBg: "bg-blue-600",
        btnHover: "hover:bg-blue-500",
        activeBorder: "border-blue-500",
        activeRing: "ring-blue-500/30",
        glow: "from-blue-600/20 via-blue-500/5 to-transparent",
        softPanel: "bg-blue-950/25 border-blue-500/25",
      };
    case "violet":
      return {
        text: "text-violet-400",
        badgeBg: "bg-violet-500/15",
        badgeBorder: "border-violet-500/30",
        btnBg: "bg-violet-600",
        btnHover: "hover:bg-violet-500",
        activeBorder: "border-violet-500",
        activeRing: "ring-violet-500/30",
        glow: "from-violet-600/20 via-violet-500/5 to-transparent",
        softPanel: "bg-violet-950/25 border-violet-500/25",
      };
    case "cyan":
    default:
      return {
        text: "text-cyan-400",
        badgeBg: "bg-cyan-500/15",
        badgeBorder: "border-cyan-500/30",
        btnBg: "bg-cyan-600",
        btnHover: "hover:bg-cyan-500",
        activeBorder: "border-cyan-500",
        activeRing: "ring-cyan-500/30",
        glow: "from-cyan-600/20 via-cyan-500/5 to-transparent",
        softPanel: "bg-cyan-950/25 border-cyan-500/25",
      };
  }
}

function getSmartPartVisual(alt: string) {
  const n = (alt || "").toLowerCase();
  if (/ventilador|cooler|\bfan\b|disipador/.test(n)) {
    return { icon: <Fan className="w-6 h-6 text-sky-600" />, label: "VENTILADOR / COOLER" };
  }
  if (/cargador|adaptador|fuente/.test(n)) {
    return { icon: <Zap className="w-6 h-6 text-sky-600" />, label: "CARGADOR / FUENTE" };
  }
  if (/pantalla|display/.test(n)) {
    return { icon: <Monitor className="w-6 h-6 text-sky-600" />, label: "PANTALLA / DISPLAY" };
  }
  if (/teclado/.test(n)) {
    return { icon: <Keyboard className="w-6 h-6 text-sky-600" />, label: "TECLADO LAPTOP" };
  }
  if (/bater[ií]a|banco de carga|power bank/.test(n)) {
    return { icon: <Battery className="w-6 h-6 text-sky-600" />, label: "BATERÍA LAPTOP" };
  }
  if (/pin de carga|dc jack/.test(n)) {
    return { icon: <Cpu className="w-6 h-6 text-sky-600" />, label: "PIN DE CARGA / DC" };
  }
  if (/flex|bisagra|cable/.test(n)) {
    return { icon: <Cable className="w-6 h-6 text-sky-600" />, label: "CABLE FLEX / CONECTOR" };
  }
  if (/ssd|nvme|ram|ddr|disco/.test(n)) {
    return { icon: <HardDrive className="w-6 h-6 text-sky-600" />, label: "MEMORIA / DISCO" };
  }
  return { icon: <Package className="w-6 h-6 text-sky-600" />, label: "MULTITECNOLOGÍA" };
}

export function SafeProductImg({
  src,
  alt,
  className,
  loading,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}) {
  const isDeadHost = Boolean(
    !src ||
      src.toLowerCase().includes("multitecnologiavyv.com") ||
      src.toLowerCase().includes("placehold.co")
  );
  const [failed, setFailed] = React.useState(isDeadHost);

  React.useEffect(() => {
    const dead = Boolean(
      !src ||
        src.toLowerCase().includes("multitecnologiavyv.com") ||
        src.toLowerCase().includes("placehold.co")
    );
    setFailed(dead);
  }, [src]);

  if (failed) {
    const visual = getSmartPartVisual(alt);
    return (
      <div className="w-full h-full min-h-[42px] flex flex-col items-center justify-center bg-gradient-to-b from-white via-sky-50/70 to-slate-100 rounded-lg p-1.5 text-center select-none">
        <div className="w-10 h-10 rounded-xl bg-white border border-sky-200 shadow-xs flex items-center justify-center">
          {visual.icon}
        </div>
        <span className="mt-1 px-1.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[8px] font-black uppercase tracking-wider leading-none truncate max-w-full">
          {visual.label}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => {
        setFailed(true);
      }}
    />
  );
}

