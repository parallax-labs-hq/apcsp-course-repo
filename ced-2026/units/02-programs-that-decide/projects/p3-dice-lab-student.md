---
title: Dice Lab
subtitle: Project 2.3 · simulation
stats: ["5 | class periods", "10,000 | simulated rolls or more", "1 | real-world question", "1 | lab report"]
---

# Dice Lab

> **Your mission**
>
> Is a game fair? A game company says its new dice game gives every player the same chance to win. Your team tests the claim twice: with **real dice**, then with a **simulation** that plays thousands of games in seconds. Then use a simulation to answer a question of your own.
>
> Scientists, engineers and game designers use simulations when the real thing is too slow, too expensive or too dangerous to try.

## Briefing

1. Roll two dice. Which total do you think comes up most often? Why?
2. Weather apps say "70% chance of rain". How do you think they get that number?

## Mission questions

1. How does a **simulation** use random numbers to model the real world?
2. Why do more trials give more trustworthy results?
3. What can a simulation **not** tell you, and where do its assumptions come from?

## Learn it

- A **simulation** is a simplified model of something real. It leaves details out (abstraction) and can be wrong if those details matter.
- **Random trials:** roll a die with `random.randint(1, 6)`; repeat with a loop; count outcomes with variables or a dictionary.
- **Frequency:** count ÷ number of trials. With a few trials results jump around; with thousands they settle near the true chance.
- Simulations can include **bias** if their assumptions are wrong, for example assuming every die is perfectly fair.
- Official help: [random](https://docs.python.org/3/library/random.html).

## The game

Players roll two dice. **Player A** wins on a total of 2, 3, 4, 10, 11 or 12. **Player B** wins on 5, 6, 8 or 9. On a 7, nobody wins and they roll again. Is it fair?

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Play 50 real games and record results. Predict: fair or not? | Data table |
| 2 | Simulate one game, then 100, then 10,000. Count each winner. | Counts printed |
| 3 | Compare: real vs simulated vs your prediction. Work out the true chances by listing all 36 dice combinations. | All three in one table |
| 4 | Your own question: pick something to simulate (a free-throw streak, a line at the cafeteria, a spinner game). Write the assumptions first. | Assumptions approved |
| 5 | Run it, write a one-page lab report, Debrief | Report done |

## Requirements

- A simulation with a loop of 10,000 or more trials and counts for every outcome.
- A comparison table: real, simulated, exact.
- A second simulation with written assumptions.
- A lab report: question, assumptions, method, results, limits.

## Create task connection

The Create task asks you to explain how your algorithm works and what happens when inputs change. Practice: explain how changing the number of trials changes your output.

## Debrief

1. Answer each mission question with evidence from your results.
2. Name one assumption in your second simulation. How would the answer change if it were wrong?
3. **Impact:** simulations are used to plan hospitals, traffic and climate policy. Who should check that the assumptions are fair?

## Turn in

Code for both simulations, comparison table, lab report, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Simulation | Doesn't run | Runs, too few trials or missing counts | 10,000+ trials, every outcome counted | Simulates several versions of the rules to find a fair one |
| Analysis | No comparison | Comparison without explanation | Explains differences between real, simulated and exact | Explains how trial count affects error |
| Assumptions | None stated | Stated vaguely | Clear assumptions and limits | Tested what happens when an assumption changes |

## Standards

College Board topics 3.15 (random values), 3.16 (simulations); practices 2, 5. AP Classroom topic questions: 3.15, 3.16.

## Teacher notes

- Bring physical dice. The exact answer (the game is not fair) and sample code: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/unit-2/).
