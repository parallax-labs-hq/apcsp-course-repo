# Lab 3 · Calling an AI

| | |
|---|---|
| **Unit** | 3 · Developing with Abstraction Using Lists and Procedures |
| **Duration** | 3 periods (after Lesson 3.5) |
| **CB topics / practices** | 3.2, 3.3; practices 2.C, 3.F, 4.B, 4.C |
| **AI targets** | [CSP-6](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-6--build-an-ai-application-cb) introduced ([rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-6--build-an-ai-application)); [CSP-5](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-5--privacy-when-using-ai-cb) applied |
| **AI type** | Chat assistant or local model, reached through the classroom [`ask_ai()` procedure](classroom-ai-module.md) |
| **No-AI alternative** | Use the mock `ask_ai()`, which returns saved replies. Every step of the lab works the same way. |
| **College Board AI lab** | If an AP Classroom AI lab covers building with an AI service, use it alongside this lab or in its place |

## Goal

Students build a tiny AI app, a "study tip helper", around the classroom `ask_ai()` procedure. They learn the parts of an AI application: the user's input, the builder's instructions, the model's reply, and the builder's checks on input and output.

## Safeguards

- **Data rules:** the app must not ask for or send personal information. Students add an input check that blocks obvious personal details before anything reaches the AI.
- **Output checks:** the app checks the AI's reply before showing it. The person who builds an app is responsible for what it shows users.
- **If the AI produces something harmful or upsetting:** stop, don't share it, and tell the teacher. Save the prompt for the teacher (not the output) so the check can be improved.
- Testing happens with classmates in class only, not with outside users, until the AI Create Project review.

## Setup (teacher)

- Put `classroom_ai.py` (mock or live; see the [module page](classroom-ai-module.md)) in the class starter folder.
- Decide whether today runs live or mock. Mock is fine for the whole lab.

## Steps (student)

**Day 1 · Read the API and call it**

1. Read the docstring in `classroom_ai.py`. Write down `ask_ai`'s inputs, its output and its side effects.
2. Call `ask_ai()` with three study questions, 3 times each. Record the replies. Are they the same each time? (Lesson 1.4.)
3. Call it with the same math question 5 times. Is every answer correct? What would your app need to do about that?

**Day 2 · Build the helper**

4. Write `instructions` for your app: what it should help with, how long replies should be, and what it should refuse.
5. Write `get_question()`, which asks the user for a study question and loops until the input isn't empty.
6. Write `is_safe_to_send(text)`, which returns `False` if the text seems to contain personal information. Start with simple checks (an `@` sign, a string of 7 or more digits, the words "my address" or "my phone"), and add more checks of your own.
7. Write `check_reply(reply)`, which returns a cleaned reply or a safe fallback message. For example, if the reply is empty, longer than your limit, or off-topic.
8. Put it together in `main()`, using procedures from Lessons 3.3 and 3.4.

**Day 3 · Test it**

9. Write a test log with at least 8 tests: typical questions; empty input; input with made-up personal details (it should be blocked); off-topic requests; and a request that tries to get the app to ignore its instructions.
10. Fix what fails and retest. Credit any AI help and update your AI-use log.

## Starter shape

```python
from classroom_ai import ask_ai

INSTRUCTIONS = "You are a study-tip helper for high school students. Answer in one or two sentences. Only give study tips."

def is_safe_to_send(text):
    # TODO: return False if text seems to contain personal information
    return True

def check_reply(reply):
    # TODO: return a safe fallback if the reply is empty, too long or off-topic
    return reply

def main():
    question = input("What do you need a study tip for? ")
    if not is_safe_to_send(question):
        print("Please don't include personal information. Try again without it.")
        return
    print(check_reply(ask_ai(question, INSTRUCTIONS)))

main()
```

## Record

| Test | Input | Expected behavior | What happened | Fixed? |
|---|---|---|---|---|

## Debrief questions

1. Which part of your app does the AI control, and which parts do *you* control?
2. Why can't you rely on the `instructions` alone to keep the app safe?
3. If the teacher switched `ask_ai()` from mock to live, what in your code would change? Why?

## How you'll be scored

This lab is practice. Your test log and debrief answers are early evidence for CSP-6, which is scored in the AI Create Project. Your input check is CSP-5 evidence. Full rubrics: [AI target rubrics](https://ai-ed.omegabluecs.com/rubrics-ap-csp/).

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Build an AI application (CSP-6) | Application does not run, or its audience and purpose are unclear. | Application runs for a named audience, but testing is limited or unsafe responses go unaddressed. | Application serves a real audience; testing shows useful, safe and respectful responses, and the student fixed problems found in testing. | Gathers feedback from real users, iterates and documents how each change improved usefulness or safety. |
| Privacy when using AI (CSP-5) | Enters personal or classmates' information into AI tools. | Knows personal data should stay out but cannot explain what the tool may do with it. | Explains what an AI tool may store or use, applies the district policy and writes prompts that contain no personal information. | Compares the data practices of two AI tool types (for example, cloud vs. local model) and recommends one for a task, with reasons. |
