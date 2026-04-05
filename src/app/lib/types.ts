export type ThreatStatus = 'Safe' | 'Suspicious' | 'Malware';
export type SeverityLevel = 'Low Risk' | 'Suspicious Activity' | 'Critical Malware';

export interface TelemetryEvent {
  id: string;
  device_id: string;
  timestamp: string;
  process_name: string;
  file_activity: string;
  network_activity: string;
  cpu_usage: number;
  anomaly_score: number;
  threat_status: ThreatStatus;
}

export interface Device {
  id: string;
  name: string;
  os: string;
  ip_address: string;
  status: 'Online' | 'Offline';
  risk_score: number;
  last_check_in: string;
  policy_id: string;
}

export interface Alert {
  id: string;
  device_id: string;
  threat_type: string;
  severity: SeverityLevel;
  timestamp: string;
  resolved: boolean;
  description: string;
}

export interface Incident {
  incident_id: string;
  device_id: string;
  threat_type: string;
  severity: SeverityLevel;
  detection_time: string;
  response_action: string;
  analyst_notes: string;
  status: 'Open' | 'Resolved' | 'Under Investigation';
}

export interface SecurityPolicy {
  id: string;
  name: string;
  mode: 'Strict' | 'Balanced' | 'Minimal';
  anomaly_threshold: number;
  auto_quarantine: boolean;
  alert_level: 'High' | 'Medium' | 'Low';
}

export interface DashboardStats {
  totalDevices: number;
  onlineDevices: number;
  activeThreats: number;
  quarantinedNodes: number;
  healthScore: number;
  resolvedToday: number;
}