"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ANGRY_RESET_MS = 12_000;
const PI_X = 72;
const PI_Y = 96;

export function EdgePeasant() {
  const reduced = useReducedMotion();
  const [angry, setAngry] = useState(false);
  const [pitchDeg, setPitchDeg] = useState(-6);
  const pivotRef = useRef<SVGCircleElement>(null);
  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const angryTimeoutRef = useRef<number | null>(null);

  const updatePitch = useCallback(() => {
    if (!angry || reduced) return;
    const el = pivotRef.current;
    if (!el) return;
    const { x: cx, y: cy } = pointerRef.current;
    const r = el.getBoundingClientRect();
    const px = r.left + r.width / 2;
    const py = r.top + r.height / 2;
    const dx = cx - px;
    const dy = cy - py;
    const rad = Math.atan2(dy, dx);
    let deg = (rad * 180) / Math.PI + 92;
    deg = Math.min(58, Math.max(-72, deg));
    setPitchDeg(deg);
    rafRef.current = null;
  }, [angry, reduced]);

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      if (!angry || reduced) return;
      pointerRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(updatePitch);
      }
    },
    [angry, reduced, updatePitch],
  );

  useEffect(() => {
    if (!angry || reduced) return;
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [angry, reduced, onPointerMove]);

  useEffect(() => {
    if (!angry || reduced) return;
    pointerRef.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 3,
    };
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(updatePitch);
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [angry, reduced, updatePitch]);

  useEffect(() => {
    return () => {
      if (angryTimeoutRef.current != null)
        window.clearTimeout(angryTimeoutRef.current);
    };
  }, []);

  function toggleProvoke() {
    if (!angry) {
      setAngry(true);
      if (reduced) setPitchDeg(34);
      if (angryTimeoutRef.current != null)
        window.clearTimeout(angryTimeoutRef.current);
      angryTimeoutRef.current = window.setTimeout(() => {
        setAngry(false);
        setPitchDeg(-6);
      }, ANGRY_RESET_MS);
    } else {
      setAngry(false);
      setPitchDeg(-6);
      if (angryTimeoutRef.current != null)
        window.clearTimeout(angryTimeoutRef.current);
      angryTimeoutRef.current = null;
    }
  }

  const rotation = angry ? (reduced ? 34 : pitchDeg) : -6;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-end pb-[env(safe-area-inset-bottom)] pr-2 sm:pr-6">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleProvoke();
        }}
        className={`pointer-events-auto min-h-[3rem] min-w-[3rem] touch-manipulation rounded-2xl border border-amber-950/20 bg-amber-50/35 p-1.5 shadow-sm backdrop-blur-[2px] transition-colors hover:bg-amber-50/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800 sm:min-h-[3.25rem] sm:min-w-[3.25rem] ${
          angry ? "ring-2 ring-rose-700/45" : ""
        } ${!reduced ? "edge-peasant-walk" : ""}`}
        aria-label={
          angry
            ? "Peasant mascot is provoked — tap again to calm"
            : "Animated peasant mascot—tap to provoke"
        }
      >
        <svg
          viewBox="0 0 126 156"
          className={`h-[5rem] w-[4.85rem] sm:h-[6.35rem] sm:w-[6.1rem] ${
            angry ? "drop-shadow-[0_3px_10px_rgba(185,28,28,0.25)]" : ""
          }`}
          role="img"
          aria-hidden
        >
          <title>Village mascot with pitchfork</title>

          {/* boots + tunic */}
          <ellipse cx={52} cy={122} rx={22} ry={18} fill="#57534e" />
          <ellipse cx={62} cy={112} rx={30} ry={34} fill="#78350f" />

          {/* head */}
          <circle
            cx={72}
            cy={54}
            r={26}
            className={angry ? "fill-rose-200" : "fill-[#fcd9a9]"}
          />
          <circle cx={64} cy={50} r={2.75} fill="#292524" />
          <circle cx={80} cy={50} r={2.75} fill="#292524" />
          {angry ? (
            <path
              d="M64 74 Q71 58 82 74"
              fill="none"
              stroke="#7f1d1d"
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M64 72 Q71 82 82 70"
              fill="none"
              stroke="#292524"
              strokeWidth={2}
              strokeLinecap="round"
            />
          )}

          {/* cap */}
          <path
            d="M46 62 Q72 28 118 62 L122 154 L38 154 L46 62 Z"
            fill="#92400e"
            stroke="#451a03"
            strokeWidth={1}
          />

          <circle
            ref={pivotRef}
            cx={PI_X}
            cy={PI_Y}
            r={4}
            fill="transparent"
          />

          <g transform={`rotate(${rotation} ${PI_X} ${PI_Y})`}>
            <line
              x1={PI_X}
              y1={PI_Y + 4}
              x2={118}
              y2={12}
              stroke="#44403c"
              strokeWidth={4.5}
              strokeLinecap="round"
            />
            <line x1={104} y1={20} x2={124} y2={44} stroke="#44403c" strokeWidth={2.8} strokeLinecap="round" />
            <line x1={110} y1={14} x2={128} y2={36} stroke="#44403c" strokeWidth={2.8} strokeLinecap="round" />
            <line x1={116} y1={8} x2={130} y2={28} stroke="#44403c" strokeWidth={2.8} strokeLinecap="round" />
          </g>

          <line
            x1={4}
            y1={148}
            x2={122}
            y2={148}
            stroke="#a8a29e"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
