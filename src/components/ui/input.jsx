import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef(function Input({ className, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        "h-10 w-full rounded-md border border-white/10 bg-white/[0.055] px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-elite-cyan/60 focus:ring-2 focus:ring-elite-cyan/15",
        className
      )}
      {...props}
    />
  );
});

export const Select = React.forwardRef(function Select({ className, ...props }, ref) {
  return (
    <select
      ref={ref}
      className={cn(
        "h-10 w-full rounded-md border border-white/10 bg-surface-900 px-3 text-sm text-white outline-none transition focus:border-elite-cyan/60 focus:ring-2 focus:ring-elite-cyan/15",
        className
      )}
      {...props}
    />
  );
});

export const Textarea = React.forwardRef(function Textarea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(
        "min-h-24 w-full resize-y rounded-md border border-white/10 bg-white/[0.055] px-3 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-elite-cyan/60 focus:ring-2 focus:ring-elite-cyan/15",
        className
      )}
      {...props}
    />
  );
});
