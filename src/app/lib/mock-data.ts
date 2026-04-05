import { Device, TelemetryEvent, Alert, Incident, SecurityPolicy, DashboardStats } from './types';

// ─── POLICIES ───────────────────────────────────────────────────────────────

export const MOCK_POLICIES: SecurityPolicy[] = [
  {
    id: 'p1',
    name: 'Strict Mode',
    mode: 'Strict',
    anomaly_threshold: 30,
    auto_quarantine: true,
    alert_level: 'High',
  },
  {
    id: 'p2',
    name: 'Balanced Mode',
    mode: 'Balanced',
    anomaly_threshold: 60,
    auto_quarantine: false,
    alert_level: 'Medium',
  },
  {
    id: 'p3',
    name: 'Minimal Mode',
    mode: 'Minimal',
    anomaly_threshold: 85,
    auto_quarantine: false,
    alert_level: 'Low',
  },
];

// ─── DEVICES ─────────────────────────────────────────────────────────────────

export const MOCK_DEVICES: Device[] = [
  {
    id: 'dev-001',
    name: 'CEO-LAPTOP',
    os: 'Windows 11',
    ip_address: '192.168.1.15',
    status: 'Online',
    risk_score: 12,
    last_check_in: new Date().toISOString(),
    policy_id: 'p1',
  },
  {
    id: 'dev-002',
    name: 'HR-PC-04',
    os: 'Windows 10',
    ip_address: '192.168.1.42',
    status: 'Online',
    risk_score: 45,
    last_check_in: new Date().toISOString(),
    policy_id: 'p2',
  },
  {
    id: 'dev-003',
    name: 'DEV-WORKSTATION-X',
    os: 'Ubuntu 22.04',
    ip_address: '192.168.1.101',
    status: 'Online',
    risk_score: 8,
    last_check_in: new Date().toISOString(),
    policy_id: 'p1',
  },
  {
    id: 'dev-004',
    name: 'SALES-TAB-12',
    os: 'Android 13',
    ip_address: '10.0.0.55',
    status: 'Online',
    risk_score: 78,
    last_check_in: new Date().toISOString(),
    policy_id: 'p2',
  },
  {
    id: 'dev-005',
    name: 'FILE-SERVER-01',
    os: 'Windows Server 2022',
    ip_address: '192.168.1.5',
    status: 'Online',
    risk_score: 5,
    last_check_in: new Date().toISOString(),
    policy_id: 'p1',
  },
  {
    id: 'dev-006',
    name: 'FINANCE-PC-02',
    os: 'Windows 11',
    ip_address: '192.168.1.88',
    status: 'Offline',
    risk_score: 22,
    last_check_in: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    policy_id: 'p2',
  },
  {
    id: 'dev-007',
    name: 'IT-ADMIN-WS',
    os: 'Ubuntu 22.04',
    ip_address: '192.168.1.200',
    status: 'Online',
    risk_score: 91,
    last_check_in: new Date().toISOString(),
    policy_id: 'p1',
  },
  {
    id: 'dev-008',
    name: 'BACKUP-SERVER',
    os: 'Windows Server 2019',
    ip_address: '192.168.1.10',
    status: 'Online',
    risk_score: 3,
    last_check_in: new Date().toISOString(),
    policy_id: 'p3',
  },
];

// ─── TELEMETRY GENERATOR ─────────────────────────────────────────────────────

const PROCESSES = [
  'chrome.exe',
  'slack.exe',
  'powershell.exe',
  'svchost.exe',
  'outlook.exe',
  'node.exe',
  'unknown_proc_82.exe',
  'cmd.exe',
  'explorer.exe',
  'python3',
];

const FILE_ACTIONS = [
  'Read C:\\Users\\...\\config.json',
  'Write C:\\Windows\\temp\\~tmp.dat',
  'Deleted D:\\Projects\\secret.zip',
  'Modified C:\\Windows\\System32\\drivers\\etc\\hosts',
  'Read /etc/passwd',
  'Write /tmp/exploit.sh',
  'Normal file operations',
];

const NETWORK_ACTIONS = [
  'HTTPS -> 104.244.42.1',
  'TCP OUT -> 203.0.113.5:4444',
  'DNS Query -> suspicious.domain.org',
  'LDAP Sync -> 192.168.1.5',
  'HTTPS -> 8.8.8.8',
  'TCP OUT -> 192.168.1.1:80',
];

export const generateTelemetry = (deviceId: string): TelemetryEvent => {
  const isSuspicious = Math.random() > 0.85;
  const score = isSuspicious
    ? Math.floor(Math.random() * 40) + 60
    : Math.floor(Math.random() * 20);

  return {
    id: Math.random().toString(36).substr(2, 9),
    device_id: deviceId,
    timestamp: new Date().toISOString(),
    process_name: isSuspicious
      ? 'powershell.exe'
      : PROCESSES[Math.floor(Math.random() * PROCESSES.length)],
    file_activity: isSuspicious
      ? FILE_ACTIONS[Math.floor(Math.random() * (FILE_ACTIONS.length - 1))]
      : 'Normal file operations',
    network_activity: isSuspicious
      ? NETWORK_ACTIONS[1]
      : NETWORK_ACTIONS[Math.floor(Math.random() * NETWORK_ACTIONS.length)],
    cpu_usage: isSuspicious
      ? Math.floor(Math.random() * 40) + 50
      : Math.floor(Math.random() * 15),
    anomaly_score: score,
    threat_status: score > 75 ? 'Malware' : score > 40 ? 'Suspicious' : 'Safe',
  };
};

// ─── ALERTS ──────────────────────────────────────────────────────────────────

