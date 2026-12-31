# 🍔 CROWD EATER

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?style=for-the-badge&logo=three.js&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-Rendered-990000?style=for-the-badge&logo=webgl&logoColor=white)
![Single File](https://img.shields.io/badge/Single_File-HTML-4CAF50?style=for-the-badge)
![No Build](https://img.shields.io/badge/No-Build_Step-4CAF50?style=for-the-badge)
![Mobile Ready](https://img.shields.io/badge/Mobile-Touch-8B5CF6?style=for-the-badge)
![Save](https://img.shields.io/badge/Save-LocalStorage-FFA500?style=for-the-badge)

**Grow bigger. Eat smaller. Rule the arena.**

*A 3D arena eater where size is everything.*

[🚀 Run](#-run) • [🎮 Controls](#-controls) • [✨ Features](#-features) • [🏗️ Structure](#-files) • [🗺️ Roadmap](#-roadmap)

</div>

---

## 📖 Overview

**CROWD EATER** is a **3D arena eater** — **grow bigger, eat smaller, rule the arena.**

### Core Idea

> **Size is everything.**
>
> **Start small. Eat anyone smaller than you. Avoid anyone bigger. Grow until you rule the arena.**

### The Arena Loop

```mermaid
flowchart LR
    Start["🎬 Start small"] --> Eat["🍔 Eat<br/>smaller characters"]
    Eat --> Grow["📈 Grow<br/>bigger and stronger"]
    Grow --> Hunt["🎯 Hunt<br/>those who were once bigger"]
    Grow --> Avoid["⚠️ Avoid<br/>those still bigger"]
    Avoid --> Eat
    Hunt --> Rule["👑 Rule<br/>the arena"]

    style Start fill:#61DAFB,color:#000
    style Eat fill:#22C55E,color:#fff
    style Grow fill:#8B5CF6,color:#fff
    style Hunt fill:#FF6B6B,color:#fff
    style Avoid fill:#FFB454,color:#000
    style Rule fill:#FFD700,color:#000
```

---

## 🚀 Run

**Unzip and open `index.html`** in a browser.

> 🌐 **Internet is needed to load Three.js.**

---

## 🎮 Controls

<div align="center">

| Input | Action |
|:-----:|--------|
| **Mouse** | Move |
| **W A S D** / **Arrows** | Move |
| **Touch and drag** | Move *(mobile)* |
| **Esc** | Pause |

</div>

---

## ✨ Features

<div align="center">

| 🏙️ City Map | 🍔 Absorption |
|:---:|:---:|
| **A 3D city to explore and dominate** | **Eat smaller characters** — **grow bigger** |
| **🤖 AI Characters** | **✨ Particles & Sound** |
| **AI-controlled opponents** | **Visual and audio feedback** |
| **📦 Pickups** | **🎭 Modular Characters** |
| **Collect items in the arena** | **Distinct characters with their own animation** |
| **💾 Save Data** | **🖥️ UI** |
| **Progress saved in the browser** | **In-game HUD and menus** |

</div>

---

## 🏗️ Files

```
crowd-eater/
├── index.html
├── src/
│   ├── world.js              setup · city map · save data
│   ├── characters/
│   │   └── characters.js     modular characters and animation
│   ├── effects/
│   │   └── effects.js        particles and sound
│   ├── game.js               pickups · AI · absorption · UI
│   └── styles/
│       └── main.css
└── public/
    └── assets/
        └── branding/
            └── logo.svg
```

### System Overview

```mermaid
flowchart TB
    subgraph WORLD["🌍 World"]
        World["world.js<br/>setup · city map<br/>save data"]
    end

    subgraph CHARACTERS["🎭 Characters"]
        Chars["characters.js<br/>modular characters<br/>and animation"]
    end

    subgraph EFFECTS["✨ Effects"]
        FX["effects.js<br/>particles and sound"]
    end

    subgraph GAME["🎮 Game"]
        Game["game.js<br/>pickups · AI<br/>absorption · UI"]
    end

    subgraph STYLES["🎨 Styles"]
        CSS["main.css"]
    end

    subgraph BRANDING["🏷️ Branding"]
        Logo["logo.svg"]
    end

    WORLD --> GAME
    CHARACTERS --> GAME
    EFFECTS --> GAME
    GAME --> STYLES
    GAME --> BRANDING

    style WORLD fill:#22C55E,color:#fff
    style CHARACTERS fill:#8B5CF6,color:#fff
    style EFFECTS fill:#FF6B6B,color:#fff
    style GAME fill:#61DAFB,color:#000
    style STYLES fill:#FFB454,color:#000
    style BRANDING fill:#FFD700,color:#000
```

### Design Principles

<div align="center">

| Principle | Implementation |
|:---------:|---------------|
| **🎮 One clear mechanic** | **Grow bigger. Eat smaller.** — **every interaction serves this rule** |
| **🧩 Separated modules** | **`world.js`** *(world, save)* · **`characters.js`** *(characters, animation)* · **`effects.js`** *(particles, sound)* · **`game.js`** *(pickups, AI, absorption, UI)* — **each has one job** |
| **🎭 Modular characters** | **Characters are data-driven** — **easy to add new ones** |
| **🌐 CDN-first** | **Three.js loads from a CDN** — **no local copy to maintain** |
| **🎨 Procedural everything** | **Generated in code** — **no external model assets** |
| **💾 Local persistence** | **Save data lives in the browser** |
| **📱 Desktop and mobile parity** | **Mouse, keyboard, and touch** |

</div>

---

## 🗺️ Roadmap

### ✅ Current

- [x] Three.js 3D arena
- [x] **City map** — a world to explore and dominate
- [x] **Modular characters** with their own animation
- [x] **Absorption** — eat smaller characters to grow
- [x] **AI-controlled opponents**
- [x] **Pickups** scattered in the arena
- [x] **Particles and sound** for visual and audio feedback
- [x] **UI** — HUD and menus
- [x] **Save data** in the browser
- [x] **Mouse and WASD / arrow controls**
- [x] **Touch and drag** on mobile
- [x] **Pause with Esc**
- [x] **Branding** — `public/assets/branding/logo.svg`
- [x] **No build step** — open `index.html` and play

### 🔜 Future Ideas

- [ ] **Additional arenas** beyond the city map
- [ ] **Additional characters** beyond the current set
- [ ] **Additional pickups** and power-ups
- [ ] **Leaderboards** — local, then optionally shared
- [ ] **Daily challenges** — with fixed seeds
- [ ] **More animation states** — idle, run, eat, celebrate
- [ ] **Additional sound effects** — synthesized per event
- [ ] **Game modes** — time attack, survival
- [ ] **Localization** — bilingual UI
- [ ] **PWA support** — install and play offline

---

## 🤝 Contributing

Contributions are welcome. Please:

1. Fork the repository
2. **Keep the core mechanic clear** — grow bigger, eat smaller
3. **Keep the module separation** — `world.js`, `characters.js`, `effects.js`, `game.js` each have one job
4. **Keep characters modular** — new characters should be data-driven
5. **Keep it build-free** — no bundlers, no transpilers
6. **Keep Three.js loading from the CDN**
7. **Keep desktop and mobile parity** — every action needs both
8. **Keep saves in the browser**
9. **Test in Chrome, Edge, and Firefox** before submitting
10. Submit a Pull Request

### Guidelines

- **Never break the absorption rule** — size determines everything
- **Never add a required backend**
- **Never require a build step** — `index.html` and the folders
- **Never ship a required external model asset**
- **Never present a stub as a feature**

---

## 📜 License

MIT — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Three.js** — for making a 3D arena this approachable
- **Every arena game that ever made you chase "one more size"** — this one's for you

---

<div align="center">

### 🍔 GROW. EAT. ABSORB. RULE.

**Grow bigger. Eat smaller. Rule the arena.**

**A 3D arena eater where size is everything.**

<br>

> 🌐 **Three.js loads from a CDN on first load.**

<br>

⭐ If CROWD EATER made you grow, consider giving it a star.

<br>

[⬆ Back to Top](#-crowd-eater)

</div>
