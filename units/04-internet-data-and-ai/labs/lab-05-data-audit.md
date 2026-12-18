# Lab 5 · Data Audit

| | |
|---|---|
| **Unit** | 4 · Making Data-Driven Decisions Using the Internet and AI |
| **Duration** | 2 periods (after Lesson 4.7) |
| **CB topics / practices** | 4.7 (4.7.B); practice 5.C |
| **AI targets** | [CSP-2](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-2--data-accuracy-and-bias-cb) — **assessed** ([rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-2--data-accuracy-and-bias)) |
| **AI type** | No-code model trainer (the same one as Lab 4) |
| **No-AI alternative** | Do Part A only, then do Part B with the printed "human classifier" cards |
| **College Board AI lab** | If an AP Classroom AI lab covers data and bias in machine learning, use it in place of this lab or alongside it |

## Goal

Students audit a training set for who or what is missing, predict the effect, test it, and design and test a fix.

## Safeguards

- **Objects only** in the hands-on part (same rules as Lab 4).
- The people-focused case in Part A uses a made-up summary table only.

## Steps (student)

**Part A · Audit a people-focused data set (Day 1, paper)**

Read the made-up case: *a school district is testing a speech-to-text tool so students can dictate assignments. Its training data summary shows the recordings came mostly from adult speakers of one regional accent, recorded in quiet rooms.*

1. Who or what is missing or under-represented?
2. Predict who the tool will work poorly for, and the effect on those students.
3. Trace the problem to a specific data decision (sampling, labeling or recording conditions).
4. How could a diverse team have caught it before launch? (Lesson 1.3.)
5. Propose a fix and a test that would show whether it worked.

**Part B · Test a fix with your own model (Day 1–2, hands-on)**

6. Start from your Lab 4 "clean only" model, which has a known gap: it fails on crumpled or unusual items.
7. **Audit:** list exactly what's missing from its training data.
8. **Design a fix:** decide what to add, and how many images, so the gap is covered without unbalancing the classes.
9. **Test:** retrain and rerun the same test set from Lab 4. Did accuracy improve for the items that failed? Did anything get worse?
10. **Report:** a half-page summary connecting Part B to Part A. What does fixing your recycling model teach about fixing the speech-to-text tool?

## Record

| | Before fix | After fix |
|---|---|---|
| Accuracy on crumpled or unusual test items | | |
| Overall accuracy | | |
| Training images per class | | |

## How you'll be scored

Parts A and B are scored together on this row. Full rubrics: [AI target rubrics](https://ai-ed.omegabluecs.com/rubrics-ap-csp/).

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Data, accuracy and bias (CSP-2) | Does not connect training data to unfair or inaccurate results. | Names bias as a risk but cannot trace it to a specific data decision. | Traces a specific accuracy, privacy or bias problem to a training-data decision, names who is affected and explains how a diverse team could have caught it. | Designs and tests a fix (new data, a different labeling rule, a review step) and reports whether it worked. |
