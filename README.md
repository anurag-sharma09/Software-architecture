# RGPV VII-Sem CSE Study Guide (`CS701`, `CS702(D)`, `CS703(A)`)

Interactive, exam-ready study hub for RGPV Bhopal VII-Semester CSE:

- **CS701 — Software Architecture**
- **CS702(D) — Big Data**
- **CS703(A) — Cryptography & Information Security**

Includes Full Theory / Quick Revision reading modes, clickable SVG exam diagrams, per-subject revision tracking (`localStorage`), and Units 2–5 syllabus overviews.

---

## Local Development

**Prerequisites:** Node.js 20+ (tested on Node 22 / 26)

```powershell
npm install
npm run dev
```

Useful scripts:
- `npm run dev` — Start Vite dev server on `http://localhost:3000`
- `npm run lint` — Run TypeScript typechecking (`tsc --noEmit`)
- `npm run build` — Build production bundle into `dist/`

*(Note: [.npmrc](.npmrc) sets `legacy-peer-deps=true` for the optional `esbuild` peer dependency conflict with Vite 8.)*

---

## Push to GitHub

The repository already has `origin` pointed to `https://github.com/anurag-sharma09/Software-architecture.git` on branch `main`.

From an interactive terminal in `d:\sw`:

```powershell
git push -u origin main
```

Once pushed, [.github/workflows/ci.yml](.github/workflows/ci.yml) runs `npm ci`, `npm run lint`, and `npm run build` on every push and pull request to `main`.

---

## Deploy on GitHub Pages

[.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) automatically builds with the repository's Pages `base_path` and deploys `./dist`.

1. Push `main` to GitHub (`git push -u origin main`).
2. Open your repository on GitHub → **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Re-run the **Deploy to GitHub Pages** workflow (or push a commit) — your live URL will appear in the `deploy` job summary.

---

## Deploy on Vercel

[vercel.json](vercel.json) is pre-configured for Vite (`framework: "vite"`, `installCommand: "npm install --legacy-peer-deps"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, asset caching headers, security headers, and SPA rewrites).

### Option A: GitHub Integration (Recommended — auto-deploys on every push)
1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import **`anurag-sharma09/Software-architecture`**.
3. Keep the detected defaults from `vercel.json` and click **Deploy**.

### Option B: Vercel CLI
```powershell
npx vercel login
npx vercel --prod
```
