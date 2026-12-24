---
title: Harbor Cup Kit (draft)
subtitle: Unit 1 team project · one program, four authors
stats: ["4 | class periods", "3–4 | teammates", "4 | tools, one program", "6 | tests or more"]
---

# Harbor Cup Kit

> **Your mission**
>
> Build **one program with four small tools** that helps a snack stand run on tournament day. Each teammate writes one tool alone, then the team joins them into one program that still works.
>
> Writing your own tool is the easy half. Making it live in the same file as three other people's code is the real job.

> **Draft for review**
>
> This project is new for 2027–28 and may still change.

**The client:** Rosa Vance owns Glitch & Grind, a gaming café in the made-up city of Kestrel Bay. On Saturday the café runs the snack stand at the Harbor Cup, the city's esports final at Pier 9 Arena. Mr. Gary Pendergast, a history teacher and loyal regular, offered to track everything on sticky notes. Rosa would like a program instead.

## Briefing

1. Two people each write half of a story without talking. What goes wrong when you join the halves?
2. What does `17 % 5` give you? Where might a snack stand need that?

## Mission questions

1. How does a variable's value change as a program runs, and what happens when two parts of a program use the **same variable name**?
2. When do you need `/`, `//` or `%`?
3. How can you test a tool that uses **random** numbers?

## Learn it

- **Order matters.** Python runs the file from top to bottom. A new assignment replaces the old value for good.
- **Whole boxes:** `30 // 12` is 2 full boxes and `30 % 12` is 6 left over. If you must *buy* enough boxes, you need to round up. Work out how.
- **Clock math:** change everything to minutes, add, then use `//` and `%` to change back.
- **Two digits:** `f"{5:02}"` gives `05`, so a clock shows 9:05 and not 9:5.
- **A naming contract** is a list the team agrees on *before* coding: every variable name, who owns it, and what it holds.
- Official help: [input and print](https://docs.python.org/3/tutorial/inputoutput.html), [strings](https://docs.python.org/3/tutorial/introduction.html#text), [random](https://docs.python.org/3/library/random.html).

## The four tools

| Tool | Asks for | Shows |
|---|---|---|
| **Badge maker** | A nickname and a team name | A badge with a code: the first 3 letters of the team in capitals, a dash and a random number from 100 to 999 |
| **Snack order** | Players, and snacks for each one | How many boxes of 12 to buy, and how many snacks are left over |
| **Match clock** | Start time, number of matches, minutes per match | The time the last match ends, even past midnight |
| **Raffle** | How many tickets were sold | One winning ticket number, fair to every ticket |

Team of three? Share the raffle.

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Plan: pick owners, write the naming contract, and write the test table with **expected answers worked out by hand** | Another team can read your contract |
| 2 | Build your own tool in its own file. Trade with a teammate, who runs your tests. | Each tool passes alone |
| 3 | Join the tools, one at a time. Rerun **every** test after each one. Add a summary that uses a value from every tool. | Join log: what broke, and why |
| 4 | A classmate from another team plays Rosa. Fix what confused them. Debrief. | Final program |

> **AI use**
>
> Tools 1 to 4 are written **without AI**. After Day 3, you may ask the coding assistant to review the joined program. Check each suggestion, credit any line you keep with `# AI-assisted:`, and log it. **No-AI path:** ask another team for the review instead.

## Requirements

- Four tools and a summary in one program that runs from top to bottom.
- A naming contract, followed in the code.
- A test table with at least 6 tests, including an exact box, one over a box, and a time past midnight.
- A join log with at least one problem you hit, or proof that you looked for one.

## Debrief

1. Answer each mission question with evidence from your program.
2. Suppose the snack tool and the clock tool both use a variable called `total`. What would the summary print? Try it, then explain it.
3. **Impact:** what would you change so the kit works for someone who doesn't read English well, or can't see the screen?
4. Right now your program assumes people type sensible things. What would it need to be able to do to say "that's not a number, try again"?

## Turn in

- [ ] The joined program, with a comment naming each tool's author.
- [ ] The naming contract, test table and join log.
- [ ] Your own half page: how **your** tool works line by line, and one thing a teammate's tool taught you.
- [ ] The Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| The program | Tools missing, or the joined program doesn't run | Runs, but a tool gives wrong answers or the summary skips a tool | All four tools and the summary give correct answers | Also correct at the edges: exact boxes, past midnight, a two-letter team name |
| Joining the code | Tools were never joined | Joined, but names clash or the contract wasn't followed | Contract written first and followed; join log explains a real problem or a real search for one | Predicts what a name clash would do, tests it and explains the result |
| Testing | No test table | Fewer than 6 tests, or expected answers copied from the program | 6 or more tests with expected answers worked out by hand first | Also tests the random tools for range, with many runs |
| Explaining your part (scored for each person) | Missing | Says what the tool does, not how | Explains each line, including the math | Explains another teammate's tool just as clearly |

## Standards

College Board topics 1.1, 1.2, 1.5, 1.6, 1.7; practices 1.D, 2.A, 3.A, 3.F, 4.C.

## Teacher notes

- **When:** after Lesson 1.9 Day 2. It can stand in for Day 3 of Lessons 1.8 and 1.9 (credit and log any AI review the same way).
- **Setup:** none beyond the editor. Give each team one shared folder.
- No `if`, loops or `def` yet, on purpose. Debrief question 4 opens the door to Unit 2.
- **Answer key, tested program and samples at each level:** [instructor site](https://instructor.parallax-labs.org/apcsp/2027-28/#harbor-cup-kit).
