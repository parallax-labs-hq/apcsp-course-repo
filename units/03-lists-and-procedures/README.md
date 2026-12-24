# Unit 3 · Developing with Abstraction Using Lists and Procedures

| | |
|---|---|
| **Grade band** | 9–12 (AP CSP, usually grade 9 or 10) |
| **Duration** | ~26 days (50-minute periods), December–January |
| **Learning objectives** | Students will be able to: <br>• store, change and traverse lists, including a linear search, and explain how lists manage complexity <br>• define and call procedures with parameters and return values, and explain how procedural abstraction manages complexity <br>• build programs with libraries and existing code, checking documentation, trustworthiness, licensing and compatibility, and testing what they reuse <br>• describe the parts of an AI application and call an AI through a classroom procedure, with input and output checks <br>• plan, build, test and document a program to the standard of the AI Create Project |
| **Materials** | Student devices; district-approved Python editor; district-provisioned coding assistant; the classroom `ask_ai()` module (see [Lab 3](labs/lab-03-calling-an-ai.md)); printed no-AI materials; [handouts](handouts/) |
| **Standards alignment** | College Board topics 3.1–3.3 (LOs 3.1.A–3.3.A); practices 1.A, 2.B, 2.C, 3.B, 3.C, 3.E, 3.F, 4.A, 4.B, 4.C, 5.B · AI targets [CSP-3](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-3--code-with-and-without-ai-cb), [CSP-5](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-5--privacy-when-using-ai-cb) (applied), [CSP-6](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-6--build-an-ai-application-cb) (introduced) |

## What this means for…

- **Students:** you learn the two big tools for managing complex programs, lists and procedures. You also learn to use code other people wrote, and you take a first look inside an AI app by building a small one around a classroom AI procedure.
- **Families:** your student starts building toward the AI Create Project. Any AI they connect to goes through a school-approved interface, and their programs never collect personal information.

## Lessons

| # | Lesson | CB topic (LOs) | Practices | AI targets | Days |
|---|---|---|---|---|---|
| 3.1 | [Lists](lesson-01-lists.md) | 3.1 (3.1.A, 3.1.B, 3.1.D) | 2.B, 3.B, 3.E | — | 3 |
| 3.2 | [Traversing lists and searching](lesson-02-traversing-lists.md) | 3.1 (3.1.C) | 2.B, 3.B | — | 3 |
| 3.3 | [Procedures and parameters](lesson-03-procedures-and-parameters.md) | 3.2 (3.2.A, 3.2.B) | 2.C, 3.C | — | 3 |
| 3.4 | [Return values and procedural abstraction](lesson-04-return-values-and-abstraction.md) | 3.2 (3.2.B, 3.2.C) | 2.C, 3.C, 3.E | — | 3 |
| 3.5 | [Using existing code and libraries](lesson-05-existing-code-and-libraries.md) | 3.3 (3.3.A) | 2.C, 3.F, 4.B, 4.C, 5.B | CSP-3 | 3 |

## Labs and projects

| Item | Covers | AI targets | Days |
|---|---|---|---|
| [Lab 3 · Calling an AI](labs/lab-03-calling-an-ai.md) | 3.2, 3.3; practices 2.C, 3.F, 4.C | CSP-6 (intro), CSP-5 (applied) | 3 |
| [Project · Practice project to AI Create Project standards](projects/practice-project.md) | 3.1–3.3 | CSP-3 (assessed); CSP-6 (practice) | 6 |
| [Team project · Lost and Found *(draft)*](projects/1-lost-and-found-student.md) | 3.1, 3.2 | — | 4 |
| [Team project · Guardrails *(draft)*](projects/2-guardrails-student.md) | 3.1–3.3, 1.3 | CSP-4, CSP-5, CSP-6 (practice) | 4 |
| Review and Unit 3 Progress Check | 3.1–3.3 | — | 2 |

Team projects marked *(draft)* are optional choices, not extra required days. Each one can stand in for lesson days; [pacing](../../course-guide/pacing.md#team-projects-for-teachers-to-choose-from-draft) shows which.

## Handouts

- [Python and exam pseudocode: lists](handouts/python-and-pseudocode-lists.md)
- [Checking a library before you use it](handouts/library-checklist.md)

## College Board resources

- **Topic questions:** use the AP Classroom topic questions for 3.1–3.3 as exit checks.
- **Progress Check:** give the Unit 3 Progress Check at the end of the unit.
- **AI labs:** check for an AP Classroom AI lab on building with AI or using an AI service as a library. If there is one, use it alongside Lab 3 or in its place.
- **AI Create Project:** once the official directions are published (spring 2027), align the practice project's milestones and written questions with them.

## AI in this unit

| AI type | Used in | No-AI alternative |
|---|---|---|
| Coding assistant (inside the approved editor) | Lesson 3.5; practice project | Printed AI suggestions to evaluate |
| Chat assistant or local model, reached through the classroom `ask_ai()` procedure | Lab 3; practice project (optional) | The mock `ask_ai()` module, which returns saved responses with no live AI |

## Responsible use

- **3.1–3.2:** a list of records about people is personal data. Programs in this unit use made-up records only.
- **3.5:** reused code and AI-suggested libraries can be untrustworthy. AI tools sometimes suggest packages that don't exist, or out-of-date ones. Check before installing anything.
- **Lab 3:** an AI app needs rules about what it will and won't do, and the person who builds it is responsible for testing those rules.

## Assessment

- **Formative:** exit checks every lesson; Lab 3 record.
- **Scored on the AI target rubrics:** [CSP-3](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-3--code-with-and-without-ai) in the practice project. CSP-6 is practiced here and assessed in the AI Create Project.
- **Summative:** the practice project and the Unit 3 Progress Check.

*The practice codes in this unit are our alignment; the College Board framework does not pair learning objectives with practices. Codes come from the fall 2027 preview framework (last verified 2026-12-06).*
