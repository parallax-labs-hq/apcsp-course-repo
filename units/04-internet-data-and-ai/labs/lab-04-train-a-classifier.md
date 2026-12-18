# Lab 4 · Train a Classifier

| | |
|---|---|
| **Unit** | 4 · Making Data-Driven Decisions Using the Internet and AI |
| **Duration** | 2 periods (after Lesson 4.6) |
| **CB topics / practices** | 4.5, 4.7 (4.7.A); practices 3.F, 5.E |
| **AI targets** | [CSP-1](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-1--how-ai-models-are-built-cb) — **assessed** ([rubric](https://ai-ed.omegabluecs.com/rubrics-ap-csp/#csp-1--how-ai-models-are-built)) |
| **AI type** | No-code model trainer: browser-based, runs on the device, no student account |
| **No-AI alternative** | The "human classifier" card version: train on printed cards, change the training cards, and record how a classmate's labels change |
| **College Board AI lab** | If an AP Classroom AI lab covers training and testing a model, use it in place of this lab or alongside it |

## Goal

Students train an image classifier on objects, test it on images it hasn't seen, change the training data, predict the effect, and explain the results.

## Safeguards

- **Objects only.** Train on pictures of objects (recyclables: cans, plastic bottles, paper). Never photograph people, faces, ID cards or anything personal. Keep the background free of people and personal items.
- **Tool settings:** use a trainer that keeps images on the device. Don't save or share models outside class.
- If the camera isn't available or appropriate, use the teacher's prepared image set.

## Setup (teacher)

- Confirm the model trainer runs on school devices without a student account, and that images stay on the device.
- Prepare a classroom object set: 10–15 each of cans, plastic bottles and paper items, including some that are crumpled, dirty or unusual. Or prepare a saved image set.

## Steps (student)

**Day 1 · Train and test**

1. **Plan:** three classes (can, bottle, paper). Set aside 5 items per class as the **test set**, and don't train on them.
2. **Train:** capture about 20 images per class from the remaining items. Train the model.
3. **Test:** show each test item. Record the predicted class and the confidence. Calculate accuracy.
4. **Repeat:** show the same test item three times from slightly different angles. Does the confidence change? Why? (Practice 5.E.)

**Day 2 · Change the data, predict, explain**

5. **Predict:** you'll retrain using **only clean, flat, upright** items (remove every crumpled or unusual one). Write down which test items you expect the model to get wrong now, and why.
6. **Retrain and retest** on the same test set. Record the results.
7. **Explain:** compare your prediction with the results. What surprised you?
8. **Rules vs. training:** could you write `if` rules to sort these items? What would be hard? (Lesson 4.5.)

## Record

| Test item | Model 1 prediction (confidence) | My prediction for model 2 | Model 2 prediction (confidence) |
|---|---|---|---|

Model 1 accuracy: ____ / 15  Model 2 accuracy: ____ / 15

## Debrief questions

1. How did the training data shape what the model could do?
2. Why might the same item get different confidence scores?
3. A recycling company wants to use your model. What would you tell them it can and can't do?

## How you'll be scored

Your record and explanations are scored on this row. Full rubrics: [AI target rubrics](https://ai-ed.omegabluecs.com/rubrics-ap-csp/).

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| How AI models are built (CSP-1) | Describes AI as "smart" or "thinking" with no reference to data. | Says AI learns from data but can't connect a change in data to a change in results, or confuses rule-based and trained systems. | Explains how training data shapes a model, why a probabilistic system can give different outputs for the same input, and one strength and one limit of rule-based vs. trained systems. | Predicts how a specific change to training data or settings will change results, tests the prediction and explains any surprise. |
