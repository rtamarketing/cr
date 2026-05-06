import { LionMark } from "./LionMark";

type LionDividerProps = {
  className?: string;
  variant?: "ivory" | "dark";
};

export function LionDivider({ className = "", variant = "ivory" }: LionDividerProps) {
  const tone = variant === "dark" ? "text-gold-200" : "text-gold-400";
  const rule = variant === "dark" ? "bg-ivory/15" : "bg-charcoal-100/80";

  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      role="presentation"
      aria-hidden
    >
      <span className={`block h-px w-24 sm:w-32 ${rule}`} />
      <LionMark className={`h-6 w-6 ${tone}`} title="" />
      <span className={`block h-px w-24 sm:w-32 ${rule}`} />
    </div>
  );
}

export default LionDivider;
