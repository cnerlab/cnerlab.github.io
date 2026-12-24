# CNERLab@BMSIT — Official Laboratory Website

Official website for the **Computational Neuroscience and Engineering Research Laboratory (CNERLab@BMSIT)**, Department of Electronics and Communication Engineering, BMS Institute of Technology and Management (BMSIT&M), Bengaluru.

Live URL: `https://cnerlab.github.io`

---

## Pages

- **About (`/`)**: Lab overview, real-lab photo gallery, fundamental & applied research focus, core objectives, institutional & VGST grant recognition, and contact details (Room A220).
- **Research (`/research`)**: End-to-end 4-stage methodology pipeline and core research thrusts (BCI, Seizure & Rare Event Prediction, Brain-to-Text, Embedded Neurotechnology).
- **Projects (`/projects`)**: Funded grants, submitted proposals, and filterable open student research problem statements.
- **Publications (`/publications`)**: Searchable, filterable publication archive with one-click BibTeX copy modal and Google Scholar link.
- **Facilities (`/facilities`)**: Showcase of EEG acquisition systems (Mitsar/SmartBCI, OpenBCI), dedicated recording room, GPU workstations, ESD SMD soldering workbench, and edge-AI platforms.
- **Team (`/team`)**: Laboratory leadership, members, and academic collaborators.

---

## How to Update Content

All website content is centralized in **`src/data/labData.ts`**:

- **Add a Team Member:** Append an object to `TEAM_MEMBERS` (and optionally place their photo in `public/images/`). Category filter tabs appear automatically once multiple categories exist.
- **Add a Publication:** Append an object to `PUBLICATIONS_DATA` (with BibTeX string and optional DOI/URL).
- **Add a Project or Grant:** Append an object to `LAB_PROJECTS` (or update `status` from `'Proposal Submitted'` to `'Funded'`).
- **Add Lab Photos:** Drop optimized images into `public/images/` and add an entry to `LAB_GALLERY`.

---

## Local Development & Build

```bash
npm install
npm run dev      # Local preview at http://localhost:3000
npm run build    # Type-checks and outputs production static site to dist/
```

## Deploying to `cnerlab.github.io`

The production output in `dist/` is a pure static site (including `404.html` and `.nojekyll` for GitHub Pages SPA routing). Deploy by pushing `dist/` to the `cnerlab/cnerlab.github.io` repository (or via GitHub Actions).
