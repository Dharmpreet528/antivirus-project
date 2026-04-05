"use client";

import { useState } from "react";
import { Alert } from "@/app/lib/types";
import { MOCK_ALERTS } from "@/app/lib/mock-data";
import { CyberCard } from "@/components/cyber/CyberCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ShieldAlert,
  CheckCircle,
  Clock,
  Trash2,
  Monitor,
  Info,
  AlertTriangle,
  Shield,
  Filter,
  XCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const font = { fontFamily: "'Lexend', sans-serif" };

// Static AI analysis responses per severity (simulates AI without API)
const AI_RESPONSES: Record<string, { explanation: string; steps: string[] }> = {
  "Critical Malware": {
    explanation:
      "This alert indicates a high-confidence detection of malicious activity. The anomaly pattern matches known threat signatures associated with command-and-control communication or active exploitation. Immediate containment is strongly recommended to prevent lateral movement across the network.",
    steps: [
      "Immediately isolate the affected device from the network.",
      "Terminate all suspicious processes identified in the telemetry logs.",
      "Capture a forensic image of the device before remediation.",
      "Rotate all credentials associated with the compromised endpoint.",
      "Review network logs for signs of lateral movement to other nodes.",
    ],
  },
  "Suspicious Activity": {
    explanation:
      "Anomalous behaviour has been detected on this endpoint that deviates significantly from the established baseline. While not yet confirmed as malicious, the pattern warrants immediate investigation. This could indicate an early-stage intrusion, compromised credentials, or insider threat activity.",
    steps: [
      "Review the full telemetry log for this device over the past 24 hours.",
      "Verify the legitimacy of the process or user initiating the activity.",
      "Check for any recent changes to user accounts or permissions.",
      "Apply stricter monitoring policy to the affected endpoint.",
      "Escalate to incident management if activity continues.",
    ],
  },
  "Low Risk": {
    explanation:
      "A low-risk anomaly has been flagged on this device. The detected behaviour is slightly outside normal parameters but does not currently match any known threat signatures. This may be caused by a legitimate software update, new application installation, or scheduled task.",
    steps: [
      "Log the event for future baseline comparison.",
      "Verify with the device owner whether any recent changes were made.",
      "Monitor the device for recurrence over the next 48 hours.",
      "Update the anomaly threshold in the policy if behaviour is expected.",
    ],
  },
};

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_ALERTS);
  const [filter, setFilter] = useState<"All" | "Active" | "Resolved">("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [quarantinedIds, setQuarantinedIds] = useState<Set<string>>(new Set());

  // Resolve an alert
  const handleResolve = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, resolved: true } : a))
    );
    if (expandedId === alertId) setExpandedId(null);
  };

  // Quarantine toggle
  const handleQuarantine = (alertId: string) => {
    setQuarantinedIds((prev) => {
      const next = new Set(prev);
      next.has(alertId) ? next.delete(alertId) : next.add(alertId);
      return next;
    });
  };

  // Delete a single alert
  const handleDelete = (alertId: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
    if (expandedId === alertId) setExpandedId(null);
  };

  // Clear all resolved
  const handleClearResolved = () => {
    setAlerts((prev) => prev.filter((a) => !a.resolved));
  };

  // Toggle AI analysis panel
  const handleToggleAI = (alertId: string) => {
    setExpandedId((prev) => (prev === alertId ? null : alertId));
  };

  const filteredAlerts = alerts.filter((a) => {
    if (filter === "Active") return !a.resolved;
    if (filter === "Resolved") return a.resolved;
    return true;
  });

  const activeCount = alerts.filter((a) => !a.resolved).length;
  const resolvedCount = alerts.filter((a) => a.resolved).length;

  const getSeverityColor = (severity: string) => {
    if (severity === "Critical Malware") return "text-destructive";
    if (severity === "Suspicious Activity") return "text-yellow-400";
    return "text-primary";
  };

  const getSeverityBg = (severity: string) => {
    if (severity === "Critical Malware") return "bg-destructive/10 border-destructive/20";
    if (severity === "Suspicious Activity") return "bg-yellow-400/10 border-yellow-400/20";
    return "bg-primary/10 border-primary/20";
  };

  const getCardVariant = (alert: Alert) => {
    if (alert.resolved) return "default" as const;
    if (alert.severity === "Critical Malware") return "danger" as const;
    if (alert.severity === "Suspicious Activity") return "accent" as const;
    return "default" as const;
  };

  const getAIResponse = (severity: string) =>
    AI_RESPONSES[severity] ?? AI_RESPONSES["Low Risk"];

  return (
    <div className="space-y-6 py-6" style={font}>

      {/* ── Header ──────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2
            className="text-2xl font-bold text-primary uppercase leading-none"
            style={font}
          >
            Security Alerts
          </h2>
          <p className="text-xs text-muted-foreground mt-1 font-medium" style={font}>
            ACTIVE:{" "}
            <span className="text-destructive font-semibold">{activeCount}</span>
            {" | "}RESOLVED:{" "}
            <span className="text-accent font-semibold">{resolvedCount}</span>
            {" | "}TOTAL:{" "}
            <span className="text-foreground font-semibold">{alerts.length}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="text-xs font-semibold uppercase h-9 border-destructive/50 text-destructive hover:bg-destructive hover:text-white"
            style={font}
            onClick={handleClearResolved}
            disabled={resolvedCount === 0}
          >
            <Trash2 className="w-3.5 h-3.5 mr-2" />
            Clear Resolved
          </Button>
        </div>
      </div>

      {/* ── Filter Tabs ─────────────────────────────────────── */}
      <div className="flex items-center gap-1">
        <Filter className="w-4 h-4 text-muted-foreground mr-1" />
        {(["All", "Active", "Resolved"] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            size="sm"
            className={cn(
              "text-xs font-semibold uppercase h-8 px-4",
              filter === f
                ? "bg-primary text-background"
                : "border-border text-muted-foreground hover:text-primary"
            )}
            style={font}
            onClick={() => setFilter(f)}
          >
            {f}
            {f === "Active" && activeCount > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-destructive text-white text-[9px] font-bold">
                {activeCount}
              </span>
            )}
          </Button>
        ))}
      </div>

      {/* ── Alert List ──────────────────────────────────────── */}
      {filteredAlerts.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <CheckCircle className="w-10 h-10 mx-auto mb-3 text-accent opacity-50" />
          <p className="text-sm font-semibold text-accent" style={font}>
            All clear — no alerts in this category.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {filteredAlerts.map((alert, i) => {
              const isQuarantined = quarantinedIds.has(alert.id);
              const aiData = getAIResponse(alert.severity);

              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <CyberCard
                    variant={getCardVariant(alert)}
                    className={cn(
                      "overflow-hidden transition-all",
                      alert.resolved && "opacity-60"
                    )}
                  >
                    <div className="flex flex-col md:flex-row gap-4">

                      {/* Severity Column */}
                      <div
                        className={cn(
                          "flex flex-row md:flex-col justify-center items-center gap-3 md:gap-2 md:w-28 px-4 py-3 md:py-4 rounded-lg border shrink-0",
                          getSeverityBg(alert.severity)
                        )}
                      >
                        <ShieldAlert
                          className={cn("w-8 h-8", getSeverityColor(alert.severity))}
                        />
                        <span
                          className={cn(
                            "text-[10px] font-bold uppercase text-center leading-tight",
                            getSeverityColor(alert.severity)
                          )}
                          style={font}
                        >
                          {alert.severity}
                        </span>
                      </div>

                      {/* Main Content */}
                      <div className="flex-1 space-y-3 min-w-0">

                        {/* Title row */}
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                          <div className="space-y-1">
                            <h3
                              className="font-bold text-base uppercase leading-tight"
                              style={font}
                            >
                              {alert.threat_type}
                            </h3>
                            <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground font-medium">
                              <span className="flex items-center gap-1" style={font}>
                                <Monitor className="w-3 h-3" />
                                {alert.device_id}
                              </span>
                              <span className="flex items-center gap-1" style={font}>
                                <Clock className="w-3 h-3" />
                                {new Date(alert.timestamp).toLocaleString()}
                              </span>
                              {isQuarantined && (
                                <Badge
                                  variant="outline"
                                  className="border-yellow-400/50 text-yellow-400 text-[10px] font-semibold"
                                  style={font}
                                >
                                  <Shield className="w-2.5 h-2.5 mr-1" />
                                  Quarantined
                                </Badge>
                              )}
                              {alert.resolved && (
                                <Badge
                                  variant="outline"
                                  className="border-accent/50 text-accent text-[10px] font-semibold"
                                  style={font}
                                >
                                  <CheckCircle className="w-2.5 h-2.5 mr-1" />
                                  Resolved
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Delete button */}
                          <button
                            onClick={() => handleDelete(alert.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors shrink-0 self-start"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Description */}
                        <p
                          className="text-sm text-muted-foreground leading-relaxed"
                          style={font}
                        >
                          {alert.description}
                        </p>

                        {/* Action Buttons */}
                        {!alert.resolved && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            <Button
                              variant="secondary"
                              size="sm"
                              className="text-xs font-semibold uppercase h-8"
                              style={font}
                              onClick={() => handleToggleAI(alert.id)}
                            >
                              <Info className="w-3 h-3 mr-1.5" />
                              {expandedId === alert.id ? "Hide Analysis" : "AI Analysis"}
                            </Button>

                            <Button
                              variant="outline"
                              size="sm"
                              className={cn(
                                "text-xs font-semibold uppercase h-8",
                                isQuarantined
                                  ? "border-yellow-400/50 text-yellow-400 hover:bg-yellow-400 hover:text-background"
                                  : "border-border text-muted-foreground hover:border-yellow-400 hover:text-yellow-400"
                              )}
                              style={font}
                              onClick={() => handleQuarantine(alert.id)}
                            >
                              <AlertTriangle className="w-3 h-3 mr-1.5" />
                              {isQuarantined ? "Unquarantine" : "Quarantine"}
                            </Button>

                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs font-semibold uppercase h-8 border-accent/50 text-accent hover:bg-accent hover:text-background"
                              style={font}
                              onClick={() => handleResolve(alert.id)}
                            >
                              <CheckCircle className="w-3 h-3 mr-1.5" />
                              Resolve
                            </Button>
                          </div>
                        )}

                        {/* AI Analysis Panel */}
                        <AnimatePresence>
                          {expandedId === alert.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 p-4 bg-primary/5 border border-primary/20 rounded-lg space-y-3">
                                <div className="flex items-center gap-2 text-primary">
                                  <Info className="w-4 h-4" />
                                  <span
                                    className="text-[11px] font-bold uppercase tracking-widest"
                                    style={font}
                                  >
                                    Vanguard AI Core Analysis
                                  </span>
                                </div>
                                <p
                                  className="text-xs text-foreground leading-relaxed"
                                  style={font}
                                >
                                  {aiData.explanation}
                                </p>
                                <div className="space-y-2">
                                  <span
                                    className="text-[10px] font-bold text-accent uppercase"
                                    style={font}
                                  >
                                    Recommended Actions:
                                  </span>
                                  <ul className="space-y-1.5">
                                    {aiData.steps.map((step, idx) => (
                                      <li
                                        key={idx}
                                        className="flex items-start gap-2 text-[11px] text-muted-foreground"
                                        style={font}
                                      >
                                        <span className="text-primary font-bold shrink-0 mt-0.5">
                                          {idx + 1}.
                                        </span>
                                        {step}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </CyberCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
