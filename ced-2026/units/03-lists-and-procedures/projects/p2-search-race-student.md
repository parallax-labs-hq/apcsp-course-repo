---
title: Search Race
subtitle: Project 3.2 · searching and efficiency
stats: ["5 | class periods", "2 | search algorithms", "1,000,000 | items in the biggest test", "1 | efficiency graph"]
---

# Search Race

> **Your mission**
>
> Race two search algorithms. First by hand with a deck of numbered cards, then in code on lists of up to a million items. Count the steps each one takes, graph the results, and explain when the faster one can and can't be used.
>
> Searching is everywhere: contacts, maps, game servers. Choosing the right algorithm is the difference between instant and unusable.

## Briefing

1. How do you find a word in a printed dictionary? Why don't you start at page 1?
2. If you had to guess a number from 1 to 1,000 with "higher or lower" hints, how many guesses would you need at most?

## Mission questions

1. How do **linear search** and **binary search** work, and what does binary search need first?
2. How does the number of steps grow as the list grows, for each one?
3. What makes an algorithm run in a **reasonable** or an **unreasonable** amount of time?

## Learn it

- **Linear search** checks items one by one. On a list of n items it may take n steps.
- **Binary search** only works on a **sorted** list. It checks the middle, then throws away the half that can't contain the target. Each step halves what's left, so a million items take about 20 steps.
- **Efficiency** describes how the work grows with the input size. Algorithms whose steps grow like n, n² or n³ (polynomial) run in reasonable time; ones that grow like 2ⁿ or faster usually don't, except for tiny inputs.
- Count steps by adding a counter inside the loop.
- Official help: [range](https://docs.python.org/3/library/stdtypes.html#range), [time](https://docs.python.org/3/library/time.html#time.perf_counter) for timing.

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Unplugged: one person hides a number card in a shuffled row of 32; another searches card by card. Then sort the row and search by halves. Record the steps. | Steps recorded |
| 2 | Code linear search with a step counter | Works on found and not-found targets |
| 3 | Code binary search with a step counter | Works on found and not-found targets |
| 4 | Race: lists of 10, 100, 1,000 … 1,000,000 items. Record the worst-case steps for each. Graph them. | Table and graph |
| 5 | Explain: when you can't use binary search, and what sorting costs. Debrief. | Peer team review |

## Requirements

- Both searches, each with a step counter and tested on found and missing targets.
- A table and graph of steps vs list size.
- A written comparison using the words reasonable, unreasonable and sorted.

## Debrief

1. Answer each mission question with evidence from your graph.
2. For a list of 2,000,000 items, predict the worst-case steps for each search before you run it. Were you close?
3. **Impact:** faster algorithms use less energy in data centers. Who benefits when an app gets 100× faster?

## Turn in

Code, table, graph, comparison, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Algorithms | One works | Both work on some cases | Both correct, with counters | Explains every line of binary search |
| Evidence | None | Table only | Table and graph | Predicts unseen sizes accurately |
| Explanation | Missing | Describes without reasons | Uses sorted, reasonable and unreasonable correctly | Connects to real systems |

## Standards

College Board topics 3.11 (binary search), 3.17 (algorithmic efficiency); practices 1, 4. AP Classroom topic questions: 3.11, 3.17.

## Teacher notes

- Numbered index cards for day 1. Sample code and expected step counts: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/unit-3/).
