import type { ReactNode } from "react";

type SectionBadgeProps = {
  children: ReactNode;
  className?: string;
};

export function SectionBadge({ children, className = "" }: SectionBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full bg-[#39b26f] px-4 py-1 text-xs font-semibold text-white ${className}`}
    >
      {children}
    </span>
  );
}

type PrimaryButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function PrimaryButton({ href, children, className = "" }: PrimaryButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full bg-[#14355a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#102b4a] ${className}`}
    >
      {children}
    </a>
  );
}

type WaveDividerProps = {
  top?: boolean;
  color?: string;
};

export function WaveDivider({ top = false, color = "#f2f4f7" }: WaveDividerProps) {
  return (
    <div className={`relative h-14 w-full overflow-hidden ${top ? "rotate-180" : ""}`}>
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M0,90 C250,160 400,20 720,60 C980,95 1180,150 1440,80 L1440,0 L0,0 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