export let MOCK_ALERTS: Alert[] = [
  {
    id: 'alt-001',
    device_id: 'dev-004',
    threat_type: 'Unauthorized Network Connection',
    severity: 'Critical Malware',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    resolved: false,
    description: 'Reverse shell detected on port 4444 targeting known C2 server.',
  },
  {
    id: 'alt-002',
    device_id: 'dev-002',
    threat_type: 'Excessive File Modification',
    severity: 'Suspicious Activity',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    resolved: false,
    description: 'High frequency of file renaming detected in user document folders.',
  },
  {
    id: 'alt-003',
    device_id: 'dev-007',
    threat_type: 'Privilege Escalation Attempt',
    severity: 'Critical Malware',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    resolved: false,
    description: 'Process attempted to gain root/admin privileges using known exploit CVE-2024-1234.',
  },
  {
    id: 'alt-004',
    device_id: 'dev-001',
    threat_type: 'Suspicious Login Attempt',
    severity: 'Suspicious Activity',
    timestamp: new Date(Date.now() - 1000 * 60 * 200).toISOString(),
    resolved: true,
    description: 'Multiple failed login attempts detected from unknown IP address.',
  },
  {
    id: 'alt-005',
    device_id: 'dev-003',
    threat_type: 'Anomalous DNS Query',
    severity: 'Low Risk',
    timestamp: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
    resolved: false,
    description: 'DNS query to known malware distribution domain detected.',
  },
];

// Alert state management (for resolve functionality with mock data)
export const resolveAlert = (alertId: string): void => {
  MOCK_ALERTS = MOCK_ALERTS.map(alert =>
    alert.id === alertId ? { ...alert, resolved: true } : alert
  );
};

export const deleteAlert = (alertId: string): void => {
  MOCK_ALERTS = MOCK_ALERTS.filter(alert => alert.id !== alertId);
};

// ─── INCIDENTS ───────────────────────────────────────────────────────────────

export let MOCK_INCIDENTS: Incident[] = [
  {
    incident_id: 'inc-9921',
    device_id: 'dev-004',
    threat_type: 'Ransomware Attempt',
    severity: 'Critical Malware',
    detection_time: new Date(Date.now() - 86400000).toISOString(),
    response_action: 'Device Isolated',
    analyst_notes: 'Encrypter process killed. Forensic image pending.',
    status: 'Under Investigation',
  },
  {
    incident_id: 'inc-9922',
    device_id: 'dev-007',
    threat_type: 'Privilege Escalation',
    severity: 'Critical Malware',
    detection_time: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    response_action: 'Account Suspended',
    analyst_notes: 'Admin account compromised. Password reset initiated.',
    status: 'Open',
  },
  {
    incident_id: 'inc-9920',
    device_id: 'dev-002',
    threat_type: 'Data Exfiltration',
    severity: 'Suspicious Activity',
    detection_time: new Date(Date.now() - 86400000 * 2).toISOString(),
    response_action: 'Network Blocked',
    analyst_notes: 'Outbound traffic to unknown server blocked. Under review.',
    status: 'Resolved',
  },
  {
    incident_id: 'inc-9919',
    device_id: 'dev-001',
    threat_type: 'Brute Force Attack',
    severity: 'Suspicious Activity',
    detection_time: new Date(Date.now() - 86400000 * 3).toISOString(),
    response_action: 'IP Blocked',
    analyst_notes: 'Source IP added to blocklist. No data breach confirmed.',
    status: 'Resolved',
  },
];

// Incident state management
export const resolveIncident = (incidentId: string): void => {
  MOCK_INCIDENTS = MOCK_INCIDENTS.map(inc =>
    inc.incident_id === incidentId ? { ...inc, status: 'Resolved' } : inc
  );
};

// ─── DASHBOARD STATS ─────────────────────────────────────────────────────────

export const getDashboardStats = (): DashboardStats => {
  const onlineDevices = MOCK_DEVICES.filter(d => d.status === 'Online').length;
  const activeThreats = MOCK_ALERTS.filter(a => !a.resolved).length;
  const quarantinedNodes = MOCK_DEVICES.filter(d => d.risk_score > 80).length;
  const resolvedToday = MOCK_INCIDENTS.filter(i => i.status === 'Resolved').length;
  const avgRisk = MOCK_DEVICES.reduce((sum, d) => sum + d.risk_score, 0) / MOCK_DEVICES.length;
  const healthScore = Math.max(0, Math.round(100 - avgRisk));

  return {
    totalDevices: MOCK_DEVICES.length,
    onlineDevices,
    activeThreats,
    quarantinedNodes,
    healthScore,
    resolvedToday,
  };
};

// ─── CHART DATA ───────────────────────────────────────────────────────────────

export const RISK_CHART_DATA = [
  { time: '00:00', safe: 12, suspicious: 3, malware: 0 },
  { time: '04:00', safe: 11, suspicious: 4, malware: 1 },
  { time: '08:00', safe: 10, suspicious: 5, malware: 2 },
  { time: '12:00', safe: 9, suspicious: 6, malware: 2 },
  { time: '16:00', safe: 8, suspicious: 5, malware: 3 },
  { time: '20:00', safe: 7, suspicious: 7, malware: 2 },
  { time: 'Now', safe: 6, suspicious: 6, malware: 4 },
];

export const SEVERITY_CHART_DATA = [
  { name: 'Low Risk', value: 2, color: '#00f5d4' },
  { name: 'Suspicious', value: 3, color: '#fbbf24' },
  { name: 'Critical', value: 2, color: '#ff3d5a' },
];