---
title: Data Detectives
subtitle: Project 4.3 · data analysis
stats: ["8 | class periods", "1 | public data set", "3 | questions answered with code", "1 | data story"]
---

# Data Detectives

> **Your mission**
>
> Pick a **public open data set**, ask three questions it can answer, and answer them with Python: clean it, filter it, combine it and chart it. Present a **data story** that's honest about what the data can't tell you.
>
> Data doesn't speak for itself. Someone collected it, someone cleaned it, and someone chose what to show.

## Briefing

1. A news headline says "Teens spend 9 hours a day on screens." What would you want to know about how that was measured?
2. What's the difference between data and metadata in a photo on your phone?

## Mission questions

1. How do programs turn raw data into information: cleaning, filtering, combining, visualizing?
2. What does **metadata** add, and what can it reveal?
3. How can the way data was collected limit or **bias** the conclusions?

## Learn it

- **Data vs information:** data are raw values; information is what you learn from them.
- **Cleaning:** fix inconsistent entries ("NY", "New York", "ny"), handle missing values, remove duplicates. Cleaning choices change results, so record them.
- **Filtering** keeps the rows that match a condition; **combining** joins data sets on a shared field; **visualizing** (a bar chart, a scatter plot) helps people see patterns.
- **Correlation isn't causation:** two things rising together doesn't mean one causes the other.
- **Metadata** is data about data: when, where, by whom, how. It helps you find and trust data, and can reveal private details (location in photo metadata).
- **Limits and bias:** who was counted? Who wasn't? Was the sample big enough?
- Official help: [csv module](https://docs.python.org/3/library/csv.html), [matplotlib tutorials](https://matplotlib.org/stable/tutorials/index.html).

## Where to get data

Use public, anonymous data from official open data portals, for example [Data.gov](https://data.gov/), the [U.S. Census Bureau](https://data.census.gov/), [NOAA climate data](https://www.ncei.noaa.gov/cdo-web/) or your city or state open data portal. No data about real classmates.

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Pick a data set; read its metadata (who, when, how collected). Write 3 questions. | Questions approved |
| 2 | Load the CSV into lists in Python; print row counts and a sample | Loads cleanly |
| 3 | Clean: list every problem you find and every fix you make | Cleaning log |
| 4–5 | Answer each question with code: filter, count, average, max/min, combine | Each answer backed by output |
| 6 | Chart at least 2 answers | Charts labeled |
| 7 | Limits: who's missing from the data? What could mislead? | Limits section |
| 8 | Present the data story to another team, Debrief | Feedback recorded |

## Requirements

- Code that loads, cleans and analyzes the data (lists and procedures, not a spreadsheet).
- A cleaning log, 3 answered questions, 2+ charts, a limits section.
- A source and license note for the data.

**AI option:** you may ask the coding assistant to explain an error or suggest a chart type. Verify by running it, and credit it.

## Create task connection

A data tool is a strong Create task idea: input (a filter choice), a list of records, a procedure that filters with a parameter, and output. Note any idea you might use.

## Debrief

1. Answer each mission question with evidence from your cleaning log, code and charts.
2. Did a cleaning choice change one of your answers? How?
3. **Impact:** combining data sets can identify people even when names are removed. Find an example in your own data set of a field that could do that.

## Turn in

Code, cleaning log, charts, data story slides or page, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Analysis | No working code | Some questions answered | All 3 answered with code output | Combines two data sets |
| Honesty | No limits | Limits mentioned | Cleaning log and clear limits | Shows how a different choice changes the story |
| Communication | Unclear | Charts unlabeled | Clear story and labeled charts | Another team could reproduce it from your notes |

## Standards

College Board topics 2.3 (extracting information from data), 2.4 (using programs with data); practices 2, 4, 5. AP Classroom topic questions: 2.3, 2.4.

## Teacher notes

- Pre-approve 3–4 data sets if your filter blocks portals; download them to the class drive.
- Worked example with a public data set: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/unit-4/).
