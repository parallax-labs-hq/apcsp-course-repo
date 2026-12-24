---
title: Ferry Data Desk (draft)
subtitle: Unit 4 team project · check the headline
stats: ["5 | class periods", "3–4 | teammates", "61 | rows of messy data", "1 | headline to check"]
---

# Ferry Data Desk

> **Your mission**
>
> A news site says one ferry route is the worst in the city. You have the raw data. **Clean it, question it, and publish the truth**, including what the data can't tell anyone.
>
> A true number can still make a false headline.

> **Draft for review**
>
> This project is new for 2027–28 and may still change.

**The story:** The Daily Gull, the news site in made-up Kestrel Bay, ran this: **"EASTSIDE FERRY IS CITY'S LATEST: More late trips than any other route!"** Eastside riders are angry. The ferry office is embarrassed. Both sides want someone to check.

## Briefing

1. A student who plays 30 games loses 10. A student who plays 5 games loses 4. Who had more losses? Who had the worse season?
2. You see a row that says a ferry left "−8 minutes late." What are three things that might have happened?

## Mission questions

1. How can **cleaning** decisions change an answer?
2. When should you compare **counts**, and when should you compare **rates**?
3. What can your data **not** tell you, even when your code is perfect?

## Learn it

- Download [ferry_log.csv](files/ferry_log.csv): 12 made-up weekdays of trips. The columns are `trip`, `day`, `weather`, `route`, `departs`, `minutes_late` and `riders`.
- The ferry office calls a trip **late** when it leaves **more than 5** minutes late. Each boat holds **150** people.
- **Read it in:** `csv.DictReader` gives one dictionary for each row, so `row["route"]` is the route. Everything arrives as text: use `int()` for numbers.
- **Clean text:** `.strip()` removes extra spaces and `.title()` fixes capitals.
- **Rate** = how many were late ÷ how many there were.
- **Metadata** is data about data, such as when and where a fare card was tapped. It can say more about a person than you'd expect.
- Official help: [csv](https://docs.python.org/3/library/csv.html#csv.DictReader), [string methods](https://docs.python.org/3/library/stdtypes.html#string-methods).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Read all 61 rows by eye. Hunt for problems. Decide what to do with each kind and write it in a cleaning log. | Cleaning log with reasons |
| 2 | Write a procedure that cleans the rows. Print how many you read, fixed and skipped. | Matches your log |
| 3 | Test the headline: late trips for each route as a count **and** a rate. Then ask one question of your own. Check each answer by hand on 10 rows. | Two answers, hand-checked |
| 4 | Look for a **second explanation**: does weather matter? Draw one honest chart. Do the fare-card task below. | Chart with labels and a zero baseline |
| 5 | Publish: a new headline, 100 words, the chart, and a "What we don't know" box. Another team fact-checks it. Debrief. | Fact-check form signed |

**The fare-card task:** the ferry office offers to publish its tap log, "with names removed." Here is one card:

| Card | Time | Stop |
|---|---|---|
| 4471 | Mon 6:58 AM | Eastside |
| 4471 | Mon 5:02 PM | Old Ferry Terminal |
| 4471 | Tue 6:57 AM | Eastside |
| 4471 | Tue 12:04 PM | Old Ferry Terminal |
| 4471 | Tue 12:31 PM | Harbor Point Clinic stop |
| 4471 | Wed 6:59 AM | Eastside |

What could a stranger work out about this person? Write the office a two-sentence answer: publish it, change it first, or don't publish it.

> **AI use**
>
> Clean the data and answer the headline question without AI. For your own question, you may ask the coding assistant for help. Give it the column names, not the whole file, check its answer by hand on 10 rows, credit it and log it. **No-AI path:** ask another team to review your code.

## Requirements

- A cleaning log that lists every problem row and what you did.
- A program with a list, a loop that filters, and procedures that return counts or averages.
- Late trips by route as a count and a rate, and by weather.
- One labeled chart, on paper or in an approved spreadsheet.
- An article with a "What we don't know" box, and an answer to the fare-card task.

## Debrief

1. Answer each mission question with evidence from your program.
2. The Daily Gull's sentence was true. What made the headline misleading?
3. **Impact:** suppose the city had cut Eastside trips because of that headline. Who would it have hurt?
4. A computer could use this log to **predict** tomorrow's late trips. What would it get wrong if it had only ever seen clear days?

## Turn in

- [ ] The cleaning log, the program and its output.
- [ ] The article, chart and fact-check form.
- [ ] The fare-card answer.
- [ ] Your own paragraph: one conclusion the data supports and one it doesn't, each with a number.
- [ ] The Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Cleaning | Problems missed | Problems fixed without reasons, or bad rows guessed at | Every kind of problem found, with a reason for fixing or skipping each | Shows whether a different cleaning choice would change the answer |
| Analysis | Program doesn't run | Counts only, or answers not checked by hand | Counts and rates by route and by weather, checked by hand | Explains how weather and route mix together, and what small numbers can't prove |
| Telling the truth | Repeats or reverses the headline without evidence | Correct, but limits are missing or the chart misleads | Fair headline, honest chart and real limits | A reader who disagrees could check every claim from the article |
| Privacy (scored for each person) | Missing | "It's fine, names are removed" or "never share data" | Says what the taps reveal and gives a workable answer | Suggests a version that's still useful, and explains what is lost |

## Standards

College Board topics 4.3, 4.4, with 3.1 and 3.2; practices 1.B, 2.B, 3.F, 4.A, 5.A, 5.B.

## Teacher notes

- **When:** after Lesson 4.4 Day 1. It can stand in for Lesson 4.4 Days 2 and 3.
- **Setup:** hand out `ferry_log.csv`, and print it for teams that want to mark it up.
- The clinic tap is there for a reason: students may notice it. Keep the talk on the made-up card holder, not on anyone's own health or travel.
- **Answer key, every planted problem and tested output:** [instructor site](https://instructor.parallax-labs.org/apcsp/2027-28/#ferry-data).
