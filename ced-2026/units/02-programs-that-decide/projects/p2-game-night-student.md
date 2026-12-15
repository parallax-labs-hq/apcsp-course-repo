---
title: Game Night
subtitle: Project 2.2 · loops
stats: ["6 | class periods", "3 | games", "2 | kinds of loop", "1 | game night tournament"]
---

# Game Night

> **Your mission**
>
> Your team runs a **game night arcade**: three small text games (a number guesser, rock-paper-scissors best-of-N, and one of your own design) behind one menu, with scores. Then play a tournament against another team's arcade.
>
> Games are loops: play a turn, check who won, repeat until it's over.

## Briefing

1. Describe how you play rock-paper-scissors "best of 5" as steps. Which steps repeat, and when do they stop?
2. What makes a game feel unfair?

## Mission questions

1. When do you use a loop that repeats a **set number of times**, and when one that repeats **until a condition** is met?
2. How do you stop a loop from running forever?
3. How can a computer make choices that feel random?

## Learn it

- **Iteration** repeats code. `for round in range(5):` repeats 5 times. `while guess != secret:` repeats until the guess is right.
- **Infinite loops** happen when the condition never becomes false. Change the loop variable inside the loop, or `break` out.
- **Random values:** `import random`, then `random.randint(1, 100)` (both ends included) or `random.choice(["rock", "paper", "scissors"])`. Each run can give a different result, so test by setting a known value first.
- **Accumulators:** a variable that counts or totals, like `wins = wins + 1`.
- Official help: [for](https://docs.python.org/3/tutorial/controlflow.html#for-statements), [while](https://docs.python.org/3/reference/compound_stmts.html#while), [random](https://docs.python.org/3/library/random.html).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Write the rules of all 3 games as numbered steps. Assign one game per person (or pair). The lead builds the menu. | Steps on cards |
| 2–3 | Build the games. The number guesser counts guesses and gives "higher/lower" hints. Rock-paper-scissors plays best-of-N for any N the user picks. | Each game works alone |
| 4 | Menu loop: play again until the user quits; keep a total score across games | Whole arcade runs |
| 5 | Test plan: for each game, the normal case, the edge case (N = 1, guessing right first try) and bad input. **AI option:** ask the coding assistant to explain one error or suggest tests, then verify every suggestion by running it. | Tests recorded |
| 6 | Tournament against another team's arcade. Debrief. | Scores posted |

## Requirements

- At least one `for` loop and one `while` loop.
- At least 2 uses of `random`.
- A play-again menu loop and a running score.
- A test table, and `# AI-assisted:` comments for any AI help you kept.

## Create task connection

Your Create task algorithm must include **iteration**. Practice explaining one loop: what repeats, and what makes it stop.

## Debrief

1. Answer each mission question with evidence from your code.
2. Rewrite your guessing loop in exam pseudocode with `REPEAT UNTIL`. What changed about the condition?
3. **Impact:** many games use loops of rewards (loot boxes, streaks) to keep people playing. Is that a design choice developers are responsible for?

## Turn in

Arcade program, test table, AI-use log entries (if any), Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Iteration | No working loops | Loops work but can run forever or stop early | All requirements met | Loops handle every edge case cleanly |
| Randomness | None | Used once | Used in 2 or more places | Explains how they tested random code |
| Teamwork | One person built it | Uneven | Each game has an owner and a tester | Menu and games merged with no lost work |

## Standards

College Board topics 3.8 (iteration), 3.9 (developing algorithms), 3.15 (random values); practices 2, 4. AP Classroom topic questions: 3.8, 3.9, 3.15.

## Teacher notes

- Mini-lesson: trace a `while` loop in a table, then a `REPEAT UNTIL` in pseudocode; stress that REPEAT UNTIL stops when its condition is true.
- Sample arcade and Debrief guide: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/unit-2/).
