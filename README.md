# ⛏️ Craftfolio 🪖

Choose Your Reality: An interactive, multi-themed 3D developer portfolio that bridges gaming aesthetics with clean, modern web engineering. Explore the developer's journey through three distinct, immersive modes: **Minecraft**, **PUBG**, and **Human (Professional)**.

🔗 **Live Project Repository:** [https://github.com/kush1126/craftfolio](https://github.com/kush1126/craftfolio)

---

## 🌌 The Three Realities

### 1. ⛏️ Minecraft Mode (Survival Mode)
*“Craft through my journey.”*
- **Voxel Aesthetic:** Immersive retro-voxel background colors and grids.
- **Interactive 3D Steve:** A responsive, interactive 3D model of Steve.
- **Block Mining:** Break blocks (Dirt, Diamond Ore, Gold Ore, Emerald Ore) with realistic sound effects, custom pickaxe cursors (Wood, Stone, Iron, Gold, Diamond, Netherite), and mining particle effects.
- **Advancement Popups:** Custom Minecraft-styled achievements popping up in the corner (e.g., *“The End is Near”*, *“Enchanter”*).
- **Day/Night Cycle:** Dynamic theme changes simulating a survival environment.

### 2. 🪖 PUBG Mode (Battle Royale)
*“Drop into my career.”*
- **Military Desert Theme:** Built with gold, dark sand, and military accents.
- **Interactive 3D Pharaoh:** Features a fully interactive, animated 3D model of the PUBG Pharaoh X-Suit.
- **Supply Crates:** Interactive crates that users can loot to find skills, projects, and career highlights.
- **Kill Feed:** A retro PUBG-style kill feed in the corner showing accomplishments as player notifications (e.g., *“kush1126 knocked out Bug with React”*).
- **Crosshair Cursor:** Custom crosshair and tactical pan cursors.

### 3. 👤 Human Mode (Professional)
*“Just show me the portfolio.”*
- **Sleek Apple & Linear Design:** Standard minimalist, ultra-premium dark mode layout with fine typography and glassmorphic panels.
- **3D Animations:** Subtle, non-intrusive 3D models floating in space to elevate visual weight.
- **Lenis Smooth Scroll:** Elegant, fluid scrolling animations.
- **Modern Performance:** Optimized for recruitment, featuring a direct layout showcasing professional experience, production projects, and technical skills.

---

## 🛠️ Tech Stack & Libraries

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Runtime:** [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **3D Graphics:** [Three.js](https://threejs.org/) via [@react-three/fiber](https://r3f.docs.pmnd.rs/) and [@react-three/drei](https://github.com/pmndrs/drei)
- **Animations:** [GSAP (GreenSock)](https://greensock.com/gsap/) with `@gsap/react` for complex visual timelines & [Framer Motion](https://www.framer.com/motion/) for fluid page transitions
- **State Management:** [Zustand](https://github.com/pmndrs/zustand) for shared global configurations (like universe state, sound settings, and theme memory)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) for lightning-fast modern styles
- **Smooth Scroll:** [Lenis](https://lenis.darkroom.engineering/) for natural feeling scroll experiences

---

## 📂 Project Structure

```bash
craftfolio/
├── public/                 # Static Assets
│   ├── audio/              # Sound effects (mining, clicks, breaking)
│   ├── cursors/            # Custom cursors (picks, crosshairs)
│   ├── steve_3d/           # Voxel Steve 3D GLTF models
│   ├── pharaoh_3d/         # Pharaoh X-Suit 3D GLTF models
│   ├── nether_portal_3d/   # Nether Portal 3D GLTF models
│   └── ghast_3d/           # Ghast 3D GLTF models
├── src/
│   ├── app/                # Next.js App Router Page Entrypoints
│   │   ├── choose/         # Landing Page: Mode Selector
│   │   ├── minecraft/      # Minecraft reality UI
│   │   ├── pubg/           # PUBG reality UI
│   │   ├── human/          # Clean, professional profile
│   │   └── layout.tsx      # Core root layout (fonts, providers)
│   ├── components/         # Reusable Component Layer
│   │   ├── minecraft/      # Steve3D, BreakableBlock, Advancements
│   │   ├── pubg/           # Pharaoh3D, CrateLoot, KillFeed
│   │   └── human/          # High-fidelity cards and listings
│   ├── data/               # Static developer profile information
│   │   ├── achievements.ts # Gaming-integrated accomplishments
│   │   ├── experience.ts   # Work and hackathon history
│   │   ├── projects.ts     # Shipped projects
│   │   └── skills.ts       # Categorized developer competencies
│   ├── store/              # Zustand global states (theme & universe)
│   └── utils/              # Sound controller & helper scripts
├── download_assets.py      # Script to automate downloading external assets
└── next.config.ts          # Project compiler and NextJS configurations
```

---

## 🚀 Getting Started

### 📋 Prerequisites
- **Node.js** (v18.x or higher recommended)
- **npm** or **yarn** / **pnpm**
- **Python** (for running the asset downloader script)

### 📥 Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kush1126/craftfolio.git
   cd craftfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Download assets:**
   The project depends on standard Minecraft block textures. Run the Python utility to download them directly from the open-source assets repository:
   ```bash
   python download_assets.py
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   Open [http://localhost:3000](http://localhost:3000) to choose your reality.

---

## 📦 Building for Production

To create an optimized production build of the website:

```bash
npm run build
npm run start
```

---

## 🖱️ Custom Cursor Assets

This repository includes custom cursor sets used in the interactive realities of the portfolio:

### 🎮 Sweezy Cursors Packs
* **Minecraft Enchanted Golden Pickaxe (Animated)** — Located in [Minecraft Enchanted Golden Pickaxe Animated](file:///c:/Users/Kush%20Maurya/OneDrive/Desktop/craftfolio/Minecraft%20Enchanted%20Golden%20Pickaxe%20Animated)
* **Minecraft Enchanted Netherite Pickaxe (Animated)** — Located in [Minecraft Enchanted Netherite Pickaxe Animated](file:///c:/Users/Kush%20Maurya/OneDrive/Desktop/craftfolio/Minecraft%20Enchanted%20Netherite%20Pickaxe%20Animated)
* **PUBG Target Practice Pan & Surrender Mask** — Located in [pubg_assets](file:///c:/Users/Kush%20Maurya/OneDrive/Desktop/craftfolio/pubg_assets)
* **Credits & Support:** Sourced from [Sweezy Cursors](https://sweezy-cursors.com/). Support the creators via [Buy Me A Coffee](https://buymeacoffee.com/sweezysquad).
* **License:** Permitted for personal, non-commercial use only.

### ⛏️ Diamond Pickaxe Cursor Set
* **Minecraft Diamond Pickaxe Set** — Located in [diamond-pickaxe](file:///c:/Users/Kush%20Maurya/OneDrive/Desktop/craftfolio/diamond-pickaxe)
* **Credits & Support:** Created by [Echo710](http://www.rw-designer.com/user/65106), downloaded from [RealWorld Graphics](http://www.rw-designer.com/cursor-set/diamond-pickaxe).
* **License:** Free for personal, non-commercial use.

---

## 🛡️ License

This project is open-source and available under the MIT License. Feel free to use and adapt sections for your own gaming-themed portfolios!
