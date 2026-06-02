import { cn } from "@/lib/utils";

const styles = {
  neutral: "border-white/10 bg-white/[0.06] text-slate-300",
  success: "border-elite-green/40 bg-elite-green/10 text-elite-green",
  danger: "border-elite-red/40 bg-elite-red/10 text-elite-red",
  warning: "border-elite-amber/40 bg-elite-amber/10 text-elite-amber",
  info: "border-elite-cyan/40 bg-elite-cyan/10 text-elite-cyan",
  violet: "border-elite-violet/40 bg-elite-violet/10 text-elite-violet"
};

export function Badge({ className, variant = "neutral", ...props }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1 rounded-md border px-2 text-xs font-semibold",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
