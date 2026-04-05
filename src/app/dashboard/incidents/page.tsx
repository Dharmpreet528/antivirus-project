"use client";

import { useState } from "react";
import { Incident } from "@/app/lib/types";
import { MOCK_INCIDENTS } from "@/app/lib/mock-data";
import { CyberCard } from "@/components/cyber/CyberCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ShieldAlert,
  FileText,
  CheckCircle,
  Sparkles,
  Monitor,
  Clock,
  Filter,
  AlertTriangle,
  Shield,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const font = { fontFamily: "'Lexend', sans-serif" };

// Static AI summaries per threat type (no API needed)
const AI_SUMMARIES: Record<string, string> = {
  "Ransomware Attempt":
    "Analysis confirms a ransomware execution attempt originating from an unknown process on the affected endpoint. The encryptor targeted the user document directory using a known file-rename pattern. The device was successfully isolated by Policy P1 before full encryption occurred. Forensic imaging is recommended prior to reimage. No confirmed data exfiltration detected at this time, however network logs should be reviewed for any C2 communication in the 24 hours preceding the event.",
  "Privilege Escalation":
    "A privilege escalation attempt was detected via exploitation of a local system vulnerability. The attack vector involved a compromised admin account used to execute elevated commands. The account has been suspended and password reset initiated. A full audit of admin-level activity over the past 7 days is recommended. Review all endpoints that shared credentials with the compromised account and apply patches for the identified CVE immediately.",
  "Data Exfiltration":
    "Unusual outbound data transfer was detected targeting an unrecognised external IP address. The volume and frequency of packets is consistent with automated data staging behaviour. Network access was blocked before significant data could be transferred. A full review of files accessed by the originating process is recommended. Consider implementing data loss prevention (DLP) policies to prevent recurrence.",
  "Brute Force Attack":
    "A sustained brute force login attack was detected from an external IP address. Over 200 failed login attempts were recorded within a 10-minute window. The source IP has been added to the network blocklist and no successful authentication was confirmed. User accounts targeted during the attack should have passwords rotated as a precaution. Review firewall rules and consider implementing account lockout thresholds if not already in place.",
};

const getAISummary = (threatType: string): string =>
  AI_SUMMARIES[threatType] ??
  "Analysis complete. The detected incident exhibits anomalous behaviour patterns inconsistent with normal endpoint operations. The affected system has been flagged for review. Recommended actions include isolating the endpoint, reviewing associated telemetry logs, and escalating to the security team for further forensic analysis.";

const getStatusStyle = (status: string) => {
  if (status === "Open")
    return "bg-destructive/10 border-destructive/20 text-destructive";
  if (status === "Under Investigation")
    return "bg-yellow-400/10 border-yellow-400/20 text-yellow-400";
  if (status === "Resolved")
    return "bg-accent/10 border-accent/20 text-accent";
  return "bg-muted border-border text-muted-foreground";
};

