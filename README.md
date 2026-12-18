# AP CS Principles — Course Repository

**Students:** everything for the course is on the student site, <https://ap-csp.parallax-labs.org>.

The full AP CS Principles (AP CSP) course for the Digital Technology pathway (AP CSP → AP Networking → AP Cybersecurity): units, lessons, labs, projects and handouts.

| | |
|---|---|
| **Course** | AP CS Principles, the redesigned course (College Board, effective fall 2027) with the AI Create Project. We first teach it in 2027–28. The 2026–27 project-based track for the current framework stays in the repo for reference. |
| **Exam** | AI Create Project due April 30, 2028; exam in May 2028 ([AP Exam page](course-guide/ap-exam.md)) |
| **Grade band** | 9–12 (usually taken in grade 9 or 10) |
| **Length** | Full year, about 175 instructional days |
| **Prerequisites** | None. Algebra 1 or concurrent enrollment helps. |
| **Programming language** | Python. Check it against the College Board's approved text-based language list (due summer 2027). |
| **AI tools** | District-approved, district-provisioned tools only, named by type (see [AI in this course](course-guide/ai-in-this-course.md)) |
| **License** | MIT (see `LICENSE`) |

## Two tracks: this year and next

| Track | Where | Status |
|---|---|---|
| **2027–28: redesigned course + AI Create Project** | `units/`, `projects/ai-create-project/`, `course-guide/` (below) | **Live on the student site** (switched 2026-12-18: we teach AP CSP from 2027–28) |
| 2026–27: current framework + Create performance task | [`ced-2026/`](ced-2026/): 7 units, 24 team projects, Create task support, [pacing](ced-2026/pacing.md), [standards map](ced-2026/standards-map.md) | Kept for reference; not on the student site |

The student site shows whichever track `site-src/course.json` points at (`unitsDir`, `projects`, `pacing`). Switching is a settings change and a rebuild; nothing is deleted.

## How this repo fits with the AI Education guide

This repo holds **how the course is taught**. The [AI Education guide](https://ai-ed.omegabluecs.com/) (repo [`k0b41t/ai-edu`](https://github.com/k0b41t/ai-edu)) holds **what is taught, why, and how it is assessed**: the CTE graduate profile, the AP CSP AI targets (CSP-1 to CSP-7), their rationale and their rubrics.

Lessons tag the AI targets they teach and link back to the target and its rubric. They never copy them, so the guide stays the single source.

| Target | What students can do | Rubric |
|---|---|---|
| [CSP-1](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-1--how-ai-models-are-built-cb) | Explain how AI models are built | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-1--how-ai-models-are-built) |
| [CSP-2](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-2--data-accuracy-and-bias-cb) | Connect training data to accuracy, privacy and bias | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-2--data-accuracy-and-bias) |
| [CSP-3](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-3--code-with-and-without-ai-cb) | Write, test and debug code with and without AI | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-3--code-with-and-without-ai) |
| [CSP-4](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-4--choosing-the-level-of-automation-cb) | Choose the right level of automation | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-4--choosing-the-level-of-automation) |
| [CSP-5](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-5--privacy-when-using-ai-cb) | Protect privacy when using AI | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-5--privacy-when-using-ai) |
| [CSP-6](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-6--build-an-ai-application-cb) | Build an AI application for real users | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-6--build-an-ai-application) |
| [CSP-7](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-7--ethics-and-effects-of-ai-cb--ext) | Evaluate the ethics and effects of AI | [Rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-7--ethics-and-effects-of-ai) |

## Course map

| Unit | Title (College Board) | Days | Status |
|---|---|---|---|
| 1 | [Creating Purposeful Apps and Programs](units/01-purposeful-apps/) | ~31 | Approved |
| 2 | [Building Solutions Using Selection and Iteration](units/02-selection-and-iteration/) | ~31 | Approved |
| 3 | [Developing with Abstraction Using Lists and Procedures](units/03-lists-and-procedures/) | ~26 | Approved |
| 4 | [Making Data-Driven Decisions Using the Internet and AI](units/04-internet-data-and-ai/) | ~32 | Approved |
| — | [AI Create Project](projects/ai-create-project/) (mid March to April 30) | ~20 | Approved (official rules due spring 2027) |
| 5 | [Exploring Computing Technologies](units/05-computing-technologies/) (optional, after the AP Exam) | ~16 | Approved |

The full calendar is in [pacing](course-guide/pacing.md). The [standards map](course-guide/standards-map.md) shows where every College Board topic and every AI target is taught.

## Repo layout

```
README.md                 this file
site-src/                 builds the student site (ap-csp.parallax-labs.org)
site/                     the built student site (published by Spacefast)
CLAUDE.md                 rules for editing this repo
course-guide/
  pacing.md               year calendar
  standards-map.md        College Board topics and AI targets → lessons
  cb-resources.md         College Board resources (AP Classroom, Progress Checks, AI labs) by unit
  ai-in-this-course.md    AI types, access, classroom safeguards, attribution
  templates/              unit, lesson, lab and project templates
units/NN-name/
  README.md               unit overview and header
  lesson-NN-name.md       one file per lesson
  labs/  projects/  handouts/
projects/ai-create-project/   the AI Create Project (cross-unit)
```

## Using College Board materials

College Board materials (the Course and Exam Description, AP Classroom topic questions, Progress Checks, the AI labs and the AI Create Project rules) are used as published. Lessons say which resource to use and when, but they don't copy it. Teachers get them through AP Classroom and AP Central.

## Framework note

Topic, learning objective and practice codes come from the College Board's **preview** course framework for fall 2027. The final Course and Exam Description is due in spring 2027. When it is published, every code in this repo will be checked against it.

*Last verified: 2026-12-05.*
