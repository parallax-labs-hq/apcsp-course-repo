---
title: Team Toolkit
subtitle: Project 3.4 · procedures and libraries
stats: ["5 | class periods", "6 | procedures or more", "1 | library another team uses", "1 | API doc"]
---

# Team Toolkit

> **Your mission**
>
> Build a **library** of procedures other programmers can use without reading your code: text tools, list tools and number tools, each with a clear description (an **API doc**). Then trade libraries with another team and build a small app using only their library and its docs.
>
> Real programs stand on libraries other people wrote. Writing one teaches you what makes a procedure easy to trust.

## Briefing

1. You've already used procedures you didn't write: `print()`, `len()`, `random.randint()`. What did you need to know to use them, and what didn't you need to know?
2. Have you ever followed instructions that were missing a step? What happened?

## Mission questions

1. How do **parameters** and **return values** make one procedure useful in many situations?
2. How does **procedural abstraction** let someone use a procedure without knowing how it works inside?
3. What makes a library and its documentation trustworthy?

## Learn it

- A **procedure** (function) is a named group of steps: `def average(numbers):`. **Parameters** are its inputs; **arguments** are the values you pass when you call it. `return` sends a result back.
- **Procedural abstraction:** callers only need the name, what goes in and what comes out. You can change the inside later without breaking callers, as long as that contract holds.
- A **library** is a file of procedures. Save yours as `toolkit.py`, then `import toolkit` and call `toolkit.average([3, 4, 5])`.
- An **API doc** lists each procedure: name, parameters, what it returns, an example, and what happens with bad input. Python calls this a docstring.
- Official help: [defining functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions), [modules](https://docs.python.org/3/tutorial/modules.html), [docstrings](https://peps.python.org/pep-0257/).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Pick 6+ procedures (for example: `count_vowels(text)`, `title_case(text)`, `largest(numbers)`, `average(numbers)`, `only_matching(items, word)`, `random_pick(items, n)`). Write each contract and API doc entry **before** coding. | Docs reviewed by a teammate |
| 2–3 | Build and test each procedure; at least one must use a list parameter and a loop, and one must call another of your procedures | Tests pass |
| 4 | Trade: build a small app with the other team's library using **only its docs**. Log every place the docs confused you. | App runs |
| 5 | Feedback swap, fix your docs, Debrief | Other team signs off your docs |

## Requirements

- 6+ procedures with parameters; 4+ return values; each with a docstring.
- At least one procedure with a list parameter that uses a loop and a condition (this is Create-task shaped).
- A test for each procedure.
- An app built from another team's library, and a feedback note for them.

**AI option:** you may ask the coding assistant to explain a Python library's official docs. Check what it says against the docs, and credit it.

## Create task connection

Your Create task needs a **student-developed procedure with at least one parameter** that changes what it does, containing an algorithm with **sequencing, selection and iteration**, and a call to it. Mark the toolkit procedure that already meets all of that.

## Debrief

1. Answer each mission question with evidence from your library and the trade.
2. What did the other team's confusion teach you about your docs?
3. **Impact:** open-source libraries are often maintained by volunteers but used by huge companies. Who should pay to keep them safe?

## Turn in

`toolkit.py`, API doc, tests, the app you built from their library, feedback notes, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Procedures | Few or broken | Work but no parameters or returns | All requirements met | Procedures reuse each other cleanly |
| Documentation | None | Partial | Another team used it with few questions | Another team used it with none |
| Using a library | Not done | Used with help | Built from docs alone | Found and reported a real bug in their library |

## Standards

College Board topics 3.12 (calling procedures), 3.13 (developing procedures), 3.14 (libraries); practices 2, 3. AP Classroom topic questions: 3.12, 3.13, 3.14.

## Teacher notes

- Sample toolkit with docs and tests: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/unit-3/).
