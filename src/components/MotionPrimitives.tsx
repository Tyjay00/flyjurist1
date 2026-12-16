import React from 'react';
import { motion } from 'motion/react';

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

interface WrapperProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/* Always immediately visible to guarantee zero scroll-blocking or layout stutter */
export const RevealBlock: React.FC<WrapperProps> = ({
  children,
  className = '',
}) => {
  return <div className={className}>{children}</div>;
};

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  className = '',
}) => {
  return <div className={className}>{children}</div>;
};

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
}) => {
  return <div className={className}>{children}</div>;
};

export const LiveBeacon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    className={`relative inline-flex h-2.5 w-2.5 items-center justify-center ${className}`}
    aria-hidden="true"
  >
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D49B35] opacity-70" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D49B35]" />
  </span>
);

export const BroadcastEqualizer: React.FC<{ active?: boolean }> = ({ active = true }) => (
  <span className="inline-flex items-end gap-[2px] h-3.5" aria-hidden="true">
    {[0, 0.22, 0.42].map((delay, idx) => (
      <motion.span
        key={idx}
        animate={active ? { scaleY: [0.35, 1, 0.45, 0.9, 0.35] } : { scaleY: 0.35 }}
        transition={
          active
            ? { duration: 1.1, delay, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.2 }
        }
        style={{ transformOrigin: 'bottom' }}
        className="w-[2.5px] h-full rounded-full bg-[#D49B35] transform-gpu"
      />
    ))}
  </span>
);

export const HorizonFlightSweep: React.FC<{ label?: string }> = ({
  label = 'JNB · CONTINENTAL CORRIDOR',
}) => (
  <div className="relative flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-[#92400E]/85 select-none overflow-hidden py-1">
    <span className="shrink-0">{label}</span>
    <div className="relative flex-1 h-[1px] bg-[#D49B35]/35" />
    <span className="w-1.5 h-1.5 rounded-full bg-[#D49B35] shrink-0" aria-hidden="true" />
  </div>
);

export const AviationFlightPath: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 640 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="flightArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D49B35" stopOpacity="0" />
          <stop offset="45%" stopColor="#D49B35" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FAF9F6" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Radar latitude rings */}
      <circle
        cx="580"
        cy="58"
        r="110"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
        strokeDasharray="4 8"
      />
      <circle
        cx="580"
        cy="58"
        r="175"
        stroke="rgba(212,155,53,0.12)"
        strokeWidth="1"
      />

      {/* Continental trajectory arc */}
      <motion.path
        id="fj-flight-arc"
        d="M 40 200 Q 290 40 580 58"
        stroke="url(#flightArcGrad)"
        strokeWidth="1.6"
        strokeDasharray="6 6"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE_EDITORIAL }}
      />

      {/* Secondary high-altitude meridian */}
      <motion.path
        d="M 140 225 Q 360 110 610 120"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.9, delay: 0.2, ease: EASE_EDITORIAL }}
      />

      {/* Origin waypoint */}
      <circle cx="40" cy="200" r="3" fill="#D49B35" />

      {/* Pulsing radar beacon at hub */}
      <motion.circle
        cx="580"
        cy="58"
        r="12"
        stroke="#D49B35"
        strokeWidth="1"
        animate={{ scale: [0.6, 1.7], opacity: [0.65, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
        style={{ transformOrigin: '580px 58px' }}
      />
      <circle cx="580" cy="58" r="4" fill="#E5A93C" />

      {/* Native SMIL aircraft silhouette cruising smoothly along flight corridor */}
      <g>
        <animateMotion
          dur="14s"
          repeatCount="indefinite"
          rotate="auto"
          path="M 40 200 Q 290 40 580 58"
        />
        <path
          d="M 9 0 L -5 -4.5 L -2.5 0 L -5 4.5 Z"
          fill="#FAF9F6"
          stroke="#D49B35"
          strokeWidth="0.8"
        />
      </g>
    </svg>
  );
};
