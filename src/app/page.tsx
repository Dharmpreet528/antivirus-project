"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Shield,
  Terminal,
  Cpu,
  Globe,
  Zap,
  Activity,
  ShieldCheck,
  ChevronRight,
  Lock,
  Eye,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "AI Threat Detection",
    description:
      "Generative AI analysis of telemetry patterns to identify zero-day threats before they manifest across your endpoints.",
  },
  {
    icon: Activity,
    title: "Live Telemetry Stream",
    description:
      "Real-time streaming of device health, network activity, and file modifications across your entire node cluster.",
  },
  {
    icon: Terminal,
    title: "Automated Containment",
    description:
      "Define policies that automatically isolate infected nodes and quarantine malicious processes in milliseconds.",
  },
  {
    icon: Eye,
    title: "Incident Investigation",
    description:
      "Full incident history with AI-generated summaries, analyst notes, and resolution tracking in one place.",
  },
  {
    icon: Lock,
    title: "Policy Enforcement",
    description:
      "Configure detection sensitivity, auto-quarantine rules, and alert levels tailored to your security posture.",
  },
  {
    icon: AlertTriangle,
    title: "Smart Alert System",
    description:
      "Risk-score-based alerting with severity classification — Critical, Suspicious, and Low Risk — all actionable.",
  },
];

const STATS = [
  { label: "Uptime Protocol", value: "99.99%" },
  { label: "Threat Latency", value: "<12ms" },
  { label: "Active Nodes", value: "12,400+" },
  { label: "AI Confidence", value: "98.2%" },
];

