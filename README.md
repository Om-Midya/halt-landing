# Halt — Landing page

> Stress-tester for AI agent workflows. *"Playwright × Datadog, for AI agents."*

A production-grade marketing site built from the **Agent Workflow Stress Tester** PRD. It's a single-page Vite + React + TypeScript app with a Tailwind design system, a custom WebGL shader background, and motion-driven trace visualizations.

---

## Tech stack

| Layer            | Choice                                                            |
| ---------------- | ----------------------------------------------------------------- |
| Build / dev      | [Vite 5](https://vitejs.dev)                                      |
| Language         | TypeScript 5                                                      |
| UI               | React 18 + Tailwind CSS 3                                         |
| Components       | shadcn project structure (`@/components/ui`)                      |
| Motion           | [`motion`](https://motion.dev) (the library formerly known as Framer Motion) |
| Icons            | [`lucide-react`](https://lucide.dev)                              |
| Background       | Custom WebGL fragment shader (`src/components/ui/shader-background.tsx`) |
| Package manager  | **pnpm** (see below)                                              |

---

## Heads-up: this project uses pnpm

The lockfile is `pnpm-lock.yaml`, and `package.json` pins `pnpm@10.x` via the [`packageManager`](https://nodejs.org/api/packages.html#packagemanager) field. Running `npm install` or `yarn install` will work but will create a parallel lockfile — please use **pnpm** to stay consistent with CI and the rest of the team.

### If you don't have pnpm installed

**Official installation guide:** <https://pnpm.io/installation>

Pick whichever method matches your OS:

#### macOS / Linux (recommended — standalone install script)

```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
```

You may need to restart your shell, or `source ~/.bashrc` / `source ~/.zshrc`, so the `pnpm` binary lands on your `PATH`.

#### Windows

Use one of:

```powershell
# winget (built into modern Windows)
winget install -e --id pnpm.pnpm

# or Scoop
scoop install nodejs-lts pnpm

# or PowerShell standalone script
iwr https://get.pnpm.io/install.ps1 -useb | iex
```

#### Any OS — via Corepack (no separate install)

Node 16.10+ ships with [Corepack](https://nodejs.org/api/corepack.html), which can transparently provide pnpm using the version pinned in `package.json`:

```bash
corepack enable
corepack prepare pnpm@10.33.0 --activate
```

#### Any OS — via npm (fallback)

If you already have Node.js installed:

```bash
npm install -g pnpm@latest-10
```

Verify the install:

```bash
pnpm --version    # should print 10.x
```

---

## Quick start

```bash
# 1. clone
git clone https://github.com/Om-Midya/halt-landing.git
cd halt-landing

# 2. install deps (uses pnpm-lock.yaml)
pnpm install

# 3. start the dev server
pnpm dev          # → http://localhost:5173
```

### Available scripts

| Command         | What it does                                       |
| --------------- | -------------------------------------------------- |
| `pnpm dev`      | Vite dev server with HMR at `http://localhost:5173` |
| `pnpm build`    | Type-checks (`tsc -b`) then builds to `dist/`       |
| `pnpm preview`  | Serves the production build locally                 |

---

## Project structure

```
.
├── index.html
├── package.json           # pinned to pnpm@10 via "packageManager"
├── pnpm-lock.yaml
├── .npmrc                 # auto-install-peers=true
├── tailwind.config.js     # custom design tokens: ink / plasma / signal palettes
├── components.json        # shadcn config (components → @/components/ui)
└── src/
    ├── main.tsx
    ├── App.tsx            # section orchestrator
    ├── index.css          # Tailwind layers + grain + shimmer
    ├── lib/utils.ts       # cn() class merger
    └── components/
        ├── ui/
        │   ├── shader-background.tsx   # WebGL plasma backdrop
        │   ├── brand-mark.tsx
        │   └── demo.tsx                # DemoOne for the shader
        └── sections/
            ├── nav-bar.tsx
            ├── hero.tsx                # editorial headline + live trace terminal
            ├── non-determinism.tsx     # "same input, five outcomes"
            ├── features.tsx            # 9-card capability grid
            ├── trace-demo.tsx          # interactive play/pause workflow run
            ├── metrics-dashboard.tsx   # reliability metrics, sparklines, heatmap
            ├── comparison.tsx          # vs LangSmith / Langfuse / Arize / Helicone / Braintrust
            ├── use-cases.tsx
            ├── roadmap.tsx
            ├── final-cta.tsx           # CTA with shader echo
            └── site-footer.tsx
```

---

## Notes on pnpm 10

pnpm 10 disables postinstall scripts by default for security. This project's `package.json` explicitly allows `esbuild` to run its postinstall (it needs to fetch the platform-native binary, otherwise Vite cannot start):

```json
"pnpm": {
  "onlyBuiltDependencies": ["esbuild"]
}
```

If you add a dependency whose install breaks with *"missing binary"* or *"cannot find module … darwin-arm64"*, that dependency probably needs to be added to that allowlist and you should rerun `pnpm install`. Alternatively, run `pnpm approve-builds` and pick interactively.

---

## Design system at a glance

- **Typography:** Instrument Serif (display italic), Geist (body), JetBrains Mono (telemetry)
- **Palette:** `ink` (deep neutrals) · `plasma` (purples, matched to the shader) · `signal` (ok/warn/err/info)
- **Motion:** `motion/react` with `useReducedMotion`, `whileInView`, and an interactive trace simulator
- **Background:** custom GLSL fragment shader rendered onto a WebGL canvas, opacity-masked behind the hero and final CTA only

---

## License

Unlicensed — internal product validation / demo build.
