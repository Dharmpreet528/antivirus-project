"use client";

import { useState } from "react";
import { SecurityPolicy } from "@/app/lib/types";
import { MOCK_POLICIES } from "@/app/lib/mock-data";
import { CyberCard } from "@/components/cyber/CyberCard";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import {
  ShieldCheck,
  Zap,
  Save,
  Plus,
  Trash2,
  CheckCircle,
  X,
  Shield,
  AlertTriangle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const font = { fontFamily: "'Lexend', sans-serif" };

const getModeStyle = (mode: string) => {
  if (mode === "Strict") return "bg-destructive/10 border-destructive/20 text-destructive";
  if (mode === "Balanced") return "bg-yellow-400/10 border-yellow-400/20 text-yellow-400";
  return "bg-primary/10 border-primary/20 text-primary";
};

const getAlertStyle = (level: string) => {
  if (level === "High") return "bg-destructive/10 text-destructive border-destructive/20";
  if (level === "Medium") return "bg-yellow-400/10 text-yellow-400 border-yellow-400/20";
  return "bg-primary/10 text-primary border-primary/20";
};

const getModeIcon = (mode: string) => {
  if (mode === "Strict") return "text-destructive";
  if (mode === "Balanced") return "text-yellow-400";
  return "text-primary";
};

export default function PoliciesPage() {
  const [policies, setPolicies] = useState<SecurityPolicy[]>(MOCK_POLICIES);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [showNewForm, setShowNewForm] = useState(false);
  const [deletedId, setDeletedId] = useState<string | null>(null);

  // New policy form state
  const [newPolicy, setNewPolicy] = useState({
    name: "",
    mode: "Balanced" as SecurityPolicy["mode"],
    anomaly_threshold: 60,
    auto_quarantine: false,
    alert_level: "Medium" as SecurityPolicy["alert_level"],
  });

  // Update a field in a policy
  const updatePolicy = (
    policyId: string,
    field: keyof SecurityPolicy,
    value: unknown
  ) => {
    setPolicies((prev) =>
      prev.map((p) => (p.id === policyId ? { ...p, [field]: value } : p))
    );
    // Clear saved state when edited
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.delete(policyId);
      return next;
    });
  };

  // Save a policy (simulate save with visual feedback)
  const handleSave = (policyId: string) => {
    setSavedIds((prev) => new Set([...prev, policyId]));
    setTimeout(() => {
      setSavedIds((prev) => {
        const next = new Set(prev);
        next.delete(policyId);
        return next;
      });
    }, 2500);
  };

  // Delete a policy
  const handleDelete = (policyId: string) => {
    setDeletedId(policyId);
    setTimeout(() => {
      setPolicies((prev) => prev.filter((p) => p.id !== policyId));
      setDeletedId(null);
    }, 300);
  };

  // Add new policy
  const handleAddPolicy = () => {
    if (!newPolicy.name.trim()) return;
    const created: SecurityPolicy = {
      id: `p${Date.now()}`,
      ...newPolicy,
    };
    setPolicies((prev) => [...prev, created]);
    setNewPolicy({
      name: "",
      mode: "Balanced",
      anomaly_threshold: 60,
      auto_quarantine: false,
      alert_level: "Medium",
    });
    setShowNewForm(false);
  };

  return (
    <div className="space-y-6 py-6" style={font}>

      {/* ── Header ──────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2
            className="text-2xl font-bold text-primary uppercase leading-none"
            style={font}
          >
            Security Policies
          </h2>
          <p className="text-xs text-muted-foreground mt-1 font-medium" style={font}>
            ACTIVE PROFILES:{" "}
            <span className="text-foreground font-semibold">{policies.length}</span>
            {" | "}ENFORCEMENT:{" "}
            <span className="text-accent font-semibold">HYBRID</span>
          </p>
        </div>
        <Button
          className="bg-primary text-background hover:bg-primary/90 font-semibold text-xs uppercase h-9 px-5"
          style={font}
          onClick={() => setShowNewForm(!showNewForm)}
        >
          {showNewForm ? (
            <><X className="w-3.5 h-3.5 mr-2" /> Cancel</>
          ) : (
            <><Plus className="w-3.5 h-3.5 mr-2" /> New Policy</>
          )}
        </Button>
      </div>

      {/* ── Summary Bar ─────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total Policies", value: policies.length, color: "text-foreground" },
          { label: "Auto-Quarantine On", value: policies.filter((p) => p.auto_quarantine).length, color: "text-destructive" },
          { label: "High Priority", value: policies.filter((p) => p.alert_level === "High").length, color: "text-yellow-400" },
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

      {/* ── New Policy Form ──────────────────────────────────── */}
      <AnimatePresence>
        {showNewForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <CyberCard variant="primary" className="border-primary/40">
              <h3 className="text-sm font-bold text-primary uppercase mb-4" style={font}>
                Create New Policy
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                {/* Name */}
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-[11px] font-semibold text-muted-foreground uppercase" style={font}>
                    Policy Name
                  </label>
                  <Input
                    placeholder="e.g. Finance Department Policy"
                    className="bg-card/50 border-border text-sm"
                    style={font}
                    value={newPolicy.name}
                    onChange={(e) =>
                      setNewPolicy((p) => ({ ...p, name: e.target.value }))
                    }
                  />
                </div>

                {/* Mode */}
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-muted-foreground uppercase" style={font}>
                    Protection Mode
                  </label>
                  <div className="flex gap-2">
                    {(["Strict", "Balanced", "Minimal"] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => setNewPolicy((p) => ({ ...p, mode: m }))}
                        className={cn(
                          "flex-1 py-2 rounded-lg border text-xs font-semibold uppercase transition-all",
                          newPolicy.mode === m
                            ? "bg-primary/10 border-primary text-primary"
                            : "border-border text-muted-foreground hover:border-primary/50"
                        )}
                        style={font}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Alert Level */}
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-muted-foreground uppercase" style={font}>
                    Alert Level
                  </label>
                  <div className="flex gap-2">
                    {(["High", "Medium", "Low"] as const).map((l) => (
                      <button
                        key={l}
                        onClick={() => setNewPolicy((p) => ({ ...p, alert_level: l }))}
                        className={cn(
                          "flex-1 py-2 rounded-lg border text-xs font-semibold uppercase transition-all",
                          newPolicy.alert_level === l
                            ? "bg-primary/10 border-primary text-primary"
                            : "border-border text-muted-foreground hover:border-primary/50"
                        )}
                        style={font}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Threshold */}
                <div className="space-y-3 sm:col-span-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[11px] font-semibold text-muted-foreground uppercase" style={font}>
                      Anomaly Threshold
                    </label>
                    <span className="text-sm font-bold text-primary" style={font}>
                      {newPolicy.anomaly_threshold}%
                    </span>
                  </div>
                  <Slider
                    value={[newPolicy.anomaly_threshold]}
                    onValueChange={([v]) =>
                      setNewPolicy((p) => ({ ...p, anomaly_threshold: v }))
                    }
                    max={100}
                    step={5}
                  />
                </div>

                {/* Auto-quarantine */}
                <div className="flex items-center justify-between p-3 bg-muted/30 border border-border/50 rounded-lg sm:col-span-2">
                  <div className="flex gap-3 items-center">
                    <Zap className={cn("w-5 h-5", newPolicy.auto_quarantine ? "text-accent" : "text-muted-foreground")} />
                    <div>
                      <p className="text-xs font-semibold uppercase" style={font}>Auto-Quarantine</p>
                      <p className="text-[10px] text-muted-foreground" style={font}>Instantly isolate detected threats</p>
                    </div>
                  </div>
                  <Switch
                    checked={newPolicy.auto_quarantine}
                    onCheckedChange={(v) =>
                      setNewPolicy((p) => ({ ...p, auto_quarantine: v }))
                    }
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-5">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs font-semibold uppercase h-9"
                  style={font}
                  onClick={() => setShowNewForm(false)}
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  className="bg-primary text-background hover:bg-primary/90 text-xs font-semibold uppercase h-9 px-6"
                  style={font}
                  onClick={handleAddPolicy}
                  disabled={!newPolicy.name.trim()}
                >
                  <Plus className="w-3.5 h-3.5 mr-1.5" />
                  Create Policy
                </Button>
              </div>
            </CyberCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Policy Cards ────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <AnimatePresence>
          {policies.map((policy, i) => {
            const isSaved = savedIds.has(policy.id);
            const isDeleting = deletedId === policy.id;

            return (
              <motion.div
                key={policy.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isDeleting ? 0 : 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.07 }}
              >
                <CyberCard
                  variant={policy.mode === "Strict" ? "danger" : policy.mode === "Balanced" ? "accent" : "default"}
                  className="h-full"
                >
                  {/* Card Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-3 items-center">
                      <div className={cn(
                        "w-11 h-11 rounded-lg flex items-center justify-center border",
                        policy.mode === "Strict"
                          ? "bg-destructive/10 border-destructive/20"
                          : policy.mode === "Balanced"
                          ? "bg-yellow-400/10 border-yellow-400/20"
                          : "bg-primary/10 border-primary/20"
                      )}>
                        <ShieldCheck className={cn("w-5 h-5", getModeIcon(policy.mode))} />
                      </div>
                      <div>
                        <h3 className="font-bold text-base uppercase" style={font}>
                          {policy.name}
                        </h3>
                        <span
                          className={cn(
                            "inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase border",
                            getModeStyle(policy.mode)
                          )}
                          style={font}
                        >
                          {policy.mode} Mode
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "px-2 py-1 rounded text-[10px] font-bold uppercase border",
                          getAlertStyle(policy.alert_level)
                        )}
                        style={font}
                      >
                        {policy.alert_level}
                      </span>
                      <button
                        onClick={() => handleDelete(policy.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="space-y-6">

                    {/* Threshold Slider */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-semibold text-muted-foreground uppercase" style={font}>
                          Anomaly Threshold
                        </span>
                        <span className="text-sm font-bold text-primary" style={font}>
                          {policy.anomaly_threshold}%
                        </span>
                      </div>
                      <Slider
                        value={[policy.anomaly_threshold]}
                        onValueChange={([v]) =>
                          updatePolicy(policy.id, "anomaly_threshold", v)
                        }
                        max={100}
                        step={5}
                      />
                      <p className="text-[10px] text-muted-foreground" style={font}>
                        Lower = more sensitive. Alerts trigger when risk score exceeds this value.
                      </p>
                    </div>

                    {/* Alert Level Selector */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold text-muted-foreground uppercase" style={font}>
                        Alert Priority Level
                      </span>
                      <div className="flex gap-2">
                        {(["High", "Medium", "Low"] as const).map((level) => (
                          <button
                            key={level}
                            onClick={() => updatePolicy(policy.id, "alert_level", level)}
                            className={cn(
                              "flex-1 py-1.5 rounded-lg border text-[11px] font-bold uppercase transition-all",
                              policy.alert_level === level
                                ? level === "High"
                                  ? "bg-destructive/10 border-destructive text-destructive"
                                  : level === "Medium"
                                  ? "bg-yellow-400/10 border-yellow-400 text-yellow-400"
                                  : "bg-primary/10 border-primary text-primary"
                                : "border-border text-muted-foreground hover:border-primary/40"
                            )}
                            style={font}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Auto-Quarantine Toggle */}
                    <div className="flex items-center justify-between p-3 bg-muted/30 border border-border/50 rounded-lg">
                      <div className="flex gap-3 items-center">
                        <Zap
                          className={cn(
                            "w-5 h-5",
                            policy.auto_quarantine ? "text-accent" : "text-muted-foreground"
                          )}
                        />
                        <div>
                          <p className="text-xs font-semibold uppercase" style={font}>
                            Auto-Quarantine
                          </p>
                          <p className="text-[10px] text-muted-foreground" style={font}>
                            Instantly isolate detected threats
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={policy.auto_quarantine}
                        onCheckedChange={(v) =>
                          updatePolicy(policy.id, "auto_quarantine", v)
                        }
                      />
                    </div>

                    {/* Protection Mode Selector */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold text-muted-foreground uppercase" style={font}>
                        Protection Mode
                      </span>
                      <div className="flex gap-2">
                        {(["Strict", "Balanced", "Minimal"] as const).map((m) => (
                          <button
                            key={m}
                            onClick={() => updatePolicy(policy.id, "mode", m)}
                            className={cn(
                              "flex-1 py-1.5 rounded-lg border text-[11px] font-bold uppercase transition-all",
                              policy.mode === m
                                ? m === "Strict"
                                  ? "bg-destructive/10 border-destructive text-destructive"
                                  : m === "Balanced"
                                  ? "bg-yellow-400/10 border-yellow-400 text-yellow-400"
                                  : "bg-primary/10 border-primary text-primary"
                                : "border-border text-muted-foreground hover:border-primary/40"
                            )}
                            style={font}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-between items-center pt-2">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground font-medium" style={font}>
                          ID: {policy.id}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs font-semibold uppercase h-8 flex items-center gap-1.5"
                          style={font}
                          onClick={() => handleDelete(policy.id)}
                        >
                          <Trash2 className="w-3 h-3 text-destructive" />
                          Delete
                        </Button>
                        <Button
                          variant={isSaved ? "default" : "secondary"}
                          size="sm"
                          className={cn(
                            "text-xs font-semibold uppercase h-8 flex items-center gap-1.5 min-w-[110px]",
                            isSaved && "bg-accent text-background hover:bg-accent/90"
                          )}
                          style={font}
                          onClick={() => handleSave(policy.id)}
                        >
                          {isSaved ? (
                            <>
                              <CheckCircle className="w-3 h-3" /> Saved!
                            </>
                          ) : (
                            <>
                              <Save className="w-3 h-3" /> Save Policy
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CyberCard>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Add New Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="cursor-pointer"
          onClick={() => setShowNewForm(true)}
        >
          <CyberCard className="border-dashed border-2 flex flex-col items-center justify-center min-h-[300px] opacity-50 hover:opacity-100 hover:border-primary/50 transition-all group">
            <div className="w-14 h-14 rounded-full border-2 border-dashed border-muted-foreground flex items-center justify-center mb-4 group-hover:border-primary transition-colors">
              <Plus className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <p
              className="text-xs font-semibold uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors"
              style={font}
            >
              Create Custom Policy
            </p>
            <p className="text-[10px] text-muted-foreground mt-1" style={font}>
              Click to configure
            </p>
          </CyberCard>
        </motion.div>
      </div>

      {/* Info note */}
      <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 border border-border/50">
        <AlertTriangle className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed" style={font}>
          Policy changes take effect immediately on all assigned endpoints. Lowering the anomaly threshold increases detection sensitivity and may result in more alerts. Auto-quarantine will immediately isolate any node that exceeds the threshold.
        </p>
      </div>
    </div>
  );
}
