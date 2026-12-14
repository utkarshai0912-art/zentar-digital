"use client";

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import {
  forwardRef,
  useCallback,
  useRef,
  useState,
  type ButtonHTMLAttributes,
} from "react";
import { motion } from "framer-motion";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gradient";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
}

interface Ripple {
  x: number;
  y: number;
  id: number;
}

function mergeRefs<T>(...refs: (React.Ref<T> | null | undefined)[]) {
  return (node: T) => {
    for (const ref of refs) {
      if (typeof ref === "function") {
        ref(node);
      } else if (ref && typeof ref === "object") {
        (ref as React.MutableRefObject<T | null>).current = node;
      }
    }
  };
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
      onClick,
      ...props
    },
    ref,
  ) => {
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);
    const [ripples, setRipples] = useState<Ripple[]>([]);
    const rippleIdRef = useRef(0);

    const handleMouseMove = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (!buttonRef.current) return;
        const rect = buttonRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const offsetX = (e.clientX - centerX) / (rect.width / 2);
        const offsetY = (e.clientY - centerY) / (rect.height / 2);
        setMousePos({ x: offsetX * 8, y: offsetY * 8 });
      },
      [],
    );

    const handleMouseLeave = useCallback(() => {
      setMousePos({ x: 0, y: 0 });
      setIsHovered(false);
    }, []);

    const handleMouseEnter = useCallback(() => {
      setIsHovered(true);
    }, []);

    const handleClick = useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!buttonRef.current) return;
        const rect = buttonRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = rippleIdRef.current++;
        setRipples((prev) => [...prev, { x, y, id }]);
        setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 600);
        onClick?.(e);
      },
      [onClick],
    );

    const variants = {
      primary:
        "bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/25 hover:shadow-primary/40",
      secondary:
        "bg-surface-light hover:bg-surface-lighter text-foreground border border-border hover:border-border-light",
      outline:
        "border border-primary/50 text-primary hover:bg-primary/10 hover:border-primary",
      ghost: "text-muted hover:text-foreground hover:bg-surface-light",
      gradient:
        "bg-gradient-to-r from-primary via-accent to-cyan text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02]",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm rounded-lg",
      md: "px-6 py-3 text-base rounded-xl",
      lg: "px-8 py-4 text-lg rounded-xl",
    };

    return (
      <motion.div
        className="relative inline-flex"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        animate={{
          scale: isHovered && !disabled && !loading ? 1.03 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        <button
          ref={mergeRefs(ref, buttonRef)}
          disabled={disabled || loading}
          className={cn(
            "inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden relative",
            variants[variant],
            sizes[size],
            className,
          )}
          onClick={handleClick}
          {...props}
        >
          {/* Ripple effects */}
          {ripples.map((ripple) => (
            <motion.span
              key={ripple.id}
              className="absolute pointer-events-none rounded-full bg-white/30"
              style={{
                left: ripple.x - 50,
                top: ripple.y - 50,
                width: 100,
                height: 100,
                borderRadius: "50%",
              }}
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 4, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          ))}

          {/* Magnetically tracked content */}
          <motion.div
            className="relative z-10 inline-flex items-center gap-2"
            animate={{ x: mousePos.x, y: mousePos.y }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 15,
              mass: 0.1,
            }}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : icon}
            {children}
          </motion.div>
        </button>
      </motion.div>
    );
  },
);

Button.displayName = "Button";
export default Button;
