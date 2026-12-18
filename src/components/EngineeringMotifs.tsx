import React from 'react';
import { useRevealGroup } from '../hooks/useMotionEffects';

export function RevealGroup({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, revealed } = useRevealGroup<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-reveal-state={revealed ? 'visible' : 'hidden'}
      className={`km-reveal ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Architectural circuit trace backdrop for Product Development & Automotive sections.
 * Purely structural framing — no telemetry simulation.
 */
export function CircuitTracesBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 240"
      className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-none opacity-35 text-[var(--km-accent)]"
      fill="none"
    >
      <path
        d="M120 40 H320 L360 80 H560"
        stroke="currentColor"
        strokeWidth="1.25"
        className="km-packet-trace"
      />
      <path
        d="M180 120 H290 L330 160 H600"
        stroke="var(--km-border-strong)"
        strokeWidth="1.25"
      />
      <path
        d="M240 200 H420 L455 165 H580"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.6"
      />
      <circle cx="320" cy="40" r="3.5" fill="currentColor" />
      <circle cx="560" cy="80" r="3.5" fill="currentColor" />
      <circle cx="290" cy="120" r="3" fill="var(--km-border-strong)" />
      <circle cx="420" cy="200" r="3" fill="currentColor" />
    </svg>
  );
}

/**
 * Architectural data bus & packet lane SVG for Software Services & Delivery Models.
 */
export function DataPacketBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 220"
      className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-none opacity-35 text-[var(--km-accent)]"
      fill="none"
    >
      <line x1="80" y1="54" x2="580" y2="54" stroke="var(--km-border-strong)" strokeWidth="1" />
      <line x1="120" y1="108" x2="580" y2="108" stroke="currentColor" strokeWidth="1.25" className="km-packet-trace" />
      <line x1="160" y1="162" x2="580" y2="162" stroke="var(--km-border-strong)" strokeWidth="1" />
      <rect x="240" y="96" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.25" fill="var(--km-surface)" />
      <rect x="410" y="42" width="24" height="24" rx="4" stroke="var(--km-border-strong)" strokeWidth="1.25" fill="var(--km-surface)" />
      <rect x="340" y="150" width="24" height="24" rx="4" stroke="var(--km-border-strong)" strokeWidth="1.25" fill="var(--km-surface)" />
    </svg>
  );
}

/**
 * Architectural V&V node matrix backdrop for Testing & Engineering Consulting.
 */
export function NetworkNodesBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 220"
      className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-none opacity-30 text-[var(--km-accent)]"
      fill="none"
    >
      <path d="M160 60 L300 40 L440 90 L320 165 Z" stroke="var(--km-border-strong)" strokeWidth="1.1" />
      <path d="M300 40 L320 165 M160 60 L440 90" stroke="currentColor" strokeWidth="1" className="km-packet-trace" />
      <circle cx="160" cy="60" r="4" fill="var(--km-border-strong)" />
      <circle cx="300" cy="40" r="4.5" fill="currentColor" />
      <circle cx="440" cy="90" r="4" fill="currentColor" />
      <circle cx="320" cy="165" r="4" fill="var(--km-border-strong)" />
    </svg>
  );
}
