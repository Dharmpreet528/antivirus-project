"use client";

import { motion } from "framer-motion";
import { CyberCard } from "@/components/cyber/CyberCard";
import { TelemetryLog } from "@/components/cyber/TelemetryLog";
import {
  Shield,
  ShieldAlert,
  Activity,
  Heart,
  ArrowUpRight,
  ArrowDownRight,
  Cpu,
  CheckCircle,
  Clock,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { cn } from "@/lib/utils";
import {
  getDashboardStats,
  MOCK_ALERTS,
  MOCK_INCIDENTS,
  MOCK_DEVICES,
  RISK_CHART_DATA,
  SEVERITY_CHART_DATA,
} from "@/app/lib/mock-data";
import Link from "next/link";

const font = { fontFamily: "'Lexend', sans-serif" };

export default function DashboardPage() {
  const stats = getDashboardStats();

  const STAT_CARDS = [
    {
      label: "Protected Endpoints",
      value: stats.totalDevices.toString(),
      icon: Shield,
      trend: `${stats.onlineDevices} online`,
      up: true,
      variant: "primary" as const,
    },
    {
      label: "Active Threats",
      value: stats.activeThreats.toString().padStart(2, "0"),
      icon: ShieldAlert,
      trend: "Requires action",
      up: false,
      variant: "danger" as const,
    },
    {
      label: "Quarantined Nodes",
      value: stats.quarantinedNodes.toString().padStart(2, "0"),
      icon: Cpu,
      trend: "Risk score > 80",
      up: false,
      variant: "danger" as const,
    },
    {
      label: "Security Health",
      value: `${stats.healthScore}%`,
      icon: Heart,
      trend: `${stats.resolvedToday} resolved`,
      up: true,
      variant: "primary" as const,
    },
  ];

  const SYSTEM_STATUS = [
    { label: "Core AI Engine", status: "Nominal", color: "text-primary" },
    { label: "Telemetry Uplink", status: "Active", color: "text-primary" },
    { label: "Threat Database", status: "v8.2.1", color: "text-muted-foreground" },
    { label: "Policy Engine", status: "Enforcing", color: "text-accent" },
    { label: "Incident Tracker", status: `${MOCK_INCIDENTS.length} open`, color: "text-muted-foreground" },
  ];

  // Recent unresolved alerts for quick view
  const recentAlerts = MOCK_ALERTS.filter((a) => !a.resolved).slice(0, 3);

  return (
    <div className="space-y-6 py-6" style={font}>

      {/* ── Page Header ───────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2
            className="text-2xl font-bold text-primary uppercase leading-none"
            style={font}
          >
            Security Overview
          </h2>
          <p className="text-xs text-muted-foreground mt-1 font-medium" style={font}>
            SYSTEM STATUS:{" "}
            <span className="text-accent font-semibold">PROTECTED</span> | UPTIME: 99.99%
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-accent/20 bg-accent/5">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-semibold text-accent uppercase" style={font}>
            Live Monitoring Active
          </span>
        </div>
      </div>

      {/* ── Stat Cards ────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <CyberCard variant={stat.variant} className="flex items-center justify-between">
              <div className="space-y-1.5">
                <p
                  className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide"
                  style={font}
                >
                  {stat.label}
                </p>
                <p className="text-3xl font-bold tracking-tight" style={font}>
                  {stat.value}
                </p>
                <div className="flex items-center gap-1">
                  {stat.up ? (
                    <ArrowUpRight className="w-3 h-3 text-accent" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3 text-destructive" />
                  )}
                  <span
                    className={cn(
                      "text-[10px] font-medium",
                      stat.up ? "text-accent" : "text-destructive"
                    )}
                    style={font}
                  >
                    {stat.trend}
                  </span>
                </div>
              </div>
              <div
                className={cn(
                  "p-3 rounded-xl border",
                  stat.up
                    ? "bg-primary/10 border-primary/20"
                    : "bg-destructive/10 border-destructive/20"
                )}
              >
                <stat.icon
                  className={cn(
                    "w-6 h-6",
                    stat.up ? "text-primary" : "text-destructive"
                  )}
                />
              </div>
            </CyberCard>
          </motion.div>
        ))}
      </div>

      {/* ── Main Grid ─────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left column — charts + telemetry */}
        <div className="lg:col-span-2 space-y-6">

          {/* Risk Score Chart */}
          <CyberCard
            title="Risk Score Timeline"
            subtitle="Aggregate risk trends across all monitored endpoints"
          >
            <div className="h-[260px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={RISK_CHART_DATA}>
                  <defs>
                    <linearGradient id="colorSafe" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f5d4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00f5d4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorSuspicious" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorMalware" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff3d5a" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ff3d5a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis
                    dataKey="time"
                    stroke="#8b949e"
                    fontSize={10}
                    style={font}
                    tick={{ fontFamily: "'Lexend', sans-serif" }}
                  />
                  <YAxis
                    stroke="#8b949e"
                    fontSize={10}
                    tick={{ fontFamily: "'Lexend', sans-serif" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111927",
                      borderColor: "#1f2937",
                      fontSize: "11px",
                      fontFamily: "'Lexend', sans-serif",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="safe"
                    stroke="#00f5d4"
                    fill="url(#colorSafe)"
                    strokeWidth={2}
                    name="Safe"
                  />
                  <Area
                    type="monotone"
                    dataKey="suspicious"
                    stroke="#fbbf24"
                    fill="url(#colorSuspicious)"
                    strokeWidth={2}
                    name="Suspicious"
                  />
                  <Area
                    type="monotone"
                    dataKey="malware"
                    stroke="#ff3d5a"
                    fill="url(#colorMalware)"
                    strokeWidth={2}
                    name="Malware"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CyberCard>

          {/* Live Telemetry */}
          <TelemetryLog />
        </div>

        {/* Right column — sidebar panels */}
        <div className="space-y-6">

          {/* Severity Distribution */}
          <CyberCard
            title="Threat Severity"
            subtitle="Current alert distribution by severity"
          >
            <div className="h-[180px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SEVERITY_CHART_DATA} layout="vertical">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#1f2937"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    hide
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    stroke="#8b949e"
                    fontSize={10}
                    width={75}
                    tick={{ fontFamily: "'Lexend', sans-serif" }}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                    contentStyle={{
                      backgroundColor: "#111927",
                      borderColor: "#1f2937",
                      fontFamily: "'Lexend', sans-serif",
                      fontSize: "11px",
                    }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {SEVERITY_CHART_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CyberCard>

          {/* Recent Alerts quick view */}
          <CyberCard title="Recent Alerts" subtitle="Latest unresolved detections">
            <div className="space-y-3 mt-1">
              {recentAlerts.length === 0 ? (
                <div className="flex items-center gap-2 text-accent py-2">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-xs font-medium" style={font}>
                    All alerts resolved
                  </span>
                </div>
              ) : (
                recentAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={cn(
                      "p-3 rounded-lg border text-xs space-y-1",
                      alert.severity === "Critical Malware"
                        ? "border-destructive/20 bg-destructive/5"
                        : alert.severity === "Suspicious Activity"
                        ? "border-yellow-400/20 bg-yellow-400/5"
                        : "border-border/50 bg-muted/20"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "font-semibold uppercase text-[10px]",
                          alert.severity === "Critical Malware"
                            ? "text-destructive"
                            : alert.severity === "Suspicious Activity"
                            ? "text-yellow-400"
                            : "text-primary"
                        )}
                        style={font}
                      >
                        {alert.severity}
                      </span>
                      <span className="text-muted-foreground text-[10px] flex items-center gap-1" style={font}>
                        <Clock className="w-3 h-3" />
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-foreground font-medium" style={font}>
                      {alert.threat_type}
                    </p>
                    <p className="text-muted-foreground text-[10px]" style={font}>
                      {alert.device_id}
                    </p>
                  </div>
                ))
              )}
              <Link
                href="/dashboard/alerts"
                className="block text-center text-[11px] text-primary hover:text-primary/80 font-semibold uppercase pt-1 transition-colors"
                style={font}
              >
                View All Alerts →
              </Link>
            </div>
          </CyberCard>

          {/* System Status */}
          <CyberCard title="System Status" variant="accent">
            <div className="space-y-3 mt-1">
              {SYSTEM_STATUS.map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between items-center border-b border-border/30 pb-2 last:border-0 last:pb-0"
                >
                  <span
                    className="text-[11px] font-medium text-muted-foreground uppercase"
                    style={font}
                  >
                    {item.label}
                  </span>
                  <span
                    className={cn("text-[11px] font-semibold", item.color)}
                    style={font}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </CyberCard>

          {/* Endpoint Quick Summary */}
          <CyberCard title="Endpoint Summary" subtitle="Device risk overview">
            <div className="space-y-2 mt-1">
              {MOCK_DEVICES.slice(0, 4).map((device) => (
                <div
                  key={device.id}
                  className="flex items-center justify-between py-1.5 border-b border-border/20 last:border-0"
                >
                  <div>
                    <p className="text-[11px] font-semibold text-foreground" style={font}>
                      {device.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground" style={font}>
                      {device.ip_address}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        device.status === "Online" ? "bg-accent" : "bg-muted-foreground"
                      )}
                    />
                    <span
                      className={cn(
                        "text-[11px] font-bold",
                        device.risk_score > 70
                          ? "text-destructive"
                          : device.risk_score > 40
                          ? "text-yellow-400"
                          : "text-primary"
                      )}
                      style={font}
                    >
                      {device.risk_score}
                    </span>
                  </div>
                </div>
              ))}
              <Link
                href="/dashboard/monitoring"
                className="block text-center text-[11px] text-primary hover:text-primary/80 font-semibold uppercase pt-1 transition-colors"
                style={font}
              >
                View All Devices →
              </Link>
            </div>
          </CyberCard>
        </div>
      </div>
    </div>
  );
}
