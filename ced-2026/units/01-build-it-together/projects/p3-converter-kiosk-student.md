---
title: Unit Converter Kiosk
subtitle: Project 1.3 · math in code
stats: ["5 | class periods", "4 | conversions or more", "8 | test cases or more", "1 | kiosk client"]
---

# Unit Converter Kiosk

> **Your mission**
>
> A client (your school's science department, a cooking class or a coach) wants a **converter kiosk**: a program that converts measurements they use every day. Build it with correct math, test it hard, and prove its answers are right.
>
> When code does math, a small mistake can produce a confident wrong answer. Your job is to make sure it doesn't.

## Briefing

1. How many minutes are in 3.5 hours? Write the steps you used.
2. Why might a computer give 0.30000000000000004 for 0.1 + 0.2?

## Mission questions

1. How do arithmetic operators and the order of operations work in code?
2. How can a program's output look right and still be wrong?
3. What test cases prove a calculation is correct?

## Learn it

- **Operators:** `+ - * /`, `//` (whole-number division), `%` (remainder, also called MOD), `**` (power). Python follows the usual order of operations; use parentheses to be clear.
- `%` is handy: `125 % 60` is 5, so 125 minutes is 2 hours and 5 minutes (`125 // 60` is 2).
- **Rounding:** `round(x, 2)`. Computers store some decimals approximately, so print rounded values.
- **Converting input:** `float(input("Inches? "))` turns typed text into a number. If the user types a word, the program crashes with a runtime error. You'll fix that in the Bug Bounty.
- **The exam's pseudocode** writes remainder as `MOD` and assignment as an arrow (←). See the [official reference sheet](https://apcentral.collegeboard.org/pdf/ap-csp-student-task-directions.pdf) and compare with Python.
- Official help: [Python numbers](https://docs.python.org/3/tutorial/introduction.html#numbers), [round()](https://docs.python.org/3/library/functions.html#round).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Meet your client (a teacher or a teammate playing one). List the 4 conversions they need, with the formula for each from a trustworthy source. | Client approves the list |
| 2 | Write the **test plan first**: 2 tests per conversion, worked out by hand or with a calculator, including one awkward value (0, a decimal, a big number) | 8 or more tests |
| 3 | Build: a menu that asks which conversion, then the value, then prints the answer with units | Each conversion passes its tests |
| 4 | Add one conversion that uses `//` and `%` (for example minutes to hours and minutes, or inches to feet and inches) | Tests pass |
| 5 | Client demo, fixes, Debrief | Client signs off |

## Requirements

- A menu with 4 or more conversions, chosen by typed number or name.
- At least one use each of `*` or `/`, `//` and `%`.
- Answers rounded sensibly, with units.
- A test table: input, expected output, actual output, pass or fail.

## Create task connection

The Create task written response asks how you tested your program. Your test table is exactly that kind of evidence. Practice describing one test: the input, what you expected, and what it showed.

## Debrief

1. Answer each mission question with evidence from your test table.
2. Which test caught a real bug?
3. **Impact:** in 1999 a spacecraft was lost partly because two teams used different units. What does that say about testing and teamwork?

## Turn in

Program, test table, client sign-off, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Correct math | Wrong answers | Some conversions wrong | All conversions right and rounded | Handles negative or zero input sensibly |
| Testing | No test plan | Tests written after coding | Test plan written first; 8+ tests run | Tests caught and fixed a real bug |
| Client | Not consulted | Consulted once | List approved and demo signed off | Client asked for a change and got it |

## Standards

College Board topics 1.3 (design and development), 1.4 (identifying and correcting errors), 3.3 (mathematical expressions); practices 2, 4. AP Classroom topic questions: 3.3.

## Teacher notes

- Mini-lesson: `//` and `%` with clock arithmetic. Then trace one exam-style pseudocode expression with MOD.
- Answer key for the test values and a sample kiosk: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/unit-1/).
