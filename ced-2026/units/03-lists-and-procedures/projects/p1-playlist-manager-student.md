---
title: Playlist Manager
subtitle: Project 3.1 · lists
stats: ["6 | class periods", "5 | list operations or more", "1 | list traversal per feature", "0 | real accounts needed"]
---

# Playlist Manager

> **Your mission**
>
> Build a **playlist manager** for a school event: add, remove, move and search songs, show the total running time, and build a "shuffle" that never plays the same artist twice in a row.
>
> Without lists, you'd need a separate variable for every song. With one list, the same code works for 3 songs or 3,000.

## Briefing

1. How would you store 200 songs if each one needed its own variable? What would break?
2. When you shuffle a playlist, what makes a shuffle feel "good"?

## Mission questions

1. How does a **list** manage complexity compared with separate variables?
2. How do you **traverse** a list to find, count, total or filter items?
3. What can go wrong when you change a list while you loop through it?

## Learn it

- A **list** holds many values in order: `songs = ["Song A", "Song B"]`. Each item has an **index**. Python starts at 0; the exam's pseudocode starts at 1.
- **Operations:** `songs.append(x)`, `songs.insert(i, x)`, `songs.remove(x)` or `songs.pop(i)`, `len(songs)`, `x in songs`.
- **Traversal:** `for song in songs:` visits every item. Use `for i in range(len(songs)):` when you need the position.
- **Parallel lists** or **lists of lists** keep related data together: `["Song A", "Artist 1", 210]` (title, artist, seconds).
- **Data abstraction:** a list gives a collection one name, so you can work with it without managing every item separately.
- Official help: [lists](https://docs.python.org/3/tutorial/datastructures.html#more-on-lists).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Plan the data: what each song needs (title, artist, length). Make up 15 songs. Split features across the team. | Data and feature cards |
| 2–3 | Features: add, remove, move up or down, search by title or artist, total and average length | Each feature tested by a teammate |
| 4 | Filter: build a new list of songs under 4 minutes, or by one artist | Filter works on an empty list too |
| 5 | Smart shuffle: no artist twice in a row (or explain why it's impossible for some playlists) | Tested on tricky lists |
| 6 | Menu, polish, Debrief | Another team uses it without help |

## Requirements

- One or more lists that store all the playlist data.
- At least 5 different list operations.
- At least 3 traversals: search, total, filter.
- Handles an empty playlist and a song that isn't there.

## Create task connection

The Create task requires a **list that manages complexity** in your program, and the written response asks how. Practice now: write 2–3 sentences on how your playlist code would change if you couldn't use a list.

## Debrief

1. Answer each mission question with evidence from your code.
2. Trace your search on paper using exam pseudocode with indexes starting at 1.
3. **Impact:** streaming apps use your listening history to build playlists. What data does that need, and who owns it?

## Turn in

Program, test notes, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Lists | Separate variables | List used for storage only | 5+ operations and 3+ traversals | Clean structure for songs (list of lists or parallel lists) |
| Edge cases | Crashes | Some handled | Empty list and missing song handled | Smart shuffle explains impossible cases |
| Teamwork | One builder | Uneven | Every feature has an owner and a tester | Features merged smoothly |

## Standards

College Board topics 3.2 (data abstraction), 3.10 (lists); practices 2, 3, 4. AP Classroom topic questions: 3.2, 3.10.

## Teacher notes

- Mini-lesson: indexes in Python vs the exam; trace a traversal both ways.
- Sample solution and Debrief guide: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/unit-3/).
