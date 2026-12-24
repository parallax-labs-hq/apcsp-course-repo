---
title: Lantern Code (draft)
subtitle: Unit 1 team project · bits you can see across a room
stats: ["3 | class periods", "3–4 | teammates", "16 | messages in 4 bits", "1 | light"]
---

# Lantern Code

> **Your mission**
>
> Invent a **code made of light flashes** that lets a ferry talk to a dock with no radio and no Internet. Then send real messages across the room to a team that has only your code book.
>
> Bits don't mean anything by themselves. They mean what both sides agreed they mean.

> **Draft for review**
>
> This project is new for 2027–28 and may still change.

**The client:** the Old Ferry Terminal in Kestrel Bay, a made-up harbor city. In thick fog the radios fail, so the crew wants a backup signal. Ms. Zara Quill, an engineering teacher who loves technology a little too much, proposed a 40-page light language with 900 messages. The crew asked for one card they can use with cold hands.

## Briefing

1. How many different signals can you send with one light that is either on or off? With two flashes in a row?
2. Your friend writes `101`. How do you know if it means "one hundred one" or five?

## Mission questions

1. How do bits stand for **numbers**, and how can the same bits stand for a **message**?
2. How many messages fit in a fixed number of bits, and what does one more bit buy you?
3. What goes wrong when a system **runs out of bits**, or stores a number that bits can't hold exactly?

## Learn it

- With *n* bits you get 2ⁿ patterns. Python writes that as `2 ** n`.
- **Number to bits:** `format(11, "04b")` gives `1011`, always 4 digits long. **Bits to number:** `int("1011", 2)` gives `11`.
- **Fixed length matters.** If every pattern has the same length, the receiver knows where one message ends and the next begins.
- **Overflow** is what happens when a counter needs more bits than it has. **Round-off** is what happens when a decimal can't be stored exactly.
- **A check bit** is one extra bit that helps the receiver notice a mistake. One way: choose it so the total number of 1s is always even.
- Official help: [format()](https://docs.python.org/3/library/functions.html#format), [int()](https://docs.python.org/3/library/functions.html#int), [why decimals round off](https://docs.python.org/3/tutorial/floatingpoint.html).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Pick the 10 messages the crew needs most. Decide how many bits, how long a flash lasts, and how a message starts. Write the one-page code book. | Someone outside your team can read it |
| 2 | Write a short Python helper that turns a message number into flashes and back. Practice, then send 5 messages to another team that has **only your code book**. Record every flash they wrote down. | Send log: sent, received, right or wrong |
| 3 | Add a check bit and send 5 more, with one flash wrong on purpose. Test the limits (below). Debrief. | Did they catch the wrong one? |

**Test the limits:** (a) The crew asks for 7 more messages. Do they fit? (b) A 4-bit passenger counter shows 15 and one more person boards. What does it show? Prove it in Python with `%`. (c) Add `0.1 + 0.1 + 0.1` for three small fuel top-ups. Is the total exactly 0.3?

> **Heads up**
>
> Use a phone light, a flashlight or cards held up (white is 1, dark is 0). Keep flashes slow, no faster than one per second: fast flashing can trigger seizures in some people. If anyone in the room is sensitive to flashing light, use the cards.

**AI in this project:** none is needed, and none is used.

## Requirements

- A one-page code book: at least 10 messages, all the same length, with a start signal.
- A helper program that goes both ways.
- A send log with at least 10 messages and your error rate.
- Answers to the three limit tests, with program output.

## Debrief

1. Answer each mission question with evidence from your code book, log and program.
2. Your check bit caught one wrong flash. Would it catch **two** wrong flashes? Test it, then explain.
3. **Impact:** who on the crew might not be able to use a light code? What would you add for them?
4. Your light has no idea whether the dock was even watching. How could the sender find out that a message arrived?

## Turn in

- [ ] The code book, helper program and send log.
- [ ] The limit tests.
- [ ] Your own paragraph: decode a pattern your teacher gives you, showing your work by hand.
- [ ] The Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| The code | Patterns repeat or are missing | 10 messages, but lengths differ or there's no start signal | 10 or more messages, one fixed length, a clear start signal; bit count explained with 2ⁿ | Bits chosen with growth in mind, with the cost of each extra bit explained |
| Helper program | Doesn't run | Works one way only | Turns numbers into patterns and back correctly | Also makes and checks the check bit |
| Testing with people | No log | Fewer than 10 messages, or errors not recorded | 10 or more messages logged, error rate worked out, one change made because of it | Finds an error the check bit misses and explains why |
| Limits of bits | Missing | Names overflow or round-off without evidence | Shows both with program output and explains why each happens | Connects each one to a real system it could harm |

## Standards

College Board topics 1.2, 1.4, 1.7; practices 1.A, 2.A, 3.F, 4.D.

## Teacher notes

- **When:** after Lesson 1.6 Day 1 for the bits, and after Lesson 1.8 for the program. It can stand in for Lesson 1.6 Days 2 and 3 if you add the "same bits, different meaning" warm-up on Day 1.
- **Setup:** one light or a set of cards per team, and a long sightline. Ask about light sensitivity privately, before Day 1.
- `format()` and `int(…, 2)` are the only new Python.
- **Answer key and samples at each level:** [instructor site](https://instructor.parallax-labs.org/apcsp/2027-28/#lantern-code).
