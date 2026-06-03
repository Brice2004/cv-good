import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-white hover:opacity-90 shadow-lg shadow-primary/25",
      secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10",
      ghost: "text-zinc-400 hover:text-white hover:bg-white/5",
      outline: "border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white",
    };

    const sizes = {
      sm: "h-9 px-3 text-xs rounded-lg",
      md: "h-12 px-6 text-sm font-medium rounded-xl",
      lg: "h-14 px-8 text-base font-bold rounded-2xl",
      icon: "h-9 w-9 p-0 rounded-lg",
    };

    return (
      <button
        className={cn(
          "inline-flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
