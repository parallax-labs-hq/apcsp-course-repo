# CLAUDE.md — AP CSP course repo (k0b41t/apcsp-course-repo)

This repo follows the rules in the AI Education guide's [`CLAUDE.md`](https://github.com/k0b41t/ai-edu/blob/main/CLAUDE.md): the owner decides, Claude drafts; commits go straight to `main` with no branches or pull requests; outline before drafting; ask on judgment calls; nothing is deleted without approval (superseded material goes to `archive/`).

## Course-specific rules

- **What vs. how.** This repo holds how the course is taught. AI targets, rationale and rubrics live in `k0b41t/ai-edu`; lessons link to them by target ID (CSP-1 to CSP-7) and never copy them.
- **Templates.** Every unit, lesson, lab and project starts from `course-guide/templates/`. Each unit README opens with grade band, duration, learning objectives, materials and standards alignment.
- **College Board.** Cite topic, learning objective and practice codes from the fall 2027 framework. Name College Board resources (AP Classroom, Progress Checks, AI labs) by topic; don't copy them. Never store or host College Board PDFs, documents or screenshots in this repo or on the student site: link to the public College Board page instead. If there's no public link, it isn't meant for students.
- **AI.** Name AI by type, never by product. Students use only district-approved, district-provisioned tools. Every AI activity has a no-AI alternative and written safeguards. Students log and credit AI help (practice 4.C).
- **Language.** Python.
- **Sensitive topics.** Deepfakes and voice cloning are taught as detection and harms only; students do not create them.
- **Keep the maps current.** When a lesson is added or moved, update `course-guide/standards-map.md`.

## Student site (ap-csp.parallax-labs.org)

- `site-src/build.mjs` builds the student site from this repo's Markdown into `site/`, which Spacefast publishes (Space "AP CSP", output directory `site`). **Rebuild and commit `site/` whenever course Markdown changes:** `cd site-src`, `npm install`, `npm run build`.
- `site-src/course.json` holds this course's settings; `build.mjs` is shared with the other course repos, so copy fixes between them unchanged.
- Student-facing only. Any `## ` section whose heading contains "teacher" is left off the site, and files named `teacher-*` are skipped. Answer keys belong on the instructor site, not here.
- Lesson plans are not on the student site; links to them point at the AI Education curriculum (parallax-labs.org/ai-edu/ap-csp-course/).
