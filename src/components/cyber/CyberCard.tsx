"use client";

import { cn } from "@/lib/utils";

interface CyberCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'primary' | 'danger' | 'accent';
}

export function CyberCard({
  children,
  className,
  title,
  subtitle,
  variant = 'default',
}: CyberCardProps) {
  const variantStyles = {
    default: 'border-border/50 hover:border-primary/30',
    primary: 'border-primary/30 hover:border-primary/60',
    danger: 'border-destructive/30 hover:border-destructive/60',
    accent: 'border-accent/30 hover:border-accent/60',
  };

  const glowStyles = {
    default: '',
    primary: 'shadow-[0_0_15px_rgba(0,245,212,0.07)]',
    danger: 'shadow-[0_0_15px_rgba(255,61,90,0.07)]',
    accent: 'shadow-[0_0_15px_rgba(158,240,26,0.07)]',
  };

  const topBarStyles = {
    default: 'via-primary/20',
    primary: 'via-primary/40',
    danger: 'via-destructive/40',
    accent: 'via-accent/40',
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border bg-card/80 backdrop-blur-md p-5 transition-all duration-300",
        variantStyles[variant],
        glowStyles[variant],
        className
      )}
    >
      {/* Top shimmer line */}
      <div
        className={cn(
          "absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent to-transparent",
          topBarStyles[variant]
        )}
      />

      {/* Corner dot */}
      <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-primary/30" />

      {/* Title block */}
      {(title || subtitle) && (
        <div className="mb-4">
          {title && (
            <h3
              className="text-xs font-semibold text-muted-foreground uppercase tracking-widest"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              {title}
            </h3>
          )}
          {subtitle && (
            <p
              className="text-[11px] text-muted-foreground/60 mt-0.5"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
