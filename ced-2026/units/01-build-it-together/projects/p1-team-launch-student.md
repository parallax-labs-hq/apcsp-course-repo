---
title: Team Launch
subtitle: Project 1.1 · team build
stats: ["4 | class periods", "3–4 | people per team", "1 | team charter", "1 | program per person, merged into one"]
---

# Team Launch

> **Your mission**
>
> Form a software team, agree how you will work, and ship your first Python program together: a **team profile card** that asks each teammate questions and prints a card for each one.
>
> Every project this year is a team project. This one sets up the habits the rest depend on.

## Briefing

Answer on your own before you meet your team:

1. Think of a time a group project went badly. What exactly went wrong?
2. An app on your phone asks you questions and shows you something back. What are its **inputs** and **outputs**?

## Mission questions

Your team answers these by the end, with evidence from your work:

1. Why do teams with different backgrounds and skills build better programs?
2. What is a program's **purpose**, and how do inputs and outputs serve it?
3. How do variables let one program work for every teammate instead of just one?

## Team setup

| Role | Job | Rotates |
|---|---|---|
| **Lead** | Runs the Kanban board and the 3-minute stand-up at the start of class | Every project |
| **Driver** | Types while pair programming | Every 15 minutes |
| **Navigator** | Reads ahead, spots mistakes, checks the plan | Every 15 minutes |
| **Tester** | Tries to break the code and writes down what happened | Every project |

**Stand-up, every class:** each person says what they did, what they'll do today, and what's blocking them.

## Learn it

- **Program purpose:** why the program exists: the problem it solves or the joy it brings. **Inputs** are data sent to the program (typing, clicks, sensors, files). **Outputs** are what it produces (text, pictures, sound).
- **Variables** hold values your program can change. In Python, `name = input("Your name? ")` stores what the user types in `name`.
- **Strings** are text. Join them with `+` or an f-string: `f"Hi, {name}!"`. `len(name)` counts characters; `name.upper()` makes capitals; `name[0]` is the first character.
- Official help: [Python tutorial: an informal introduction](https://docs.python.org/3/tutorial/introduction.html), [input()](https://docs.python.org/3/library/functions.html#input), [string methods](https://docs.python.org/3/library/stdtypes.html#string-methods).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Write your **team charter**: team name, how you decide, how you handle a missed deadline, how everyone gets heard. Set up your Kanban board. | Every teammate signs the charter |
| 2 | Each person writes a program that asks 4 questions (one must be a number) and prints a profile card | It runs with no errors |
| 3 | Merge: agree on one card design and one set of questions; combine the best parts into one program | Tester runs it for every teammate |
| 4 | Add a "fun fact" line that uses string operations (initials, name length, a shout in capitals). Debrief. | Peer team runs your program |

## Requirements

- At least 4 inputs, stored in variables, one of them converted with `int()`.
- At least 2 string operations (concatenation or an f-string, plus a slice, `len()`, `.upper()` or similar).
- Output: a neat card, one per run.
- A comment at the top with the program's purpose and the team's names (first names only).

> **Heads up:** use nicknames or first names only. No birthdays, addresses or phone numbers in your program, ever.

## Create task connection

The Create task asks you to explain your program's **purpose**, its **input** and its **output**. Practice now: write one sentence for each about your profile card.

## Debrief

1. Answer each mission question with evidence from your charter and your code.
2. What did a teammate catch that you would have missed? (1.1 collaboration)
3. **Impact:** apps that collect profiles, like social media sign-ups, ask far more than 4 questions. Who benefits from that data, and who might be harmed?

## Turn in

- The team charter (photo or document) and a screenshot of your board.
- Your merged program.
- Your Debrief answers (each person writes their own).

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Program | Doesn't run | Runs; some requirements missing | Meets every requirement | Handles odd input, such as an empty answer |
| Teamwork | No charter or board | Charter, board not used | Charter signed, board kept up each day | Team resolved a real problem using its charter |
| Debrief | Missing | Answers without evidence | Every answer uses evidence | Connects to real apps beyond the project |

## Standards

College Board topics 1.1 (collaboration), 3.1 (variables and assignments), 3.4 (strings); practices 1 (computational solution design), 2 (algorithms and program development). Check yourself with the AP Classroom topic questions for 1.1, 3.1 and 3.4.

## Teacher notes

- Mini-lesson (20 min): input, variables, print, f-strings. Model a profile card for yourself live, including a typo error and fixing it.
- Form teams of 3–4 by mixing experience levels. With 5 to 8 students total, run two teams that review each other on day 4.
- Debrief answer guide and a sample program: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/unit-1/).
