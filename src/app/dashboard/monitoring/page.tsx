"use client";

import { useState, useEffect } from "react";
import { MOCK_DEVICES, MOCK_POLICIES } from "@/app/lib/mock-data";
import { Device } from "@/app/lib/types";
import { CyberCard } from "@/components/cyber/CyberCard";
import { TelemetryLog } from "@/components/cyber/TelemetryLog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Monitor,
  Shield,
  ShieldAlert,
  Cpu,
  Wifi,
  WifiOff,
  AlertTriangle,
  CheckCircle,
  X,
  Activity,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const font = { fontFamily: "'Lexend', sans-serif" };

export default function MonitoringPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Online" | "Offline">("All");
  const [devices, setDevices] = useState<Device[]>(MOCK_DEVICES);
  const [isolatedIds, setIsolatedIds] = useState<Set<string>>(new Set());
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Isolate a device — sets it offline and marks it
  const handleIsolate = (deviceId: string) => {
    setIsolatedIds((prev) => new Set([...prev, deviceId]));
    setDevices((prev) =>
      prev.map((d) =>
        d.id === deviceId ? { ...d, status: "Offline" } : d
      )
    );
  };

  // Restore a device
  const handleRestore = (deviceId: string) => {
    setIsolatedIds((prev) => {
      const next = new Set(prev);
      next.delete(deviceId);
      return next;
    });
    setDevices((prev) =>
      prev.map((d) =>
        d.id === deviceId ? { ...d, status: "Online" } : d
      )
    );
  };

  const getPolicyName = (policyId: string) => {
    return MOCK_POLICIES.find((p) => p.id === policyId)?.name ?? policyId;
  };

  const filteredDevices = devices.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.ip_address.includes(searchTerm);
    const matchStatus =
      filterStatus === "All" ? true : d.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const onlineCount = devices.filter((d) => d.status === "Online").length;
  const highRiskCount = devices.filter((d) => d.risk_score > 70).length;

  return (
    <div className="space-y-6 py-6" style={font}>

      {/* ── Header ──────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2
            className="text-2xl font-bold text-primary uppercase leading-none"
            style={font}
          >
            Endpoint Monitoring
          </h2>
          <p className="text-xs text-muted-foreground mt-1 font-medium" style={font}>
            TOTAL NODES:{" "}
            <span className="text-foreground font-semibold">{devices.length}</span>
            {" | "}ONLINE:{" "}
            <span className="text-accent font-semibold">{onlineCount}</span>
            {" | "}HIGH RISK:{" "}
            <span className="text-destructive font-semibold">{highRiskCount}</span>
          </p>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-72">
            <Input
              placeholder="Search by name or IP..."
              className="bg-card/50 border-border pl-10 text-sm"
              style={font}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex gap-1">
            {(["All", "Online", "Offline"] as const).map((f) => (
              <Button
                key={f}
                variant={filterStatus === f ? "default" : "outline"}
                size="sm"
                className={cn(
                  "text-xs font-semibold uppercase h-9 px-4",
                  filterStatus === f
                    ? "bg-primary text-background"
                    : "border-border text-muted-foreground hover:text-primary"
                )}
                style={font}
                onClick={() => setFilterStatus(f)}
              >
                {f}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Summary Bar ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Endpoints", value: devices.length, color: "text-foreground" },
          { label: "Online", value: onlineCount, color: "text-accent" },
          { label: "Isolated", value: isolatedIds.size, color: "text-destructive" },
          { label: "High Risk", value: highRiskCount, color: "text-yellow-400" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-border/50 bg-card/50 px-4 py-3"
          >
            <p className="text-[10px] font-semibold text-muted-foreground uppercase" style={font}>
              {item.label}
            </p>
            <p className={cn("text-2xl font-bold mt-0.5", item.color)} style={font}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Device Grid ─────────────────────────────────────── */}
      {filteredDevices.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <Monitor className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-medium" style={font}>No devices match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredDevices.map((device, i) => {
            const isIsolated = isolatedIds.has(device.id);
            const riskVariant =
              device.risk_score > 70
                ? "danger"
                : device.risk_score > 40
                ? "accent"
                : "default";

            return (
              <motion.div
                key={device.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <CyberCard
                  variant={isIsolated ? "danger" : riskVariant}
                  className="flex flex-col h-full"
                >
                  {/* Card Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-3 items-center">
                      <div
                        className={cn(
                          "w-11 h-11 rounded-lg flex items-center justify-center border shrink-0",
                          isIsolated
                            ? "bg-destructive/10 border-destructive/30"
                            : device.risk_score > 70
                            ? "bg-destructive/10 border-destructive/20"
                            : "bg-primary/10 border-primary/20"
                        )}
                      >
                        <Monitor
                          className={cn(
                            "w-5 h-5",
                            isIsolated
                              ? "text-destructive"
                              : device.risk_score > 70
                              ? "text-destructive"
                              : "text-primary"
                          )}
                        />
                      </div>
                      <div>
                        <h3
                          className="font-bold text-sm uppercase leading-tight"
                          style={font}
                        >
                          {device.name}
                        </h3>
                        <p
                          className="text-[10px] text-muted-foreground font-medium mt-0.5"
                          style={font}
                        >
                          {device.ip_address}
                        </p>
                      </div>
                    </div>

                    {/* Status badge */}
                    <div className="flex flex-col items-end gap-1">
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-[10px] font-semibold",
                          isIsolated
                            ? "border-destructive text-destructive"
                            : device.status === "Online"
                            ? "border-accent text-accent"
                            : "border-muted-foreground text-muted-foreground"
                        )}
                        style={font}
                      >
                        {isIsolated ? (
                          <span className="flex items-center gap-1">
                            <WifiOff className="w-2.5 h-2.5" /> ISOLATED
                          </span>
                        ) : device.status === "Online" ? (
                          <span className="flex items-center gap-1">
                            <Wifi className="w-2.5 h-2.5" /> Online
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <WifiOff className="w-2.5 h-2.5" /> Offline
                          </span>
                        )}
                      </Badge>
                    </div>
                  </div>

                  {/* Device Info */}
                  <div className="space-y-3 flex-1 mb-4">
                    {/* OS */}
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground font-medium uppercase" style={font}>
                        OS
                      </span>
                      <span className="text-foreground font-semibold" style={font}>
                        {device.os}
                      </span>
                    </div>

                    {/* Policy */}
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground font-medium uppercase" style={font}>
                        Policy
                      </span>
                      <span className="text-foreground font-semibold flex items-center gap-1" style={font}>
                        <Shield className="w-3 h-3 text-primary" />
                        {getPolicyName(device.policy_id)}
                      </span>
                    </div>

                    {/* CPU */}
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground font-medium uppercase" style={font}>
                        CPU Usage
                      </span>
                      <span className="text-foreground font-semibold flex items-center gap-1" style={font}>
                        <Cpu className="w-3 h-3 text-primary" />
                        {mounted ? `${Math.floor((i * 17 + device.risk_score / 3) % 60) + 5}%` : "--"}
                      </span>
                    </div>

                    {/* Risk Score Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-muted-foreground font-medium uppercase" style={font}>
                          Anomaly Risk Score
                        </span>
                        <span
                          className={cn(
                            "font-bold",
                            device.risk_score > 70
                              ? "text-destructive"
                              : device.risk_score > 40
                              ? "text-yellow-400"
                              : "text-primary"
                          )}
                          style={font}
                        >
                          {device.risk_score}/100
                        </span>
                      </div>
                      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${device.risk_score}%` }}
                          transition={{ duration: 0.8, delay: i * 0.05 }}
                          className={cn(
                            "h-full rounded-full",
                            device.risk_score > 70
                              ? "bg-destructive"
                              : device.risk_score > 40
                              ? "bg-yellow-400"
                              : "bg-primary"
                          )}
                        />
                      </div>
                    </div>

                    {/* High risk warning */}
                    {device.risk_score > 70 && !isIsolated && (
                      <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-destructive/10 border border-destructive/20">
                        <AlertTriangle className="w-3 h-3 text-destructive shrink-0" />
                        <span className="text-[10px] text-destructive font-semibold" style={font}>
                          High risk — consider isolation
                        </span>
                      </div>
                    )}

                    {isIsolated && (
                      <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-destructive/10 border border-destructive/20">
                        <ShieldAlert className="w-3 h-3 text-destructive shrink-0" />
                        <span className="text-[10px] text-destructive font-semibold" style={font}>
                          Node isolated from network
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs font-semibold uppercase h-9 border-border hover:border-primary hover:text-primary"
                      style={font}
                      onClick={() =>
                        setSelectedDevice(
                          selectedDevice?.id === device.id ? null : device
                        )
                      }
                    >
                      <Activity className="w-3 h-3 mr-1.5" />
                      {selectedDevice?.id === device.id ? "Hide Logs" : "View Logs"}
                    </Button>

                    {isIsolated ? (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs font-semibold uppercase h-9 border-accent text-accent hover:bg-accent hover:text-background"
                        style={font}
                        onClick={() => handleRestore(device.id)}
                      >
                        <CheckCircle className="w-3 h-3 mr-1.5" />
                        Restore
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs font-semibold uppercase h-9 border-destructive/50 text-destructive hover:bg-destructive hover:text-white"
                        style={font}
                        onClick={() => handleIsolate(device.id)}
                      >
                        <ShieldAlert className="w-3 h-3 mr-1.5" />
                        Isolate
                      </Button>
                    )}
                  </div>
                </CyberCard>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ── Telemetry Log Modal ──────────────────────────────── */}
      <AnimatePresence>
        {selectedDevice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 w-full max-w-2xl z-50 shadow-2xl"
          >
            <div className="rounded-xl border border-primary/30 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-card border-b border-border/50">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary" style={font}>
                    Telemetry — {selectedDevice.name}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedDevice(null)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <TelemetryLog deviceId={selectedDevice.id} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
