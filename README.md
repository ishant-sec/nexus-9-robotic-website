<div align="center">

# 🤖 NEXUS-9

### Interactive 3D Robot Website

**A futuristic 3D robot you can talk to, control, and play with — right in your browser.**
No install. No sign-up. No build step. Just open and play.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![GitHub Pages](https://img.shields.io/badge/Hosted-GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)](https://pages.github.com/)

<br>

[![🚀 Try the Live Demo](https://img.shields.io/badge/🚀_TRY_THE_LIVE_DEMO-00f3ff?style=for-the-badge&logoColor=black)](https://ishant-sec.github.io/nexus-9-robotic-website/)

**https://ishant-sec.github.io/nexus-9-robotic-website/**

<br>

[![NEXUS-9 Interactive 3D Robot Website](assets/screenshot.png)](https://ishant-sec.github.io/nexus-9-robotic-website/)

*Click the screenshot to open the live demo.*

</div>

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🗣️ Try These Commands](#️-try-these-commands)
- [🎮 Controls](#-controls)
- [🧠 How It Works](#-how-it-works)
- [🛠️ Tech Stack](#️-tech-stack)
- [▶️ Run Locally](#️-run-locally)
- [🌐 Browser Support](#-browser-support)
- [📁 Project Structure](#-project-structure)
- [🗺️ Roadmap](#️-roadmap)
- [❓ FAQ](#-faq)
- [🤝 Contributing](#-contributing)
- [👤 Author](#-author)
- [📄 License](#-license)

---

## ✨ Features

| Feature | What it does |
|---|---|
| 🤖 **3D Robot** | A glossy Three.js robot with glowing eyes, ear-pods and an antenna bulb |
| 👀 **Optical Tracking** | The robot's eyes follow your mouse around the page |
| 🧠 **AI Chat** | Type commands and NEXUS-9 responds — and acts |
| 🎙️ **Voice Assistant** | Speak a command using the Web Speech API; the robot talks back |
| 🔬 **Robot Lab** | Switch the robot's core colour — cyan, purple or emerald |
| ⚙️ **Control Panel** | Rotate, wave, hover boost, reset pose and control rotation speed |
| 📊 **Live Telemetry** | Simulated core temperature, battery and AI latency that update in real time |
| 💃 **Emotes** | Dance, happy bounce, power surge and vibrate animations |
| 😴 **Idle Sleep** | Leave it alone for 10 seconds and NEXUS-9 falls asleep |
| 🤖 **Companion Robot** | A second robot, TITAN-MINI, with its own spin, wave, jump and shake emotes |
| 📱 **Responsive** | Works on mobile and desktop, with touch drag on phones |

## 🗣️ Try These Commands

Type or say these in the AI Assistant section:

| Command | Action |
|---|---|
| `wave` | NEXUS-9 waves its arm |
| `rotate` | Toggle auto-rotation |
| `hover` | Engage / disengage hover thrusters |
| `dance` | Dance emote |
| `vibrate` | Vibration emote |
| `reset` | Reset the robot to its default pose |
| `who are you` | NEXUS-9 introduces itself |
| `hello` | Say hello |

## 🎮 Controls

| Action | How |
|---|---|
| Rotate the robot | Drag it with mouse or finger |
| Zoom | Scroll while hovering over the robot |
| Make it look at you | Move your mouse — its head and eyes follow |
| Quick commands | Tap the chips in the chat: 👋 Wave · 🔄 Rotate · ⚡ Hover · 🤖 Who are you? |
| Wake it up | Move the mouse after it falls asleep |

## 🧠 How It Works

```mermaid
flowchart LR
    A[👤 You] -->|type / speak / drag| B[🧠 Command Handler]
    B --> C[🤖 Three.js Robot]
    B --> D[🎙️ Speech Synthesis]
    B --> E[📊 Telemetry + Status]
    C --> F[💃 Emotes & Animation]
```

Everything runs in the browser. The two robots are built from Three.js geometry — no model files to download — and the chat, voice and controls all talk to the same animation state, so a typed command, a spoken command and a button click all move the same robot.

## 🛠️ Tech Stack

- **HTML5 / CSS3 / JavaScript** — no framework, no build step
- **Three.js** — real-time 3D rendering for both robots
- **Web Speech API** — voice recognition and speech synthesis
- **GitHub Pages** — hosting

## ▶️ Run Locally

```bash
git clone https://github.com/ishant-sec/nexus-9-robotic-website.git
cd nexus-9-robotic-website
```

Then open `index.html` in your browser. That's it — nothing to install.

> **Note:** An internet connection is needed for the Three.js CDN, and voice recognition works best in Chrome.

## 🌐 Browser Support

| Browser | 3D Robot | Voice Commands |
|---|---|---|
| Chrome | ✅ | ✅ |
| Edge | ✅ | ✅ |
| Firefox | ✅ | ⚠️ Limited |
| Safari | ✅ | ⚠️ Limited |

## 📁 Project Structure

```text
nexus-9-robotic-website/
├── index.html      # Page structure
├── styles.css      # Dark neon theme
├── app.js          # Robots, chat, voice
├── assets/         # README screenshot
└── README.md
```

## 🗺️ Roadmap

- [x] Touch drag support so the robot can be rotated on mobile
- [x] Smarter chat — dance, vibrate and emote commands from the chat box
- [ ] Short demo GIF of the robot waving and dancing
- [ ] "View details" modals for the Robotics Projects cards
- [ ] Pause off-screen 3D rendering for better mobile performance
- [ ] Social preview image for shared links

## ❓ FAQ

**The robot is not loading. Why?**
Check your internet connection — Three.js loads from a CDN. Then hard-refresh the page (Ctrl/Cmd + Shift + R) to clear any old cached version.

**Voice commands are not working.**
Use Chrome or Edge, allow microphone permission when asked, and make sure you are on the live HTTPS site — browsers block microphone access on insecure pages.

**Can I use this code in my own project?**
Yes — see the [License](#-license) below.

## 🤝 Contributing

Issues and pull requests are welcome. If you find a bug or have an idea for a new emote, open an issue and describe it — screenshots help a lot.

## 🙏 Acknowledgements

- [Three.js](https://threejs.org/) for making browser 3D approachable
- [Shields.io](https://shields.io/) for the badges

## 👤 Author

Built by **[ishant-sec](https://github.com/ishant-sec)** — cybersecurity and 3D web developer.

If you enjoyed playing with NEXUS-9, consider giving this repo a ⭐ — it really helps!

## 📄 License

This project is licensed under the [MIT License](LICENSE) — free to use, modify and share with attribution.

---

<div align="center">

**[🚀 Open the Live Demo](https://ishant-sec.github.io/nexus-9-robotic-website/)** · [⬆ Back to top](#-nexus-9)

</div>
