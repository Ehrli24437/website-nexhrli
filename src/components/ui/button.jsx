import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "border border-elite-cyan/60 bg-elite-cyan text-surface-950 shadow-glow hover:bg-white",
  secondary:
    "border border-white/10 bg-white/[0.06] text-white hover:border-elite-cyan/50 hover:bg-elite-cyan/10",
  ghost:
    "border border-transparent bg-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white",
  danger:
    "border border-elite-red/40 bg-elite-red/10 text-elite-red hover:bg-elite-red hover:text-white"
};

export const Button = React.forwardRef(function Button(
  { className, variant = "secondary", size = "md", ...props },
  ref
) {
  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-5 text-sm"
  };

  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition duration-200 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
});
