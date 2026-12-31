import  { useEffect, useMemo, useState } from "react";
import { Activity, Clock, Layers, Lock, Radio, Sparkles } from "lucide-react";
import logoImage from "../assets/logo.png";

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

export interface ComingSoonProps {
  title?: string;
  subtitle?: string;
  targetTimestamp?: number;
  storageKey?: string;
}

const DEFAULT_STORAGE_KEY = "cs_target_ms_2027_1pm"; // bumped so cached browsers pick up the new time
const DEFAULT_TARGET_MS = new Date("2027-01-01T13:00:00+05:30").getTime();

const TICKER_ITEMS = [
  "BNB SMART CHAIN • BEP-20",
  "DIRECT STATE TELEMETRY",
  "GUARD-BAND ARCHITECTURE",
  "LOW-LATENCY INTERFACE",
  "SCHEDULED LAUNCH SEQUENCE",
  "MOBILE-FIRST EXPERIENCE",
];

function computeCountdown(targetMs: number, nowMs: number): CountdownState {
  const diff = Math.max(0, targetMs - nowMs);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isComplete: diff <= 0,
  };
}

export default function ComingSoon({
  title = "Launching Soon",
  subtitle = "We are putting the final polish on our next-generation BNB Smart Chain experience. Stay tuned for the official rollout.",
  targetTimestamp = DEFAULT_TARGET_MS,
  storageKey = DEFAULT_STORAGE_KEY,
}: ComingSoonProps) {
  const [targetMs] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = Number(saved);
        if (Number.isFinite(parsed) && parsed > 0) return parsed;
      }
    } catch {
      // Ignore storage failures
    }
    return targetTimestamp;
  });

  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdown = useMemo(
    () => computeCountdown(targetMs, nowMs),
    [targetMs, nowMs],
  );

  const units = [
    { label: "Days", value: countdown.days, delay: "0.08s" },
    { label: "Hours", value: countdown.hours, delay: "0.16s" },
    { label: "Minutes", value: countdown.minutes, delay: "0.24s" },
    { label: "Seconds", value: countdown.seconds, delay: "0.32s" },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[radial-gradient(circle_at_12%_14%,rgba(0,223,216,0.22),transparent_42%),radial-gradient(circle_at_88%_82%,rgba(18,143,141,0.2),transparent_44%),#F4F9F9] px-4 py-6 text-[#0D2C32] sm:px-6 sm:py-10">
      {/* Dot Matrix Lattice Backdrop */}
      <div
        className="cs-lattice-bg pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />

      {/* Decorative Floating Orbital Rings */}
      <div
        className="cs-spin-slow pointer-events-none fixed -right-28 -top-28 z-0 h-80 w-80 rounded-full border-2 border-dashed border-[#00DFD8]/45"
        aria-hidden="true"
      />
      <div
        className="cs-spin-reverse pointer-events-none fixed -bottom-32 -left-32 z-0 h-96 w-96 rounded-full border-2 border-dashed border-[#128F8D]/30"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-8 sm:gap-10">
        {/* Top Bar with Logo */}
        <header className="cs-anim-down flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-[10px_24px_12px_26px] border-2 border-[#0D2C32] bg-white/95 px-4 py-3.5 shadow-[-6px_8px_0_rgba(13,44,50,0.16)] backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src={logoImage}
              alt="Orbix Logo"
              className="h-11 w-auto object-contain drop-shadow-[0_4px_10px_rgba(18,143,141,0.28)] sm:h-14"
            />
            <div className="flex flex-col">
              <span className="font-mono text-base font-black uppercase tracking-[0.2em] text-[#0D2C32] sm:text-lg">
                Orbix
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0D706E]">
                BNB Smart Chain
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-[6px_14px_10px_18px] border-2 border-[#0D2C32] bg-[#0D2C32] px-3 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#5EEBE6] shadow-[-2px_3px_0_#00DFD8]">
              <Radio className="h-3.5 w-3.5 animate-pulse text-[#00DFD8]" />
              <span>BEP-20</span>
            </span>

            <div className="inline-flex items-center gap-2 rounded-[6px_14px_10px_18px] border-2 border-[#0D2C32] bg-[#E4F6F5] px-3 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider">
              <span
                className="cs-pulse-dot h-2 w-2 rounded-full bg-[#00DFD8]"
                aria-hidden="true"
              />
              <span>
                {countdown.isComplete ? "Launch Ready" : "Coming Soon"}
              </span>
            </div>
          </div>
        </header>

        {/* Auto-Scrolling Slide Ticker */}
        <div
          className="overflow-hidden rounded-[8px_18px_12px_22px] border-2 border-[#0D2C32] bg-[#0D2C32] py-2.5 shadow-[-4px_5px_0_#00DFD8]"
          aria-hidden="true"
        >
          <div className="cs-marquee-track flex w-max items-center gap-9 whitespace-nowrap">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-2.5 font-mono text-xs font-extrabold uppercase tracking-widest text-[#5EEBE6]"
              >
                <span className="h-2 w-2 rounded-full bg-[#00DFD8]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Hero & Countdown */}
        <main className="cs-card cs-anim-left flex flex-col">
          <div className="cs-card-head">
            <span className="inline-flex items-center gap-2">
              <Activity className="h-3.5 w-3.5 text-[#00DFD8]" />
              Release Sequence
            </span>
            <span>{countdown.isComplete ? "00D" : "COUNTDOWN"}</span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-8 p-6 sm:p-9">
            {/* Hero Brand Visual + Heading */}
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="relative mx-auto flex h-24 w-24 shrink-0 items-center justify-center sm:mx-0 sm:h-28 sm:w-28">
                <div
                  className="cs-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-[#00DFD8]"
                  aria-hidden="true"
                />
                <div className="cs-float flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[#0D2C32] bg-[#E4F6F5] p-2.5 sm:h-24 sm:w-24">
                  <img
                    src={logoImage}
                    alt="Orbix Emblem"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="space-y-3 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 rounded-[6px_14px_10px_18px] border-2 border-[#0D2C32] bg-[#E4F6F5] px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#0D706E]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Scheduled Deployment</span>
                </div>

                <h1 className="cs-title text-3xl font-black uppercase leading-[1.04] tracking-tight sm:text-5xl">
                  {title}
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-[#4B6166] sm:text-base">
                  {subtitle}
                </p>
              </div>
            </div>

            {/* Staggered Countdown Grid */}
            <div
              className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5"
              aria-live="polite"
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  style={{ animationDelay: unit.delay }}
                  className="cs-tile cs-anim-up hover:-translate-y-1.5"
                >
                  <div className="relative z-10 font-mono text-3xl font-black leading-none text-[#0D2C32] sm:text-4xl">
                    {String(unit.value).padStart(2, "0")}
                  </div>
                  <div className="relative z-10 mt-2 font-mono text-[10px] font-black uppercase tracking-[0.14em] text-[#0D706E]">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Deployment Progress Bar */}
            <div className="space-y-2.5 rounded-[8px_16px_12px_20px] border-2 border-[#0D2C32]/20 bg-[#F4F9F9] p-4">
              <div className="flex items-center justify-between font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#0D2C32]">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-[#128F8D]" />
                  Rollout Readiness
                </span>
                <span className="text-[#0D706E]">Final Staging</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#0D2C32]/30 bg-white">
                <div className="cs-progress-bar h-full rounded-full bg-gradient-to-r from-[#0D706E] via-[#128F8D] to-[#00DFD8]" />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#0D2C32]/15 pt-5 font-mono text-xs font-bold text-[#4B6166]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#128F8D]" />
                Target: {new Date(targetMs).toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[#128F8D]" />
                Verified Staging
              </span>
            </div>
          </div>
        </main>

        {/* Clean Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#0D2C32]/20 pt-5 font-mono text-xs font-bold text-[#4B6166]">
          <span>© {new Date().getFullYear()} Orbix. All rights reserved.</span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#128F8D]" />
            Support:{" "}
            <a
              href="mailto:support@example.com"
              className="text-[#0D706E] hover:underline"
            >
              support@example.com
            </a>
          </span>
        </footer>
      </div>
    </div>
  );
}
