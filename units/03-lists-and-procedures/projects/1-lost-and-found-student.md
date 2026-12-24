---
title: Lost and Found (draft)
subtitle: Unit 3 team project · four procedures that must fit together
stats: ["4 | class periods", "4 | teammates, 4 procedures", "4 | matching lists", "12 | tests or more"]
---

# Lost and Found

> **Your mission**
>
> Build the program that runs an arena's **lost-and-found desk**. Each teammate writes one procedure from a written agreement, without seeing the others' code. On Day 3 you plug them together.
>
> If the agreement is good, they fit the first time. If it isn't, you'll find out fast.

> **Draft for review**
>
> This project is new for 2027–28 and may still change.

**The client:** the lost-and-found desk at Pier 9 Arena in made-up Kestrel Bay. After the last tournament it held 31 hoodies, 11 of them black. Mr. Gary Pendergast, a history teacher, has now claimed the wrong hoodie twice.

## Briefing

1. You have a list of 5 items and you remove the one at index 1. What is at index 1 now?
2. What's the difference between a procedure that **prints** an answer and one that **returns** it?

## Mission questions

1. How do lists keep a program manageable when there are 5 items, or 5,000?
2. What must a **procedure's description** say so a teammate can use it without reading the code?
3. What should a lost-and-found desk **not** store?

## Learn it

- **Matching lists:** `items[2]`, `colors[2]`, `places[2]` and `details[2]` all describe the same object. Add to one, add to all. Remove from one, remove from all.
- **An agreement for a procedure** gives its name, its parameters, what it returns, and what happens in odd cases, such as nothing found.
- **A stand-in** is a tiny fake version that returns a fixed answer, so teammates can use your procedure before you finish it: `def count_by_place(place): return 2`.
- **Return a list of spots** (indexes) rather than printing, so other code can use the answer.
- Official help: [lists](https://docs.python.org/3/tutorial/datastructures.html#more-on-lists), [defining functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions).

## The four procedures

| Procedure | Its job |
|---|---|
| `add_item(item, color, place, detail)` | Adds one object to all four lists; returns how many the desk now has |
| `find_items(word, color)` | Returns the spots that match; a blank color matches any color |
| `count_by_place(place)` | Returns how many objects were found at one place |
| `claim_item(spot)` | Removes one object from all four lists; returns `True`, or `False` for a spot that doesn't exist |

The `detail` is private: something only the owner would know, such as "whale tag on the zipper." Staff can see it. Visitors never do.

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Finish the agreement: capital letters? extra spaces? nothing found? a negative spot? Write 3 tests for **each** procedure. Write the stand-ins. | The menu runs on stand-ins alone |
| 2 | Build your procedure and pass its tests on your own. | 3 or more tests pass |
| 3 | Replace the stand-ins one at a time, testing after each. Build the menu together. | Join log |
| 4 | Another team brings 5 lost objects (on cards) and one false claim. Fix, retest, Debrief. | Did the false claim fail? |

> **AI use**
>
> Write the agreement, your tests and your procedure without AI. On Day 3 you may ask the coding assistant to review **one** procedure and suggest a test you missed. Check it, credit it, log it. **No-AI path:** a teammate does the review.

## Requirements

- Four matching lists that stay the same length, whatever the user does.
- Four procedures that follow the agreement, each with a docstring. At least two **return** a value the menu uses in a decision or a loop.
- At least 12 tests, including an empty desk, no match, a spot that's too big and a negative spot.
- A claim step that asks for the private detail without showing it.

## Debrief

1. Answer each mission question with evidence from your program.
2. Remove an item from three of the four lists. What does the program show next? Why is that worse than a crash?
3. **Privacy:** the arena wants to add a "name and phone number" list so it can call people. What would you say, and what could it do instead?
4. Your search looks at every item, one by one. When would that become too slow?

## Turn in

- [ ] The agreement, the program and the tests.
- [ ] The join log.
- [ ] Your own half page: your procedure, its parameters, what it returns, how it uses selection and iteration, and two calls with different results.
- [ ] The Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Lists | Lists missing or not used | Lists used, but they can fall out of step | All four stay matched through every add and claim | Explains or builds a better way to keep one object's facts together |
| Procedures and fit | Procedures missing | They run, but ignore the agreement or print instead of return | All four follow the agreement, return values and work in the menu | They fit with no changes on Day 3, or the agreement was improved and the reason logged |
| Testing | No tests | Typical cases only | 12 or more tests, including empty, missing, too-big and negative | Finds a list-matching mistake through a test and explains it |
| Explaining your part (scored for each person) | Missing | Describes the job, not the code | Explains parameters, return value, selection and iteration, with two different calls | Explains how the program would be written without the procedure, and what that would cost |

## Standards

College Board topics 3.1, 3.2, with 2.6 and 4.3 (privacy preview); practices 2.B, 2.C, 3.B, 3.C, 3.E, 5.B.

## Teacher notes

- **When:** after Lesson 3.4 Day 1. It can stand in for Lesson 3.4 Days 2 and 3, with the "explaining your part" half page as the abstraction writing.
- **Setup:** 10 object cards for each team (item, color, place, private detail). Students write them for another team.
- The key lists the mistakes to expect. Let the tests find them first.
- **Answer key, tested program and samples at each level:** [instructor site](https://instructor.parallax-labs.org/apcsp/2027-28/#lost-and-found).
