// Project data shared by index.html and project.html
window.PROJECTS = [
  { id: "campus-map", emoji: "🗺️", color: "linear-gradient(135deg,#3b4cca,#7c9cff)",
    title: "Campus Navigator", stack: "React · Leaflet · Firebase",
    summary: "Interactive campus map that shows room locations and the fastest walking route between buildings.",
    points: ["Search 300+ rooms by code or name", "Turn-by-turn walking directions", "Works offline after first load"] },
  { id: "iot-garden", emoji: "🌿", color: "linear-gradient(135deg,#0f7b5f,#4fd1a5)",
    title: "Smart Garden Monitor", stack: "ESP32 · MQTT · Node.js",
    summary: "Soil-moisture sensors send readings every minute and water the plants automatically when the soil gets dry.",
    points: ["Live dashboard of moisture and temperature", "Automatic pump control with safety cut-off", "Alerts sent to a Telegram bot"] },
  { id: "queue-app", emoji: "🎟️", color: "linear-gradient(135deg,#9b2c6f,#f08cbf)",
    title: "Registrar Queue System", stack: "Vue · Express · PostgreSQL",
    summary: "Students take a virtual queue number from their phones and get notified when their turn is near.",
    points: ["QR code check-in at the window", "Estimated waiting time per window", "Cut average waiting in line from 40 to 12 minutes"] },
  { id: "docker-lab", emoji: "🐳", color: "linear-gradient(135deg,#0b5a8a,#4fb3ff)",
    title: "Self-Hosted Analytics", stack: "Docker Compose · Umami · Cloudflare Tunnel",
    summary: "Platform Technologies project: Umami web analytics self-hosted with Docker and published over HTTPS.",
    points: ["Three-container stack with health checks", "Data persists in a named volume", "Public access through a Cloudflare Tunnel"] }
];
