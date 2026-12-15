---
title: Bug Bounty
subtitle: Project 1.4 · find and fix
stats: ["4 | class periods", "3 | kinds of error", "2 | teams swap code", "1 | bug report per bug"]
---

# Bug Bounty

> **Your mission**
>
> Your team hides bugs in a working program, then swaps with another team. Each team hunts the other's bugs, writes a professional **bug report** for each one, and fixes it.
>
> Every programmer writes bugs. Good teams find them fast because they know where to look.

## Briefing

1. When something on your device stops working, what do you try first, and why?
2. A program runs but prints the wrong total. Is that the same kind of problem as a program that won't start?

## Mission questions

1. What are **syntax**, **runtime** and **logic** errors, and how do you find each?
2. Which debugging methods work best: reading, tracing by hand, adding print statements, or tests?
3. How do test cases help you find a bug before a user does?

## Learn it

- **Syntax error:** the code breaks the language's rules (a missing quote or colon). Python won't run it.
- **Runtime error:** the code runs, then crashes (dividing by zero, `int("abc")`).
- **Logic error:** the code runs but gives the wrong result (adding instead of multiplying, wrong order of steps).
- **Overflow and round-off:** numbers stored in a fixed number of bits can't hold every value. Python's whole numbers grow as needed, but decimals are approximate. You'll see why in Unit 4.
- **Ways to find bugs:** read the error message (line number!), trace the code by hand with a table of variable values, add `print()` lines to see values, and run test cases.
- **Bug report:** what you did, what you expected, what happened, where the bug is, and the fix.
- Official help: [Python errors and exceptions](https://docs.python.org/3/tutorial/errors.html).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Pick your Story Machine or Converter Kiosk. Make a copy and plant **5 bugs**: at least one of each kind. Keep a secret answer list. | The instructor or another team's lead holds your list |
| 2 | Swap. Write tests first, then hunt. File a bug report for each bug you find. | Reports in your shared doc |
| 3 | Fix every bug you found. Then try to make the program crash with odd input and report anything new. | Fixed program passes your tests |
| 4 | Reveal: compare reports with the planted list. Did you find bugs the other team didn't plant? Debrief. | Both teams agree on the score |

## Requirements

- 5 planted bugs (1 or more syntax, runtime and logic).
- A bug report for every bug found, using the format above.
- A hand trace table for at least one logic bug.

## Create task connection

The written response asks about errors and testing in your own program. Bug reports are practice for describing a bug, how you found it and how you fixed it.

## Debrief

1. Answer each mission question with evidence from your bug reports.
2. Which bug took longest to find, and which method finally found it?
3. **Impact:** when a bug reaches millions of users (a banking app, a car's software), who is responsible?

## Turn in

Bug reports, the trace table, the fixed program, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Finding bugs | 0–1 found | 2–3 found | 4–5 found and reported | Found a bug that wasn't planted |
| Bug reports | Missing | Missing parts | Every report complete and clear | Another team could fix it from the report alone |
| Error types | Not named | Some wrong | All named correctly | Explains why each type needs a different method |

## Standards

College Board topic 1.4 (identifying and correcting errors), with 3.3 and 3.4; practice 4 (code analysis). AP Classroom topic questions: 1.4.

## Teacher notes

- Hold every team's secret bug list. Score finding, not planting.
- Bug report template and a worked example: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/unit-1/).
