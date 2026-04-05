# **App Name**: SentinelAI

## Core Features:

- Simulated Telemetry Ingestion: Simulate and ingest device telemetry events (e.g., process activity, network usage, CPU) in real-time, displaying raw log data for debugging and monitoring.
- AI Anomaly Detection Tool: Analyze incoming telemetry data to assign risk scores, detect abnormal patterns, classify threat severity (Low Risk, Suspicious Activity, Critical Malware), and trigger alerts based on defined thresholds.
- Real-time Threat Dashboard: Provide a visually striking and interactive dashboard displaying key metrics like total protected devices, active threats, security health scores, and a live feed of telemetry and alert data.
- Threat Alert Management: Automatically generate and display critical alerts when threats or anomalies are detected, providing immediate context on device, threat type, and severity.
- Incident Response Actions: Enable administrators to perform basic incident response actions directly from the dashboard, such as 'Isolate device' or 'Mark incident resolved', with incident details recorded.
- User Authentication & Roles: Secure user access with Firebase Authentication, implementing Admin, Security Analyst, and Viewer roles with differentiated permissions.
- Firestore Data Persistence: Store all core application data including device telemetry, alerts, incidents, and user profiles in Firebase Firestore for reliable and scalable data management.

## Style Guidelines:

- Background: Deep obsidian black (#0B0F14) to create an immersive, dark mode, cybersecurity console aesthetic.
- Primary: Electric cyan (#00F5D4) for primary actions, critical data highlights, and a futuristic, technical feel.
- Accent: Neon lime (#9EF01A) to provide additional visual emphasis on specific data points or interactive elements, suggesting system status or a 'ready' state.
- Danger: Signal red (#FF3D5A) to distinctly highlight critical alerts, active threats, and sensitive actions requiring immediate attention.
- Muted Panels: Subtle dark blue-grey (#111927) for data panels and containers, offering depth without distraction, allowing primary and accent colors to pop.
- Text: Light bluish-grey (#E6EDF3) for clear readability against the dark background, providing a clean and technical textual element.
- Headline Font: 'Clash Display' (sans-serif) for large, expressive titles, capturing a bold and impactful professional cybersecurity platform feel. Note: currently only Google Fonts are supported.
- Body/UI Text Font: 'Sora' (sans-serif) for compact, technical UI text and general content, ensuring modern clarity and precision. Note: currently only Google Fonts are supported.
- Monospace Font: 'JetBrains Mono' (monospace sans-serif) dedicated for displaying logs, telemetry data, and code snippets, adhering to a hacker terminal aesthetic. Note: currently only Google Fonts are supported.
- Utilize sleek, modern, and possibly glyph-based icons to maintain clarity and enhance the technical, futuristic cybersecurity aesthetic.
- Implement an asymmetrical layout inspired by SOC security consoles and command centers, with potential divisions for a left vertical device map, a central threat timeline, and a right alert console.
- The background will feature layered visual depth, incorporating subtle noise textures, animated particle fields, and a faint network graph pattern, moving away from plain solid backgrounds.
- High-impact page load animations, such as staggered reveals for dashboard widgets, will provide a cinematic entry to the interface.
- Meaningful animations will include glowing hover states for interactive elements, animated threat alerts for immediate notification, and pulsing anomaly indicators to draw attention.