const getSeverityColor = (severity: string) =>
  severity === "Critical Malware" ? "text-destructive" : "text-yellow-400";

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<Incident[]>(MOCK_INCIDENTS);
  const [filter, setFilter] = useState<"All" | "Open" | "Under Investigation" | "Resolved">("All");
  const [summaries, setSummaries] = useState<Set<string>>(new Set());
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [expandedReport, setExpandedReport] = useState<string | null>(null);

  // Mark incident as resolved
  const handleResolve = (incidentId: string) => {
    setIncidents((prev) =>
      prev.map((inc) =>
        inc.incident_id === incidentId
          ? { ...inc, status: "Resolved" }
          : inc
      )
    );
  };

  // Simulate AI summary generation
  const handleGenerateSummary = (incidentId: string) => {
    if (summaries.has(incidentId)) return;
    setGeneratingId(incidentId);
    setTimeout(() => {
      setSummaries((prev) => new Set([...prev, incidentId]));
      setGeneratingId(null);
    }, 1800); // simulates loading
  };

  // Toggle full report
  const handleToggleReport = (incidentId: string) => {
    setExpandedReport((prev) => (prev === incidentId ? null : incidentId));
  };

  const filteredIncidents = incidents.filter((inc) => {
    if (filter === "All") return true;
    return inc.status === filter;
  });

  const openCount = incidents.filter((i) => i.status === "Open").length;
  const investigatingCount = incidents.filter(
    (i) => i.status === "Under Investigation"
  ).length;
  const resolvedCount = incidents.filter((i) => i.status === "Resolved").length;

  return (
    <div className="space-y-6 py-6" style={font}>

      {/* ── Header ──────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2
            className="text-2xl font-bold text-primary uppercase leading-none"
            style={font}
          >
            Incident History
          </h2>
          <p className="text-xs text-muted-foreground mt-1 font-medium" style={font}>
            OPEN:{" "}
            <span className="text-destructive font-semibold">{openCount}</span>
            {" | "}INVESTIGATING:{" "}
            <span className="text-yellow-400 font-semibold">{investigatingCount}</span>
            {" | "}RESOLVED:{" "}
            <span className="text-accent font-semibold">{resolvedCount}</span>
          </p>
        </div>
      </div>

      {/* ── Summary Bar ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Incidents", value: incidents.length, color: "text-foreground" },
          { label: "Open", value: openCount, color: "text-destructive" },
          { label: "Investigating", value: investigatingCount, color: "text-yellow-400" },
          { label: "Resolved", value: resolvedCount, color: "text-accent" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-border/50 bg-card/50 px-4 py-3"
          >
            <p
              className="text-[10px] font-semibold text-muted-foreground uppercase"
              style={font}
            >
              {item.label}
            </p>
            <p className={cn("text-2xl font-bold mt-0.5", item.color)} style={font}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Filter Tabs ─────────────────────────────────────── */}
      <div className="flex items-center gap-1 flex-wrap">
        <Filter className="w-4 h-4 text-muted-foreground mr-1" />
        {(["All", "Open", "Under Investigation", "Resolved"] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            size="sm"
            className={cn(
              "text-xs font-semibold uppercase h-8 px-3",
              filter === f
                ? "bg-primary text-background"
                : "border-border text-muted-foreground hover:text-primary"
            )}
            style={font}
            onClick={() => setFilter(f)}
          >
            {f}
          </Button>
        ))}
      </div>

      {/* ── Incident Cards ──────────────────────────────────── */}
      {filteredIncidents.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Shield className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-semibold" style={font}>
            No incidents in this category.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <AnimatePresence>
            {filteredIncidents.map((incident, i) => {
              const hasSummary = summaries.has(incident.incident_id);
              const isGenerating = generatingId === incident.incident_id;
              const isResolved = incident.status === "Resolved";
              const reportOpen = expandedReport === incident.incident_id;

              return (
                <motion.div
                  key={incident.incident_id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <CyberCard
                    variant={
                      isResolved
                        ? "default"
                        : incident.severity === "Critical Malware"
                        ? "danger"
                        : "accent"
                    }
                    className={cn(isResolved && "opacity-70")}
                  >
                    <div className="flex flex-col lg:flex-row justify-between gap-6">

                      {/* ── Left: Main Content ── */}
                      <div className="space-y-4 flex-1 min-w-0">

                        {/* Top row — ID + time */}
                        <div className="flex flex-wrap items-center gap-3">
                          <Badge
                            variant="outline"
                            className="font-semibold text-[10px] border-primary/30 text-primary"
                            style={font}
                          >
                            {incident.incident_id}
                          </Badge>
                          <span
                            className="text-[11px] text-muted-foreground font-medium flex items-center gap-1"
                            style={font}
                          >
                            <Clock className="w-3 h-3" />
                            {new Date(incident.detection_time).toLocaleString()}
                          </span>
                        </div>

                        {/* Threat type + severity */}
                        <div>
                          <h3
                            className="text-xl font-bold uppercase leading-tight mb-1"
                            style={font}
                          >
                            {incident.threat_type}
                          </h3>
                          <div className="flex items-center gap-2">
                            <ShieldAlert
                              className={cn(
                                "w-4 h-4",
                                getSeverityColor(incident.severity)
                              )}
                            />
                            <span
                              className={cn(
                                "text-xs font-bold uppercase",
                                getSeverityColor(incident.severity)
                              )}
                              style={font}
                            >
                              {incident.severity}
                            </span>
                          </div>
                        </div>

                        {/* Device + Response */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="p-3 bg-muted/40 rounded-lg border border-border/40">
                            <p
                              className="text-[10px] font-semibold text-muted-foreground uppercase mb-1"
                              style={font}
                            >
                              Impacted Device
                            </p>
                            <p
                              className="text-xs font-semibold text-foreground flex items-center gap-1"
                              style={font}
                            >
                              <Monitor className="w-3 h-3 text-primary" />
                              {incident.device_id}
                            </p>
                          </div>
                          <div className="p-3 bg-muted/40 rounded-lg border border-border/40">
                            <p
                              className="text-[10px] font-semibold text-muted-foreground uppercase mb-1"
                              style={font}
                            >
                              Response Action
                            </p>
                            <p
                              className="text-xs font-semibold text-foreground flex items-center gap-1"
                              style={font}
                            >
                              <AlertTriangle className="w-3 h-3 text-yellow-400" />
                              {incident.response_action}
                            </p>
                          </div>
                        </div>

                        {/* Analyst Notes */}
                        {incident.analyst_notes && (
                          <div className="bg-primary/5 p-3 rounded-lg border border-primary/20">
                            <p
                              className="text-[10px] font-bold text-primary uppercase mb-1"
                              style={font}
                            >
                              Analyst Notes
                            </p>
                            <p
                              className="text-xs text-muted-foreground leading-relaxed italic"
                              style={font}
                            >
                              {incident.analyst_notes}
                            </p>
                          </div>
                        )}

                        {/* Full Report Panel */}
                        <AnimatePresence>
                          {reportOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-4 bg-muted/30 rounded-lg border border-border/50 space-y-2">
                                <p
                                  className="text-[10px] font-bold text-muted-foreground uppercase"
                                  style={font}
                                >
                                  Full Incident Report
                                </p>
                                <div className="space-y-1 text-xs text-muted-foreground" style={font}>
                                  <p><span className="text-foreground font-semibold">ID:</span> {incident.incident_id}</p>
                                  <p><span className="text-foreground font-semibold">Device:</span> {incident.device_id}</p>
                                  <p><span className="text-foreground font-semibold">Threat:</span> {incident.threat_type}</p>
                                  <p><span className="text-foreground font-semibold">Severity:</span> {incident.severity}</p>
                                  <p><span className="text-foreground font-semibold">Detected:</span> {new Date(incident.detection_time).toLocaleString()}</p>
                                  <p><span className="text-foreground font-semibold">Response:</span> {incident.response_action}</p>
                                  <p><span className="text-foreground font-semibold">Status:</span> {incident.status}</p>
                                  <p><span className="text-foreground font-semibold">Notes:</span> {incident.analyst_notes}</p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* AI Summary */}
                        <AnimatePresence>
                          {hasSummary && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="bg-accent/5 p-4 rounded-lg border border-accent/20 space-y-2">
                                <div className="flex items-center gap-2 text-accent">
                                  <Sparkles className="w-4 h-4" />
                                  <span
                                    className="text-[11px] font-bold uppercase tracking-widest"
                                    style={font}
                                  >
                                    Vanguard AI Executive Summary
                                  </span>
                                </div>
                                <p
                                  className="text-xs text-foreground leading-relaxed"
                                  style={font}
                                >
                                  {getAISummary(incident.threat_type)}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* ── Right: Status + Actions ── */}
                      <div className="lg:w-44 flex flex-row lg:flex-col gap-2 flex-wrap lg:flex-nowrap shrink-0">

                        {/* Status Badge */}
                        <div
                          className={cn(
                            "px-4 py-3 rounded-lg border text-center mb-1 w-full",
                            getStatusStyle(incident.status)
                          )}
                        >
                          <p
                            className="text-[9px] font-semibold uppercase mb-0.5"
                            style={font}
                          >
                            Status
                          </p>
                          <p
                            className="text-xs font-bold uppercase leading-tight"
                            style={font}
                          >
                            {incident.status}
                          </p>
                        </div>

                        {/* Full Report Button */}
                        <Button
                          variant="outline"
                          size="sm"
                          className="font-semibold text-xs uppercase h-9 w-full"
                          style={font}
                          onClick={() => handleToggleReport(incident.incident_id)}
                        >
                          <FileText className="w-3 h-3 mr-1.5" />
                          {reportOpen ? "Hide Report" : "Full Report"}
                        </Button>

                        {/* AI Summary Button */}
                        {!hasSummary ? (
                          <Button
                            variant="outline"
                            size="sm"
                            className="font-semibold text-xs uppercase h-9 w-full border-accent/50 text-accent hover:bg-accent hover:text-background"
                            style={font}
                            onClick={() =>
                              handleGenerateSummary(incident.incident_id)
                            }
                            disabled={isGenerating}
                          >
                            <Sparkles className="w-3 h-3 mr-1.5" />
                            {isGenerating ? "Generating..." : "AI Summary"}
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            className="font-semibold text-xs uppercase h-9 w-full border-accent/30 text-accent/60"
                            style={font}
                            disabled
                          >
                            <Sparkles className="w-3 h-3 mr-1.5" />
                            Summary Ready
                          </Button>
                        )}

                        {/* Mark Resolved */}
                        {!isResolved && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="font-semibold text-xs uppercase h-9 w-full border-primary/50 text-primary hover:bg-primary hover:text-background"
                            style={font}
                            onClick={() => handleResolve(incident.incident_id)}
                          >
                            <CheckCircle className="w-3 h-3 mr-1.5" />
                            Mark Resolved
                          </Button>
                        )}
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
