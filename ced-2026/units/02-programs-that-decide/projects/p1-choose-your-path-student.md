---
title: Choose Your Path
subtitle: Project 2.1 · selection
stats: ["6 | class periods", "8 | endings or more", "3 | levels of nesting", "1 | decision map"]
---

# Choose Your Path

> **Your mission**
>
> Build a **choose-your-path adventure** where the reader's choices, and things they collect along the way, decide how the story ends. Map every path first, then prove every ending can be reached.
>
> Every app that reacts to you, from a game to a bank's fraud check, is built from the same parts: true-or-false tests and branches.

## Briefing

1. Describe a decision you made today as "if ... then ..., otherwise ...".
2. Is "it's raining and I have no umbrella" true right now? What would make it false?

## Mission questions

1. How do **Boolean expressions** and **conditionals** let a program choose what to do?
2. When do you need a **nested** conditional instead of a chain of `elif`?
3. How do you prove every path through a program works?

## Learn it

- **Boolean values** are `True` or `False`. **Relational operators** compare: `==`, `!=`, `<`, `>`, `<=`, `>=`. **Logical operators** combine: `and` (both true), `or` (at least one true), `not` (flips it).
- **Selection:** `if`, `elif`, `else` choose which code runs. Only one branch of an `if/elif/else` chain runs.
- **Nested conditionals** put an `if` inside another `if`: *if you're in the cave, then if you have the torch...*
- **Flags:** a variable such as `has_key = False` remembers something for a later decision.
- Official help: [if statements](https://docs.python.org/3/tutorial/controlflow.html#if-statements), [Boolean operations](https://docs.python.org/3/library/stdtypes.html#boolean-operations-and-or-not).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Story pitch and a **decision map** (a flowchart) with at least 8 endings. Split the map: each teammate owns a branch. | Map on the board |
| 2–3 | Build branches. Each branch uses at least one compound condition (`and`, `or`, `not`) | Each owner tests their branch |
| 4 | Merge branches. Add 2 flags that change a later choice (an item, a health score) | Whole story runs |
| 5 | **Path test:** a table listing the inputs that reach every ending. Another team tries to find a path that crashes or dead-ends. | Every ending reached |
| 6 | Fix, polish, Debrief | Peer team signs off |

## Requirements

- 8 or more endings; at least 3 levels of nesting somewhere.
- At least 3 compound conditions and 2 flag variables.
- Handles input it didn't expect (a typo shouldn't crash the story).
- The decision map and path-test table.

## Create task connection

Your Create task algorithm must include **selection**. Practice explaining one branch: what condition it checks, and what happens when it is true and when it is false.

## Debrief

1. Answer each mission question with evidence from your map and path test.
2. Write one of your conditions in the exam pseudocode (see the [pseudocode handout](../handouts/python-and-exam-pseudocode.md)).
3. **Impact:** apps make if-then decisions about people: loan approval, school admissions, content filters. Who should write those conditions, and who should check them?

## Turn in

Decision map, program, path-test table, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Selection | Simple `if` only | Some nesting or compound conditions | All requirements met | Clean logic with no unreachable branches |
| Testing | None | Some endings tested | Every ending reached in the path test | Found and fixed an unreachable or broken path |
| Teamwork | One person built it | Uneven | Each teammate owns and tests a branch | Branches merged with no lost work |

## Standards

College Board topics 3.5 (Boolean expressions), 3.6 (conditionals), 3.7 (nested conditionals); practices 2, 4. AP Classroom topic questions: 3.5, 3.6, 3.7.

## Teacher notes

- Mini-lesson: truth tables for `and`/`or`/`not`; then trace a nested conditional written in exam pseudocode.
- Sample adventure and Debrief guide: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/unit-2/).
