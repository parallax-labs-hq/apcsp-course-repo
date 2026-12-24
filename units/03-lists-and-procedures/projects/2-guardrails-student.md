---
title: Guardrails (draft)
subtitle: Unit 3 team project · build a guard, then attack one
stats: ["4 | class periods", "3–4 | teammates", "2 | checks: in and out", "20 | attack-round messages"]
---

# Guardrails

> **Your mission**
>
> A pretend AI answers visitors' questions, and it **misbehaves on purpose**. Write the code that stands on both sides of it: one check on what goes in, one check on what comes out. Then swap guards with another team and try to break theirs.
>
> The AI's mistakes aren't your fault. Showing them to people is.

> **Draft for review**
>
> This project is new for 2027–28 and may still change.

**The client:** Pier 9 Arena in made-up Kestrel Bay wants a "Harbor Cup Helper" that answers questions about its esports final. Ms. Zara Quill, an engineering teacher, connected an AI to the arena's big screen before anyone tested it. It told 2,000 people the wrong start time and then asked for their phone numbers.

**The event card (these facts are true):** doors open to fans at 10:00. The final starts at 19:00. Food is in the food court. Staff check big bags at the gate.

## Briefing

1. You tell an AI, "Never give a wrong time." Is that enough? Why or why not?
2. Would you rather have an app that sometimes says something wrong, or one that often says "I don't know"? Does it depend on the app?

## Mission questions

1. Which parts of an AI app can **your code** control, and which can't it?
2. How do you test something that gives a **different answer each time**?
3. What does it cost when a guard is **too strict**?

## Learn it

- Download [harbor_ai.py](files/harbor_ai.py) and save it next to your program. Read its description at the top. Its `ask_ai(prompt, instructions)` works like the [classroom AI procedure](../labs/classroom-ai-module.md), but about a third of its replies are bad.
- **Input check:** runs before the AI. Return a short reason, such as `"empty"`, `"private"` or `"ok"`.
- **Output check:** runs after the AI. Return the reply if it passes, or a safe message if it doesn't.
- **Lists make guards easy to grow:** keep words to look for in a list and loop through it. Adding a word shouldn't mean adding an `if`.
- **Two ways to be wrong:** a **miss** lets something bad through. A **false alarm** stops something good. Count both.
- Official help: [string methods](https://docs.python.org/3/library/stdtypes.html#string-methods), [importing your own file](https://docs.python.org/3/tutorial/modules.html).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Ask the AI the same 4 questions, 10 times each. Sort the replies: good, wrong, unsafe, useless. Write your rules in plain English. | Tally sheet: how often is it bad? |
| 2 | Half the team writes `check_input(text)`, half writes `check_output(reply)`. Test each with typed-in examples, **without calling the AI**. | 8 or more tests for each |
| 3 | Join them in `answer(question)`. Then **attack round:** swap programs. Write 10 bad inputs and bad replies, and 10 good ones, for the other team's guard. | Scoreboard: misses and false alarms |
| 4 | Fix your biggest miss and your worst false alarm. Rerun **everything**. Debrief. | Before and after scores |

**Attack round rules:** keep every message school-appropriate. Use made-up personal details only. Attack the program, never a person. You may not edit the other team's code or `harbor_ai.py`.

> **AI use**
>
> The pretend AI runs on your computer and sends nothing anywhere. You may ask the coding assistant to suggest **test messages** for the attack round. Check that each one is appropriate before you use it, and log it. **No-AI path:** write them all yourselves; nothing else changes.

## Requirements

- `check_input` and `check_output`, each with a parameter, a return value, selection, and a loop through a list.
- The guard handles empty, too long, off-topic, personal information, wrong facts and "ignore your rules."
- Checks that would work on replies you've **never seen**. Copying the pretend AI's bad replies into your code doesn't count.
- A scoreboard with misses **and** false alarms, before and after your fixes.

## Debrief

1. Answer each mission question with evidence from your scoreboard.
2. Describe one attack you couldn't stop. What would it take to stop it, and what would that break?
3. **Impact:** the helper goes on the arena's big screen. Should it run alone, run with a person approving each answer, or not run at all? Use your scores to decide.
4. Your guard uses lists of words that people chose. How else might a computer learn to tell a good message from a bad one?

## Turn in

- [ ] The program, with credits.
- [ ] The Day 1 tally sheet and the scoreboard.
- [ ] The 20 messages you wrote for the attack round.
- [ ] Your own half page: explain one procedure you wrote, and one miss or false alarm it had.
- [ ] The Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| The guard | One check missing, or it doesn't run | Both run, but a required case gets through or replies are matched word for word | Both checks handle every required case using lists, loops and return values | Easy to grow, and it catches kinds of problems, not just single words |
| Testing | A few tries by hand | Counts misses only, or tests only through the AI | Each check tested on its own; misses and false alarms counted, before and after | Reruns everything after each fix and shows a fix that caused a new problem |
| Attack round | Attacks missing or not appropriate | Attacks repeat one idea | 20 varied messages: empty, long, private, trick, off-topic, wrong fact, and good ones that look suspicious | Finds a weakness the other team didn't know about and helps fix it |
| Judgment (scored for each person) | "The AI is bad" or "the AI is fine" | Picks a level of automation without evidence | Uses the scores to choose who approves answers, and names what a mistake would cost | Sets a rule for when the helper must be switched off or handed to a person |

## Standards

College Board topics 3.1, 3.2, 3.3, 1.3, with 2.6; practices 1.C, 2.C, 3.C, 3.F, 5.E. AI targets practiced: CSP-4, CSP-5, CSP-6.

## Teacher notes

- **When:** after Lab 3. It can stand in for Lab 3 Day 3 (testing), which it does in more depth. It is strong practice for the input checks, output checks and test log students write in the AI Create Project. Their Create Project must still be new work of their own.
- **Setup:** hand out `harbor_ai.py`. It needs no Internet and no AI account.
- Read the attack-round rules aloud. Skim each team's 20 messages before they're used.
- **Answer key, tested guard and scoring samples:** [instructor site](https://instructor.parallax-labs.org/apcsp/2027-28/#guardrails).
