# PFR Flowchart & Exhaustive Thinking Workflow Atlas (SY 2026–2027)

An interactive, zero-dependency static web app mapping **Persons and Family Relations** (Dean Ma. Soledad Deriquito-Mawis SY 2026–2027 Syllabus) with:

- **All 16 Syllabus Modules (`M01–M16`)** with checkbox multi-module overlays and **25 live cross-module bridges** (showing how Void/Voidable marriages route into ACP/CPG vs. FC 147/148, Foreign Divorce → Rule 108, Filiation → Parental Authority & Support, etc.).
- **12 Exhaustive Multi-Layer Thinking Workflows (`W01–W12`)** covering all 4 syllabus pillars, with full-tree/progressive toggle, `1–4` keyboard shortcuts, and a live **ALAC & Exam Trap Dossier** with one-click copy.
- **2-Layer Haloed SVG Arrows** supporting **Elbow/Metro** and **Curved** routing, hover upstream/downstream spotlight, and transitive full-chain tracing.
- **Dynamic Chronological Jurisprudence Timeline (1939–2025)** with automated stepping.

## Repository Structure

```text
.
├── .nojekyll               # Disables Jekyll so static assets serve directly on GitHub Pages
├── index.html              # Main entry point
├── css/
│   └── styles.css          # Dark-mode layout, nodes, haloed arrows, & workflow UI
└── js/
    ├── modules-data.js     # All 16 syllabus modules, provisions, exceptions & cases
    ├── bridges-data.js     # 25 cross-module interaction bridges
    ├── workflows-data.js   # 12 exhaustive thinking workflow decision trees
    └── app.js              # Interactive canvas, routing, workflow & timeline engine
```

## Deploy to GitHub Pages (3 Steps)

1. **Create a repository** on GitHub (with GitHub Education Pro, you can use either a public or private repo).
2. **Upload or push** the contents of this folder to the root of your `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: PFR Flowchart & Workflow Atlas"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. **Enable GitHub Pages:** Go to **Repository → Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**. Your site will go live at `https://<your-username>.github.io/<your-repo>/`.

## Editing or Adding Provisions & Cases

Because the data is cleanly separated from the UI:
- Edit `js/modules-data.js` to add new 2026–2027 SC decisions or tweak provision exceptions.
- Edit `js/bridges-data.js` to link any two nodes across different modules.
- Edit `js/workflows-data.js` to add branches or new issue-spotting decision trees.
