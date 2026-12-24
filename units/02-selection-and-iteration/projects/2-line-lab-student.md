---
title: Line Lab (draft)
subtitle: Unit 2 team project · run a thousand nights before lunch
stats: ["4 | class periods", "3–4 | teammates", "1,000 | simulated nights", "3 | plans to compare"]
---

# Line Lab

> **Your mission**
>
> Write a **simulation** of a snack line, run it for a thousand pretend nights, and tell the owner which plan to pay for.
>
> You can't hire a second worker "just to see." You can try it in code for free.

> **Draft for review**
>
> This project is new for 2027–28 and may still change.

**The client:** Rosa Vance, owner of the Glitch & Grind gaming café in made-up Kestrel Bay, runs the snack stand during the Harbor Cup final. The two-hour rush is brutal, and people leave when the line passes 8. She has three plans:

| Plan | How it serves | Cost for the night |
|---|---|---|
| **A** | One counter: 1 customer every minute | $0 extra |
| **B** | Two counters: 2 customers every minute | $90 |
| **C** | One counter plus order-ahead: 3 customers every 2 minutes | $50 |

In any minute, 0, 1, 2 or 3 new customers join the line, each equally likely.

## Briefing

1. Think of a line you've waited in that suddenly got long. What changed?
2. On average, how many customers join each minute? Which plans can keep up?

## Mission questions

1. How do a **loop**, a **condition** and a **random number** work together to imitate something real?
2. Why run it **1,000 times** instead of once?
3. What did your simulation **leave out**, and could that change your advice?

## Learn it

- **A simulation** is a simple stand-in for something real. You choose what to keep and what to ignore.
- **Loop in a loop:** the inside loop is one night, minute by minute. The outside loop repeats the night.
- **Keep the biggest so far:** start `longest` at 0, and replace it whenever the line beats it.
- **Every other minute:** `minute % 2 == 0` is true on even minutes.
- **Check it with cases you can do by hand** before you trust it: nobody ever comes, or 3 people come every minute.
- Official help: [for and range](https://docs.python.org/3/tutorial/controlflow.html#for-statements), [random.randint](https://docs.python.org/3/library/random.html#random.randint).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | **Predict** which plan wins. Act out 10 minutes with a die (1 or 2 is nobody, 3 is one, 4 is two, 5 or 6 is three) and keep a trace table. | Trace table and prediction, dated |
| 2 | Code one night: 120 minutes, plan A. Print the longest line and how many are still waiting. | Passes both by-hand checks |
| 3 | Repeat for 1,000 nights. Report the average longest line, the worst night, and the percent of nights the line stayed at 8 or under. Run all three plans, 3 times each. | Results table |
| 4 | Write Rosa a half-page recommendation. Trade it with another team, who tries to poke a hole in it. Debrief. | Recommendation, with one reply to a critic |

Look hard at the Day 1 die rule. Is it the same as "0 to 3, equally likely"? If not, fix it before you roll.

> **AI use**
>
> Build the one-night version without AI. For Day 3, you may ask the coding assistant to help you repeat it for 1,000 nights. Rerun both by-hand checks on whatever it gives you, credit it and log it. **No-AI path:** write the outer loop yourselves; it's about six lines.

## Requirements

- A program with a loop inside a loop, selection and random numbers.
- A trace table for 10 minutes that matches what the code does.
- Two checks you can work out by hand, with the expected answers written first.
- Results for all three plans, each run at least 3 times.
- A recommendation that uses numbers **and** cost.

## Debrief

1. Answer each mission question with evidence from your runs.
2. Was your Day 1 prediction right? What did the simulation show that you didn't expect?
3. **Impact:** Rosa uses your simulation to decide who works on Saturday. Who is affected if it's wrong?
4. Your program remembers only one number, the longest line. What would you need to store to graph the line minute by minute?

## Turn in

- [ ] The program, trace table, checks and results table.
- [ ] The recommendation and your reply to the critic.
- [ ] Your own paragraph: change one number in the program, predict what will happen, run it and explain the result.
- [ ] The Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| The simulation | Doesn't run | Runs one night, or the line can go below zero | Runs 1,000 nights correctly for all three plans | Easy to change: one place for each setting, and a new plan tested |
| Checking it | No checks | Checked only by "it looks right" | Two by-hand cases with expected answers written first; trace table matches | Finds a mistake through a check, and explains it |
| The recommendation | An opinion | Uses numbers but ignores cost or bad nights | Weighs the typical night, the worst night and the cost, and says what the simulation left out | Shows how the advice would change if one assumption changed, with a run to prove it |
| Explaining your part (scored for each person) | Missing | Describes the code in general | Predicts, runs and explains a change to one number | Explains why the result varies between runs, and by how much |

## Standards

College Board topics 2.3, 2.4, 2.5, 2.6, with 1.7 (random numbers); practices 1.D, 2.A, 3.A, 3.F.

## Teacher notes

- **When:** after Lesson 2.5 Day 1. It can stand in for Lesson 2.4 Day 4 and Lesson 2.5 Day 2.
- **Setup:** one die per team.
- Give teams time with the Day 1 die question before you answer it. The key covers it.
- **Answer key, tested program and real results:** [instructor site](https://instructor.parallax-labs.org/apcsp/2027-28/#line-lab).
