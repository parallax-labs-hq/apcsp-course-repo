# AP CSP · Project track for the current framework (2026–27)

This folder is the AP CS Principles course as it is taught **this year**: the College Board's current course framework (five big ideas) and the **Create performance task**, for the exam on **May 14, 2027**. The student site (ap-csp.parallax-labs.org) shows this track.

The course is **project-based**. Every topic in the framework is learned inside a team project, so a group of 5 to 8 students could work through the whole year from this repo, with short instructor mini-lessons where a class has an instructor. Teams are 3 or 4 students; a group of 5 to 8 runs as two teams that review each other's work.

## How this fits with the rest of the repo

| Folder | What it is | Shown on the site |
|---|---|---|
| `ced-2026/` (this folder) | Current framework, Create performance task, exam May 2027 | **Yes, this year** |
| `units/`, `projects/ai-create-project/`, `course-guide/pacing.md` | The redesigned course (College Board preview framework for 2027–28) and the AI Create Project | Ready for next year |
| `projects/bot-builder/` | Team project used in both tracks | Yes |

**Pivoting to the redesign (or whatever comes next)** is a settings change, not a rewrite: in `site-src/course.json`, point `unitsDir`, `projects` and `pacing` at the other track, rebuild, and commit `site/`. Nothing in either track is deleted.

## Course map

| Unit | Title | Big ideas | Days | When | Projects |
|---|---|---|---|---|---|
| 1 | [Build It Together](units/01-build-it-together/) | Creative Development; first programs | ~24 | Aug–Sep | 4 |
| 2 | [Programs That Decide](units/02-programs-that-decide/) | Algorithms and Programming | ~27 | Oct–Nov | 4 |
| 3 | [Lists, Procedures and Bigger Programs](units/03-lists-and-procedures/) | Algorithms and Programming | ~30 | Dec–Jan | 6 |
| 4 | [Data: From Bits to Insight](units/04-data/) | Data | ~22 | Feb | 3 |
| 5 | [How the Internet Works](units/05-the-internet/) | Computer Systems and Networks | ~14 | early Mar | 3 |
| — | [Create performance task](projects/create-task/) | All; submit by April 30, 2027 | ~16 | Mar–early Apr | individual |
| 6 | [Computing and Society](units/06-computing-and-society/) | Impact of Computing | ~15 | Apr–May | 3 |
| — | Exam review | All | ~6 | May | — |
| 7 | [Pathway Capstone](units/07-pathway-capstone/) (after the exam) | All | ~18 | May–Jun | 1 |

Impact of Computing is about a quarter of the multiple-choice exam, so every project also ends with an impact question in its Debrief, not only Unit 6.

The full calendar is in [pacing](pacing.md). The [standards map](standards-map.md) shows which project covers each College Board topic.

## College Board material

Our curriculum is our own. We follow the College Board's policies on their materials: **we link to their public pages and never copy or host their documents** (task directions, reference sheet, course framework text, AP Classroom questions). Topic numbers such as 3.10 are cited so teams can find the matching AP Classroom topic questions. If a College Board item has no public link, it is not meant for students and is left out.

Key public pages:

- [AP CSP course page (AP Central)](https://apcentral.collegeboard.org/courses/ap-computer-science-principles) and its [Course and Exam Description](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-and-exam-description.pdf)
- [AP CSP for students](https://apstudents.collegeboard.org/courses/ap-computer-science-principles) and the [exam and Create task overview](https://apstudents.collegeboard.org/courses/ap-computer-science-principles/assessment)
- [Create task student handouts and exam reference sheet](https://apcentral.collegeboard.org/pdf/ap-csp-student-task-directions.pdf)
- [AP Classroom](https://myap.collegeboard.org) (topic questions and progress checks, assigned by the instructor)

## Instructor resources

Answer keys (one per project, with walkthroughs, tested code and scoring samples at each rubric level, plus a full Create task sample) are on the [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/) (sign-in required). They are never in this public repo.

*Framework checked against the College Board's public AP CSP pages on 2026-12-15.*
