---
title: Gatekeepers (draft)
subtitle: Unit 2 team project · write the rules, swap, build, break
stats: ["4 | class periods", "3–4 | teammates", "5 | client rules", "12 | tests or more"]
---

# Gatekeepers

> **Your mission**
>
> Turn a client's messy rules into a **spec so clear that another team can build it without asking you a question**. Then swap: they build your gate, you build theirs, and everyone tests what they get back.
>
> Most software fails before anyone writes code. Somebody wrote "under 12" and somebody else read "12 and under."

> **Draft for review**
>
> This project is new for 2027–28 and may still change.

**The client:** Pier 9 Arena in Kestrel Bay, a made-up city, is hosting the Harbor Cup esports final. Coach Dee Ramos sent these gate rules from a phone, in a hurry:

> 1. Players wear a badge and come in from 8:00. Fans need a ticket and come in from 10:00.
> 2. Kids under 12 need an adult.
> 3. No big bags unless staff checked them.
> 4. Nobody new gets in after 8 at night. Except players.
> 5. If it's a no, tell them why.

## Briefing

1. A sign says "Must be this tall to ride," with a line. If you're exactly as tall as the line, can you ride?
2. Write the rule "you need a ticket and you can't have a big bag" as a Python Boolean expression.

## Mission questions

1. How do `and`, `or` and `not` turn a rule in English into one that a computer can follow?
2. Does the **order** of your `if` and `elif` checks change what the user sees?
3. Who gets **left out** by a rule that looks fair on paper?

## Learn it

- **A spec** says what the program must do for every input, without saying how to code it.
- **A decision table** has one row for each case: the inputs on the left, the exact output on the right.
- **Boundary cases** sit right on the edge of a rule: exactly 10:00, exactly 12 years old. Test each edge and both sides of it.
- **Times as numbers:** use the 24-hour clock, so 10:00 is `1000` and 8 at night is `2000`.
- An `if` / `elif` chain stops at the first true condition. Separate `if` statements are all checked.
- Official help: [if statements](https://docs.python.org/3/tutorial/controlflow.html#if-statements), [Boolean operations](https://docs.python.org/3/library/stdtypes.html#boolean-operations-and-or-not).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | List every question the rules don't answer. Send up to 5 to Coach Ramos (your teacher). Decide the rest yourselves and write down why. | At least 4 unclear spots found |
| 2 | Write the spec: inputs, outputs, decision table. Write 12 or more tests and **keep them secret**. Swap specs. | The other team has your spec only |
| 3 | Build the other team's gate from their spec. **No talking about the rules:** put questions in writing, and they fix the spec, not just answer you. | Questions log |
| 4 | Test the gate they built for you. For each failure decide: was it the **code** or the **spec**? Fix and rerun. Debrief. | Results table |

> **AI use**
>
> Write the spec and tests without AI. On Day 4 you may give the coding assistant **your spec only** and ask it to build the gate. Run your tests on its version too: did it guess at an unclear spot instead of asking? Credit and log it. **No-AI path:** skip this, or trade specs with a third team.

## Requirements

- A spec with inputs, exact outputs and a decision table that covers every rule.
- A list of at least 4 unclear spots and what you decided.
- At least 12 tests with expected results, covering every rule and every boundary.
- A working gate built from the other team's spec, using `if`, `elif` or nested `if`, Boolean operators, and a loop that asks again after a bad role.
- A results table that blames each failure on the code or on the spec.

## Debrief

1. Answer each mission question with evidence from your specs and tests.
2. A fan has no ticket **and** a big bag. What does your gate say? Is that the most helpful message?
3. **Fairness:** find one person who should get in but whom these rules turn away. Rewrite the rule and add a test for it.
4. Your gate checks one person and stops. What would it need to handle a whole line of people?

## Turn in

- [ ] Your spec (first and final versions), your unclear-spots list and your tests.
- [ ] The gate your team built, with credits.
- [ ] The results table.
- [ ] Your own paragraph: pick one Boolean expression from your gate and explain every part. Name one input that makes it true and one that makes it false.
- [ ] The Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| The spec | Repeats the client's rules | Adds detail, but a builder still has to guess | Every rule, output and boundary is stated; 4 or more unclear spots settled with reasons | The other team built it with no rule questions, or each question led to a better spec |
| The gate | Doesn't run | Runs, but breaks a rule in the spec | Follows the spec for every rule, with clear reasons for each "no" | Checks are ordered so the user gets the most useful reason, and the team can defend the order |
| Testing | Few tests, or no expected results | Typical cases only | 12 or more tests on every rule and both sides of every boundary | Tests uncover a real failure, traced correctly to code or spec, then fixed and rerun |
| Fairness and explaining (scored for each person) | Missing | Says a rule is unfair without saying to whom | Names who is left out, rewrites the rule and tests it; explains a Boolean expression correctly | Also explains what the fairer rule costs the client |

## Standards

College Board topics 2.1, 2.2, 2.3, 2.6; practices 1.A, 2.A, 3.D, 3.F, 4.A, 5.B. AI target if you use the Day 4 option: CSP-3.

## Teacher notes

- **When:** after Lesson 2.4 Day 1 and Lesson 2.6 Day 2. It can stand in for Lesson 2.3 Day 4 (who writes the rules?) and one day of Lesson 2.6 practice.
- **You play Coach Ramos.** Decide your answers before Day 1 and give every team the same ones. The key has a set you can use.
- Hold the line on Day 3: questions go in writing. The questions log is where the learning shows.
- **Answer key, tested gate and samples at each level:** [instructor site](https://instructor.parallax-labs.org/apcsp/2027-28/#gatekeepers).
