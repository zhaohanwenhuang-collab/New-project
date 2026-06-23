import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-md border border-white/12 bg-[#10131f] px-3 py-2 text-sm text-[#f8fbff] caret-blue-300 shadow-inner shadow-black/20 ring-offset-background transition file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[#f8fbff] placeholder:text-white/42 focus-visible:border-blue-300/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-50 [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0_1000px_#10131f_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#f8fbff]",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
