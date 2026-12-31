# NEXUS-9 // Interactive 3D Robotics & AI Website

An interactive, futuristic 3D robotics showcase built with **HTML, CSS, JavaScript, and Three.js** featuring two animated 3D robots, mouse-tracking eyes, an AI chatbot, Web Speech API voice commands, live simulated telemetry, and expressive emotes.

🌐 **Live Demo:** [https://ishant-sec.github.io/nexus-9-robotic-website/](https://ishant-sec.github.io/nexus-9-robotic-website/)

[![NEXUS-9 Interactive 3D Robot Website](assets/screenshot.png)](https://ishant-sec.github.io/nexus-9-robotic-website/)

## ✨ Features
- **3D Interactive Robots (Three.js):** Drag to rotate, scroll to zoom, and switch neon core colors.
- **Mouse-Tracking Eyes & Head:** Both the optical tracking widget and 3D robot head follow your cursor.
- **Idle Sleep & Happy Hearts:** Robot nods off (`😴`) after 10s of inactivity and shows floating `❤️` hearts on happy emotes.
- **AI Chatbot & Voice Assistant:** Type or speak commands using the Web Speech API, with spoken responses.
- **Tactile Button Haptics:** Micro-shake animation, Web Audio low-frequency buzz, and mobile `navigator.vibrate`.
- **Control Panel & Emotes:** Auto-rotate, Wave, Hover Boost, Vibrate, Dance, Happy Bounce, Power Surge, and Companion Robot emotes.

## 🎙️ Voice & Chat Commands
- `"rotate"` — Toggle auto-rotation
- `"wave"` — Wave the robot's arm
- `"hover"` / `"jump"` — Toggle hover thrusters
- `"reset"` — Reset robot pose
- `"hello"` / `"hi"` — Greet NEXUS-9

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3 (Glassmorphism, Responsive Grid)
- **3D Graphics:** Three.js (`r128`)
- **Voice & Audio:** Web Speech API (`SpeechSynthesis` & `SpeechRecognition`), Web Audio API

## 🚀 Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/ishant-sec/nexus-9-robotic-website.git
   cd nexus-9-robotic-website
   ```
2. Open `index.html` directly in any modern browser.
