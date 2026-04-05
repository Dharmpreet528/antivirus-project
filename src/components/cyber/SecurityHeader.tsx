"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield,
  Activity,
  Bell,
  History,
  ShieldCheck,
  FileText,
  User,
  Wifi,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: Activity },
  { name: "Devices", href: "/dashboard/monitoring", icon: Shield },
  { name: "Alerts", href: "/dashboard/alerts", icon: Bell },
  { name: "Incidents", href: "/dashboard/incidents", icon: History },
  { name: "Policies", href: "/dashboard/policies", icon: ShieldCheck },
  { name: "Reports", href: "/dashboard/reports", icon: FileText },
];

export function SecurityHeader() {
  const pathname = usePathname();
  const [time, setTime] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString());
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 h-16 z-50 border-b border-primary/20 flex items-center px-4 md:px-6 justify-between"
        style={{
          background: "rgba(11, 15, 20, 0.92)",
          backdropFilter: "blur(20px)",
          fontFamily: "'Lexend', sans-serif",
        }}
      >
        {/* Left — Logo + Nav */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 bg-primary/10 border border-primary/50 flex items-center justify-center rounded transition-all group-hover:bg-primary group-hover:border-primary">
              <Shield className="w-4 h-4 text-primary group-hover:text-background transition-colors" />
            </div>
            <div className="hidden sm:block">
              <h1
                className="text-base font-bold leading-none text-primary tracking-tight"
                style={{ fontFamily: "'Lexend', sans-serif" }}
              >
                VANGUARD AI
              </h1>
              <p
                className="text-[9px] text-muted-foreground uppercase tracking-widest"
                style={{ fontFamily: "'Lexend', sans-serif" }}
              >
                Threat Defense Engine
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 rounded-md flex items-center gap-2 text-xs font-medium uppercase tracking-wide transition-all duration-200",
                    isActive
                      ? "bg-primary/10 text-primary border border-primary/25"
                      : "text-muted-foreground hover:text-primary hover:bg-white/5"
                  )}
                  style={{ fontFamily: "'Lexend', sans-serif" }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right — Status + User */}
        <div className="flex items-center gap-3">
          {/* Live status */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 border border-border/50">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <Wifi className="w-3 h-3 text-accent" />
            <span
              className="text-[10px] text-accent font-medium"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              SECURE
            </span>
          </div>

          {/* Clock */}
          <div
            className="hidden lg:block text-[10px] text-muted-foreground font-medium tabular-nums"
            style={{ fontFamily: "'Lexend', sans-serif" }}
          >
            {time ?? ""}
          </div>

          {/* User */}
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted border border-border hover:border-primary/50 transition-all duration-200">
            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-3 h-3 text-primary" />
            </div>
            <span
              className="text-xs font-medium hidden sm:inline text-foreground"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              Admin
            </span>
          </button>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className={cn("w-5 h-0.5 bg-foreground transition-all", mobileOpen && "rotate-45 translate-y-1.5")} />
            <span className={cn("w-5 h-0.5 bg-foreground transition-all", mobileOpen && "opacity-0")} />
            <span className={cn("w-5 h-0.5 bg-foreground transition-all", mobileOpen && "-rotate-45 -translate-y-1.5")} />
          </button>
        </div>
      </header>

      {/* Mobile Nav Dropdown */}
      {mobileOpen && (
        <div
          className="fixed top-16 left-0 right-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl lg:hidden"
          style={{ fontFamily: "'Lexend', sans-serif" }}
        >
          <nav className="flex flex-col p-3 gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-md flex items-center gap-3 text-sm font-medium uppercase tracking-wide transition-all",
                    isActive
                      ? "bg-primary/10 text-primary border border-primary/25"
                      : "text-muted-foreground hover:text-primary hover:bg-white/5"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
