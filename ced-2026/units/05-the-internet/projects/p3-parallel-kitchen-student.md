---
title: Parallel Kitchen
subtitle: Project 5.3 · parallel and distributed computing
stats: ["3 | class periods", "1 | sandwich assembly line", "1 | speedup calculation per run", "1 | chart"]
---

# Parallel Kitchen

> **Your mission**
>
> Run a paper "kitchen" that fills 20 orders: one cook working alone, then a crew splitting the work, then several kitchens sharing orders. Time every run, calculate the **speedup**, and find the step that keeps the crew from going faster.
>
> Your phone has several processor cores and the cloud has millions. This is how they share work.

## Briefing

1. If one person takes 20 minutes to fold 100 flyers, how long would 4 people take? Is it always that simple?
2. What slows a group project down even when everyone works hard?

## Mission questions

1. How do **sequential**, **parallel** and **distributed** computing differ?
2. How do you calculate **speedup**, and why does it stop growing as you add workers?
3. When is distributed computing the only option?

## Learn it

- **Sequential:** one step at a time. **Parallel:** a program is split so parts run at the same time on several processors. **Distributed:** many computers work on a problem together.
- Time for a parallel solution = time of the sequential part + the **longest** of the parallel parts.
- **Speedup** = sequential time ÷ parallel time.
- Some steps must wait for others, so adding workers eventually stops helping.
- Distributed computing handles problems too big for one computer (weather models, search engines) or too slow.

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Run the kitchen: each "order" is 4 paper steps (cut, fill, fold, label). Time 1 cook, then 2, 4 and 6 with a split you design. | Times recorded |
| 2 | Calculate speedup for each run; find the bottleneck step; redesign and rerun | Speedup table |
| 3 | Chart speedup vs crew size; solve 3 exam-style timing problems on paper (sequential part + longest parallel part). Debrief. | Chart and answers |

## Debrief

1. Answer each mission question with evidence from your times and chart.
2. Where in a real program would the "fold" bottleneck show up?
3. **Impact:** volunteer computing lets home computers help science projects. What should a volunteer check before joining?

## Turn in

Timing table, speedup chart, worked problems, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Timing and speedup | Missing | Times recorded, speedup wrong (crew ÷ sequential) | Correct speedups for every run | Explains why speedup flattens, with numbers |
| Bottleneck | Not found | Named without evidence | Found from times and fixed in a redesign | Predicts the redesign's time before running it |
| Timing problems | 0–1 right | 2 right | All 3 right with work shown | Explains the limit in problem 3 |

## Standards

College Board topic 4.3 (parallel and distributed computing); practices 1, 4. AP Classroom topic questions: 4.3.

## Teacher notes

- Answer key for the timing problems: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/#5.3).
