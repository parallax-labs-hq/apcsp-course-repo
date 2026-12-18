---
title: Impossible Requests
subtitle: Project 3.5 · limits of algorithms
stats: ["3 | class periods", "5 | client requests", "1 | heuristic", "1 | consulting report"]
---

# Impossible Requests

> **Your mission**
>
> Your team is a software consulting firm. Five clients send requests. Some are easy, some would take longer than the age of the universe, and one is impossible for any computer. Sort them, build a **heuristic** for the slow one, and write a consulting report that tells each client the truth.
>
> Knowing what computers can't do is as important as knowing what they can.

## Briefing

1. A delivery driver must visit 20 houses. How would you find the shortest route?
2. Can a program always tell whether another program will finish or run forever? Guess, then explain your guess.

## Mission questions

1. What makes a problem take an **unreasonable** amount of time as it grows?
2. What is a **heuristic**, and when is a "good enough" answer the right answer?
3. What is an **undecidable** problem?

## Learn it

- Some problems grow so fast (every possible order of 20 stops is about 2.4 × 10¹⁸ routes) that checking every option is unreasonable. A **heuristic** finds a good answer fast without guaranteeing the best, for example "always drive to the nearest unvisited house next".
- A **decision problem** has a yes-or-no answer. An **undecidable** problem is one no algorithm can always answer correctly for every input. The classic example: deciding for any program and input whether it will stop (the halting problem). Some inputs may be easy; no single algorithm handles them all.
- Official help: the [Python itertools.permutations](https://docs.python.org/3/library/itertools.html#itertools.permutations) docs show how quickly "every order" grows.

## The requests

1. A teacher wants to sort 300 test scores.
2. A coach wants the best order to visit 25 schools for scouting, shortest total distance.
3. A club wants to know if a list of 10,000 emails has duplicates.
4. A startup wants a tool that checks any app and promises it will never freeze.
5. A puzzle site wants to check whether a 4-digit lock code is correct.

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Sort the requests into reasonable, unreasonable (exact answer) and undecidable. Justify each. | Table with reasons |
| 2 | For request 2, code the nearest-neighbor heuristic on 8 made-up locations; compare with the exact best found by checking every order (8 is still small enough). | Both results printed |
| 3 | Write the consulting report: one paragraph per client. Debrief. | Report reviewed by another team |

## Debrief

1. Answer each mission question with evidence from your table and code.
2. How far was your heuristic from the best route? Would the client care?
3. **Impact:** if someone sells "software that guarantees no bugs", what should a buyer ask?

## Turn in

Classification table, heuristic code and comparison, consulting report, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Classification | 2 or fewer right | 3–4 right, weak reasons | All 5 right with reasons | Reasons use step counts (n log n, n!, halting) |
| Heuristic | Not working | Works, no comparison | Heuristic and exact both printed and compared | Explains when the heuristic does badly, or improves it |
| Consulting report | Missing | Jargon or wrong promises | Honest, plain answer to every client | Offers each client a practical alternative |

## Standards

College Board topics 3.17 (algorithmic efficiency), 3.18 (undecidable problems); practices 1, 5. AP Classroom topic questions: 3.17, 3.18.

## Teacher notes

- The classification answer key and sample code: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/#3.5).