// Animated terminal lines for hero visual
const TERMINAL_LINES = [
  { text: "> Initializing Vanguard AI engine...", color: "text-primary", delay: 0 },
  { text: "> Loading threat signature database...", color: "text-muted-foreground", delay: 0.4 },
  { text: "> Connecting to 8 endpoints...", color: "text-muted-foreground", delay: 0.8 },
  { text: "> [ALERT] SALES-TAB-12 risk score: 78", color: "text-yellow-400", delay: 1.2 },
  { text: "> [CRITICAL] IT-ADMIN-WS risk score: 91", color: "text-destructive", delay: 1.6 },
  { text: "> Auto-quarantine policy triggered.", color: "text-destructive", delay: 2.0 },
  { text: "> AI analysis: Privilege escalation attempt", color: "text-muted-foreground", delay: 2.4 },
  { text: "> Incident inc-9922 created.", color: "text-accent", delay: 2.8 },
  { text: "> Dashboard uplink stable. Latency: 12ms", color: "text-primary", delay: 3.2 },
  { text: "> System status: PROTECTED ✓", color: "text-accent", delay: 3.6 },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    setMounted(true);
    // Animate terminal lines one by one
    TERMINAL_LINES.forEach((_, i) => {
      setTimeout(() => {
        setVisibleLines(i + 1);
      }, i * 500);
    });
  }, []);

  if (!mounted) return null;

  return (
    <main
      className="min-h-screen bg-background text-foreground overflow-x-hidden"
      style={{ fontFamily: "'Lexend', sans-serif" }}
    >
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 opacity-5 data-grid" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[130px]" />
      </div>

      {/* ── NAVBAR ─────────────────────────────────────────────── */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-4 border-b border-primary/10 bg-background/70 backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-primary/10 border border-primary/50 flex items-center justify-center rounded">
            <Shield className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h1
              className="text-base font-bold text-primary leading-none"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              VANGUARD AI
            </h1>
            <p className="text-[9px] text-muted-foreground uppercase tracking-widest">
              Threat Defense Engine
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <a href="#features" className="hover:text-primary transition-colors">
            Capabilities
          </a>
          <a href="#security" className="hover:text-primary transition-colors">
            Protocol
          </a>
          <a href="#stats" className="hover:text-primary transition-colors">
            Network
          </a>
        </div>

        <Link href="/dashboard">
          <Button
            className="bg-primary text-background hover:bg-primary/90 font-semibold text-xs uppercase h-9 px-5"
            style={{ fontFamily: "'Lexend', sans-serif" }}
          >
            Launch Console
            <ChevronRight className="ml-1 w-3.5 h-3.5" />
          </Button>
        </Link>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative z-10 pt-24 pb-32 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              System Status: Online & Protected
            </div>

            {/* Headline */}
            <h2
              className="text-5xl md:text-6xl font-bold leading-tight tracking-tight text-white"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              AUTONOMOUS
              <br />
              <span className="text-primary">THREAT DEFENSE</span>
              <br />
              ENGINE
            </h2>

            <p className="text-muted-foreground text-base max-w-lg leading-relaxed">
              Enterprise-grade endpoint protection powered by AI. Real-time
              anomaly detection, automated response, and high-fidelity telemetry
              monitoring for modern organisations.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-primary text-background hover:bg-primary/90 font-semibold text-sm uppercase px-8 h-12 w-full sm:w-auto"
                  style={{ fontFamily: "'Lexend', sans-serif" }}
                >
                  Launch Dashboard
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <a href="#features">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-border text-muted-foreground hover:bg-white/5 hover:text-primary font-semibold text-sm uppercase px-8 h-12 w-full sm:w-auto"
                  style={{ fontFamily: "'Lexend', sans-serif" }}
                >
                  View Capabilities
                </Button>
              </a>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-muted-foreground font-medium">
              <span className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-primary" /> AI Core v8.2
              </span>
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" /> Zero-Trust Architecture
              </span>
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-accent" /> Real-time Detection
              </span>
            </div>
          </motion.div>

          {/* Right — Terminal Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-primary/5 rounded-2xl blur-2xl" />

            {/* Terminal window */}
            <div className="relative z-10 rounded-xl border border-primary/20 overflow-hidden bg-[#050810]">
              {/* Title bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-muted/40 border-b border-border/50">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-accent/70" />
                </div>
                <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">
                  VANGUARD_CORE.EXE
                </span>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
                  <span className="text-[10px] text-destructive font-medium">LIVE</span>
                </div>
              </div>

              {/* Terminal content */}
              <div className="p-5 space-y-2 min-h-[320px]" style={{ fontFamily: "'Lexend', sans-serif" }}>
                {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`text-xs font-medium ${line.color}`}
                  >
                    {line.text}
                    {i === visibleLines - 1 && (
                      <span className="inline-block w-2 h-3.5 bg-primary ml-1 animate-pulse align-middle" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5 }}
              className="absolute -top-4 -right-4 px-4 py-3 bg-accent/10 border border-accent/30 rounded-lg backdrop-blur-md hidden md:flex items-center gap-2"
            >
              <Activity className="w-5 h-5 text-accent" />
              <div>
                <p className="text-[10px] text-accent font-semibold uppercase">8 Nodes</p>
                <p className="text-[9px] text-muted-foreground">Active</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-4 -left-4 px-4 py-3 bg-destructive/10 border border-destructive/30 rounded-lg backdrop-blur-md hidden md:flex items-center gap-2"
            >
              <AlertTriangle className="w-5 h-5 text-destructive" />
              <div>
                <p className="text-[10px] text-destructive font-semibold uppercase">2 Critical</p>
                <p className="text-[9px] text-muted-foreground">Alerts Active</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────────────── */}
      <section
        id="features"
        className="relative z-10 py-24 px-6 border-y border-white/5 bg-card/20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <p className="text-xs font-semibold text-primary uppercase tracking-[0.4em]">
              Core Capabilities
            </p>
            <h2
              className="text-3xl md:text-5xl font-bold tracking-tight"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              TOTAL ENDPOINT PROTECTION
            </h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              Every module works together to give your security team complete
              visibility and control.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all group"
              >
                <div className="w-11 h-11 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h4
                  className="text-sm font-semibold mb-2 text-white"
                  style={{ fontFamily: "'Lexend', sans-serif" }}
                >
                  {feature.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────────────── */}
      <section id="stats" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center space-y-2"
              >
                <p
                  className="text-4xl md:text-5xl font-bold text-white"
                  style={{ fontFamily: "'Lexend', sans-serif" }}
                >
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-primary uppercase tracking-widest">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA panel */}
          <div
            id="security"
            className="rounded-2xl border border-primary/20 bg-card/60 p-12 text-center"
            style={{ boxShadow: "0 0 40px rgba(0,245,212,0.05)" }}
          >
            <h2
              className="text-2xl md:text-4xl font-bold mb-4 tracking-tight"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              SECURE YOUR INFRASTRUCTURE
            </h2>
            <p className="text-muted-foreground text-sm mb-8 max-w-lg mx-auto leading-relaxed">
              Vanguard AI gives your team real-time visibility, automated
              containment, and AI-powered incident analysis — all in one
              dashboard.
            </p>
            <Link href="/dashboard">
              <Button
                size="lg"
                className="bg-primary text-background hover:bg-primary/90 font-semibold text-sm uppercase px-12 h-12"
                style={{ fontFamily: "'Lexend', sans-serif" }}
              >
                Launch Console Access
                <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer className="relative z-10 py-10 px-6 border-t border-white/10 bg-background">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            <span
              className="text-sm font-bold text-primary"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              VANGUARD AI
            </span>
          </div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">
            © 2025 Vanguard Threat Defense. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs font-medium uppercase text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
