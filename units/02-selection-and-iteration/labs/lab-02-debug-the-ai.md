# Lab 2 · Debug the AI

| | |
|---|---|
| **Unit** | 2 · Building Solutions Using Selection and Iteration |
| **Duration** | 2 periods (after Lesson 2.6) |
| **CB topics / practices** | 2.6 (2.6.A, 2.6.B); practices 3.D, 3.F, 4.C |
| **AI targets** | [CSP-3](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-3--code-with-and-without-ai-cb) ([rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-3--code-with-and-without-ai)) |
| **AI type** | Coding assistant (district-provisioned, inside the approved editor) |
| **No-AI alternative** | The same lab using the printed "AI-written" code packet. No live AI is needed for Part A. |
| **College Board AI lab** | If an AP Classroom AI lab covers debugging or testing with AI (Topic 2.6), use it instead of this lab or alongside it |

## Goal

Students find and fix errors in AI-written code and AI-written test cases, then decide how much to trust an AI as a debugging partner.

## Safeguards

- Paste only the lab code or your own code into the coding assistant.
- If the assistant gives a fix you can't explain, don't use it.
- Log every AI use, and credit any AI-suggested fix you keep.

## Setup (teacher)

Prepare the **AI-written code packet**: three short programs produced by a coding assistant ahead of time, saved, with one planted or naturally occurring bug each.

1. **Movie ticket price:** a selection bug at a boundary (`>` where it should be `>=` for the age cutoff).
2. **Class average:** a loop bug (the average divides by the wrong count, or the loop skips the last value).
3. **Password strength checker:** a logic error in a compound condition (`or` where it should be `and`).

Prepare a set of **AI-written test cases** for program 1, including two with wrong expected outputs.

## Steps (student)

**Part A · Debug without AI (Day 1)**

1. For each program, read the purpose comment, then write 4 test cases (typical, boundary, invalid) **before** running anything.
2. Run your tests. Record which ones fail.
3. Find the bug by tracing or with print statements. Name the error type, fix it, and rerun your tests.

**Part B · Debug with AI (Day 2)**

4. Take one program you fixed. Undo your fix, then ask the coding assistant: "This program should [purpose]. It gives the wrong output for [your failing test]. What's wrong?"
5. Compare the AI's diagnosis and fix with yours. Were they the same? Better? Wrong?
6. **Check the AI's tests:** for program 1, work out each AI-written test's expected output by hand. Mark each test as correct or wrong.
7. **Decide:** for debugging, should a coder use AI as automation, augmentation or not at all? Give a reason based on the cost of a missed bug (from Lesson 1.5).

## Record

| Program | My tests (failed / total) | Error type | My fix | AI diagnosis correct? | AI fix correct? |
|---|---|---|---|---|---|

| AI test case | Expected output (AI) | Expected output (me) | Correct? |
|---|---|---|---|

## Debrief questions

1. Which bug would have been hardest to find without tests?
2. Did the AI find the bug faster than you? Did it ever "fix" something that wasn't broken?
3. What should you always do before trusting an AI fix?

## How you'll be scored

This lab is practice for the paired build project, where CSP-3 is scored. Your record sheets show how close you are. Full rubrics: [AI target rubrics](https://ai-ed.omegabluecs.com/rubrics-ap-csp/).

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Code with and without AI (CSP-3) | Relies on AI-generated code without testing it, or cannot complete the task without AI. | Completes the task with and without AI but misses errors in AI code or credits AI help incompletely. | Writes working code with and without AI, finds and fixes errors in AI-generated code and test cases, and documents and credits all AI help. | Explains when AI help sped the work up and when it slowed it down, and adjusts how they use it as a result. |
