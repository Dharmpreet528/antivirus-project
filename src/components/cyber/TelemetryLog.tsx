"use client";

import { useEffect, useState } from "react";
import { TelemetryEvent } from "@/app/lib/types";
import { generateTelemetry } from "@/app/lib/mock-data";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Radio } from "lucide-react";

export function TelemetryLog({ deviceId }: { deviceId?: string }) {
  const [logs, setLogs] = useState<TelemetryEvent[]>([]);
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    if (!isLive) return;

    // Generate initial logs
    const initial: TelemetryEvent[] = [];
    for (let i = 0; i < 8; i++) {
      initial.push(generateTelemetry(deviceId || "global"));
    }
    setLogs(initial);

    const interval = setInterval(() => {
      const newLog = generateTelemetry(deviceId || "global");
      setLogs((prev) => [newLog, ...prev].slice(0, 60));
    }, 2500);

    return () => clearInterval(interval);
  }, [deviceId, isLive]);

  const getThreatColor = (status: string) => {
    if (status === "Malware") return "text-destructive font-bold";
    if (status === "Suspicious") return "text-yellow-400";
    return "text-primary";
  };

  const getScoreColor = (score: number) => {
    if (score > 75) return "text-destructive";
    if (score > 40) return "text-yellow-400";
    return "text-primary";
  };

  return (
    <div
      className="rounded-lg border border-border/50 overflow-hidden flex flex-col"
      style={{
        background: "rgba(5, 8, 12, 0.95)",
        fontFamily: "'Lexend', sans-serif",
        height: "420px",
      }}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50 bg-muted/30 shrink-0">
        <div className="flex items-center gap-2">
          <Radio className="w-3.5 h-3.5 text-primary" />
          <span
            className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest"
            style={{ fontFamily: "'Lexend', sans-serif" }}
          >
            Live Telemetry Stream
          </span>
          {deviceId && (
            <span
              className="text-[10px] text-primary/60 font-medium"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              [{deviceId}]
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Live indicator */}
          <div className="flex items-center gap-1.5">
            <div
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                isLive ? "bg-destructive animate-pulse" : "bg-muted-foreground"
              )}
            />
            <span
              className={cn(
                "text-[10px] font-medium uppercase",
                isLive ? "text-destructive" : "text-muted-foreground"
              )}
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              {isLive ? "LIVE" : "PAUSED"}
            </span>
          </div>

          {/* Pause/Resume button */}
          <button
            onClick={() => setIsLive(!isLive)}
            className="text-[10px] font-medium text-muted-foreground hover:text-primary transition-colors px-2 py-0.5 rounded border border-border/50 hover:border-primary/30 uppercase"
            style={{ fontFamily: "'Lexend', sans-serif" }}
          >
            {isLive ? "Pause" : "Resume"}
          </button>

          {/* Traffic lights */}
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-destructive" />
            <div className="w-2 h-2 rounded-full bg-yellow-400" />
            <div className="w-2 h-2 rounded-full bg-accent" />
          </div>
        </div>
      </div>

      {/* Log entries */}
      <ScrollArea className="flex-1 p-3">
        <div className="space-y-1">
          {logs.length === 0 && (
            <div
              className="text-muted-foreground text-[11px] animate-pulse italic py-4 text-center"
              style={{ fontFamily: "'Lexend', sans-serif" }}
            >
              Establishing secure uplink to endpoint...
            </div>
          )}

          {logs.map((log) => (
            <div
              key={log.id}
              className={cn(
                "flex flex-wrap gap-x-2 gap-y-0.5 py-1 px-2 rounded transition-colors border-l-2 hover:bg-white/5",
                log.threat_status === "Malware"
                  ? "border-destructive/50 bg-destructive/5"
                  : log.threat_status === "Suspicious"
                  ? "border-yellow-400/40 bg-yellow-400/5"
                  : "border-transparent"
              )}
            >
              {/* Timestamp */}
              <span
                className="text-muted-foreground text-[10px] shrink-0"
                style={{ fontFamily: "'Lexend', sans-serif" }}
              >
                [{new Date(log.timestamp).toLocaleTimeString()}]
              </span>

              {/* Threat status */}
              <span
                className={cn("text-[10px] uppercase font-semibold shrink-0", getThreatColor(log.threat_status))}
                style={{ fontFamily: "'Lexend', sans-serif" }}
              >
                {log.threat_status}
              </span>

              {/* Process */}
              <span
                className="text-foreground text-[10px] shrink-0"
                style={{ fontFamily: "'Lexend', sans-serif" }}
              >
                [{log.process_name}]
              </span>

              {/* Activity */}
              <span
                className="text-muted-foreground text-[10px] truncate max-w-[200px]"
                style={{ fontFamily: "'Lexend', sans-serif" }}
              >
                {log.file_activity}
              </span>

              <span
                className="text-muted-foreground/60 text-[10px] truncate max-w-[140px] hidden sm:block"
                style={{ fontFamily: "'Lexend', sans-serif" }}
              >
                | {log.network_activity}
              </span>

              {/* Score */}
              <span
                className={cn("ml-auto text-[10px] font-semibold shrink-0", getScoreColor(log.anomaly_score))}
                style={{ fontFamily: "'Lexend', sans-serif" }}
              >
                {log.anomaly_score}
              </span>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="px-4 py-2 border-t border-border/30 flex items-center justify-between shrink-0">
        <span
          className="text-[10px] text-muted-foreground font-medium"
          style={{ fontFamily: "'Lexend', sans-serif" }}
        >
          {logs.length} events captured
        </span>
        <button
          onClick={() => setLogs([])}
          className="text-[10px] text-muted-foreground hover:text-destructive transition-colors font-medium uppercase"
          style={{ fontFamily: "'Lexend', sans-serif" }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
