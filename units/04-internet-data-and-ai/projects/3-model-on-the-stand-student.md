---
title: Model on the Stand (draft)
subtitle: Unit 4 team project · train it, test it, put it on trial
stats: ["5 | class periods", "4–5 | teammates", "40 | visits to learn from", "1 | verdict"]
---

# Model on the Stand

> **Your mission**
>
> Train a small prediction model for a clinic, discover what it learned, and then hold a **hearing**: should real people's appointments depend on it?
>
> It scores 90% on the data it learned from. That number is about to fall apart.

> **Draft for review**
>
> This project is new for 2027–28 and may still change.

**The client:** Harbor Point Clinic in made-up Kestrel Bay. When a patient misses a visit, that time is wasted. The clinic wants a model that **flags** visits likely to be missed. A flagged slot gets double-booked, so if both people come, someone waits an extra hour.

All of the data is made up. No row is a real person.

## Briefing

1. You learned to tell whether a banana is ripe by looking at examples. What if every example had come from one tree?
2. A model is right 70% of the time. What else would you want to know before you trusted it?

## Mission questions

1. How does a model **learn** from data, and why test it on data it has never seen?
2. How can a model be unfair to a group even if you never tell it **which group anyone is in**?
3. Who should be **responsible** when a model's guess costs someone something?

## Learn it

- **Your model is one cutoff:** flag a visit when `travel_minutes` is above a number. **Training** means trying every cutoff and keeping the one that makes the fewest mistakes. Bigger models do the same thing with millions of numbers.
- **The files:** [clinic_old.csv](files/clinic_old.csv) (40 visits, to train on) and [clinic_test.csv](files/clinic_test.csv) (30 later visits, to test on). Open the test file **only** to test. The columns are `visit`, `neighborhood`, `travel_minutes` (the usual trip to the clinic), `days_ahead` (how early the visit was booked) and `missed`.
- On Day 3 you also get [clinic_new.csv](files/clinic_new.csv) (30 later visits, for training a fix).
- **A false alarm** here is a person who kept their visit but was flagged. **A miss** is a skipped visit that nobody flagged.
- **A baseline** is the simplest thing you could do instead. Here: flag nobody.
- Official help: [csv](https://docs.python.org/3/library/csv.html#csv.DictReader). For the hearing: the [ethical design criteria](../handouts/ethical-design-criteria.md) handout.

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Write `count_correct(rows, column, cutoff)`, then `train(rows, column)`, which tries every cutoff from 0 to 60. Train on the old data. | Cutoff and training score |
| 2 | Test on the test file. Compare with flagging nobody. Count false alarms **for each neighborhood**. | Results table |
| 3 | Investigate: what was different when the old data was collected? (Ask the clinic; your teacher has one fact for you.) Pick a fix, **predict** the result, then train on the new data and test. | Prediction, then result |
| 4 | Prepare the hearing. Roles: **builder**, **clinic manager**, **patients' advocate**, **auditor**, and a **judge** from another team. Each brings one exhibit with a number in it. | Exhibits ready |
| 5 | The hearing: 2 minutes for each role, then questions. The judge writes a verdict: use it, use it with conditions, or don't use it. Debrief. | Written verdict with reasons |

> **AI use**
>
> Write the training and testing code without AI, so you know exactly what your model does. While preparing the hearing, you may ask the chat assistant for questions a tough judge might ask. Pick the best ones and log it. **No-AI path:** ask another team.

> **Heads up**
>
> This project talks about missed medical visits in a made-up clinic. Nobody has to share anything about their own health, travel or family.

## Requirements

- Training and testing code you wrote, using lists, loops and return values.
- A results table: training score, test score, the flag-nobody baseline, and false alarms by neighborhood, for the first model **and** your fix.
- One sentence tracing the unfair result back to a specific **data decision**.
- A written verdict that names who is responsible when the model is wrong, and how a patient can object.

## Debrief

1. Answer each mission question with evidence from your results.
2. The model never saw the `neighborhood` column. How did it end up treating neighborhoods differently?
3. Your fix scored well on 30 visits. What would you check before trusting it for a year?
4. **Another choice:** keep the model, but change what a flag *does*. Suggest one, and say who is better off.

## Turn in

- [ ] The code and the results table.
- [ ] Your exhibit from the hearing, and the verdict you received.
- [ ] Your own half page: automate, augment or no AI for this clinic? Use a number, name who pays for an error, and say where a person checks.
- [ ] The Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Training and testing | Doesn't run, or tested on the training data | Runs, but there's no baseline or the scores are mixed up | Trained, tested on unseen data and compared with the baseline, all correct | Explains why training and test scores differ so much |
| Data, accuracy and bias | Says the model is "wrong" or "biased" with no evidence | Shows one group has more false alarms, but not why | Traces the false alarms to how the old data was collected, names who is affected, and says who could have caught it | Predicts what the fix will do, tests it, reports whether it worked, and names what's still wrong |
| The hearing | No exhibit | Exhibit has no number, or the role ignores the evidence | Each role makes a case from evidence, using the ethical design criteria | Answers the other side's strongest point fairly |
| Your judgment (scored for each person) | An opinion | Picks a level, but ignores the cost of errors | Chooses a level, justified by who pays for an error, with a person checking where it matters | Adds a rule for watching the model over time and switching it off |

## Standards

College Board topics 4.5, 4.6, 4.7, 1.3; practices 1.C, 2.B, 3.F, 5.A, 5.B, 5.C, 5.E. AI targets practiced: CSP-1, CSP-2, CSP-4, CSP-7.

## Teacher notes

- **When:** after Lesson 4.7 Day 1. It can stand in for Lesson 4.6 Day 3 (thresholds) and Lesson 4.7 Day 2.
- **Setup:** hand out the old and test files on Day 1 and the new file on Day 3. The Day 3 fact is in the key; don't share it early.
- Topic 4.6 isn't fully covered here. Keep Lesson 4.8, where each student evaluates a real AI system.
- Someone will want to tune the fix on the test file. Stop and ask what the test file is for.
- **Answer key, tested model, the Day 3 fact and sample verdicts:** [instructor site](https://instructor.parallax-labs.org/apcsp/2027-28/#model-on-the-stand).
