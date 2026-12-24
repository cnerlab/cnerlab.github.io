# CNERLab@BMSIT — Official Laboratory Website

Official website for the **Computational Neuroscience and Engineering Research Laboratory (CNERLab@BMSIT)**, Department of Electronics and Communication Engineering, BMS Institute of Technology and Management (BMSIT&M), Bengaluru.

- **Live Website:** https://cnerlab.github.io
- **Auto-Deploy:** Every push/commit to `main` automatically builds and publishes to GitHub Pages via `.github/workflows/deploy.yml` (~45 seconds).

---

## Easiest Ways to Edit & Publish Live

### 1. Edit in Antigravity IDE or VS Code (Recommended)
1. Clone this repo once to a fast local folder (outside Google Drive, e.g. `~/Projects/cnerlab.github.io`):
   ```bash
   git clone https://github.com/cnerlab/cnerlab.github.io.git
   cd cnerlab.github.io
   npm install
   ```
2. Open the folder in **Antigravity IDE** or **VS Code**.
3. Run `npm run dev` to preview live changes at `http://localhost:3000`.
4. Edit **`src/data/labData.ts`** (or any page in `src/pages/public/`).
5. Commit and push to `main` — GitHub Actions publishes automatically to https://cnerlab.github.io.

### 2. Quick Edits Directly on GitHub.com (No IDE Needed)
1. Open `src/data/labData.ts` on GitHub.com and click the **Edit (pencil)** icon (or press `.` to open GitHub's web editor).
2. Update text, add a team member, collaborator, project, or publication.
3. Click **Commit changes** to `main` — the live website updates automatically in ~45 seconds.

---

## Where Content Lives

All structured content is in **`src/data/labData.ts`**:
- `LAB_INFO` — Lab overview, Room A220 address, objectives, email (`cnerlab@gmail.com`).
- `LAB_GALLERY` — Homepage lab photo carousel.
- `RESEARCH_THEMES` & `LAB_WORKFLOW_STAGES` — Research page content.
- `LAB_PROJECTS` & `STUDENT_TOPICS` — Funded grants, proposals, and student problem statements.
- `PUBLICATIONS_DATA` — Publications archive with BibTeX citations.
- `LAB_FACILITIES` — Equipment & lab infrastructure cards.
- `TEAM_MEMBERS` & `COLLABORATORS` — Leadership, mentors, students, and faculty collaborators.

Place new images in **`public/images/`** and reference them as `'/images/your-photo.jpg'`.
