"use client";

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gradient";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading,
      icon,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const variants = {
      primary:
        "bg-foreground text-background hover:bg-[#e4ddd0] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]",
      gradient:
        "bg-foreground text-background hover:bg-[#e4ddd0] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]",
      secondary:
        "bg-surface-lighter text-foreground border border-border-light hover:bg-[#2f2c28]",
      outline:
        "bg-surface-light text-foreground border border-border-light hover:bg-surface-lighter",
      ghost:
        "text-secondary hover:text-foreground hover:bg-surface-light",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm rounded-lg",
      md: "h-11 px-5 text-sm rounded-[10px]",
      lg: "h-12 px-6 text-[15px] rounded-[10px]",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} /> : icon}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
export default Button;
