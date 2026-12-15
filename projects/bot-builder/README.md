# Project · Bot Builder (team build with a Kanban board)

| | |
|---|---|
| **Unit** | Any time after Unit 3 (lists and procedures). Also works in Exploring Computer Science once students can write functions. |
| **Duration** | 3 class periods |
| **CB topics / practices** | 1.2 Benefits of Collaboration; 3.1 Lists; 3.2 Procedures; 3.3 Using Existing Code and Libraries |
| **AI targets** | None scored. Discussion link to [CSP-1](https://ai-ed.omegabluecs.com/cte-ap-csp/#csp-1--how-ai-models-are-built-cb): a random generator follows rules and chance; it doesn't learn. |
| **AI type** | None |
| **No-AI alternative** | Not needed |

**Student guide:** [Bot Builder student guide (PDF)](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/student-guide.pdf), with fillable reflection boxes; the same guide as a [web page](student-guide.md). Give it to each team. It states the mission, the parts, the rules, the checkpoints and the scoring, and leaves the plan to the team. The rest of this page is the teacher guide: a full walkthrough with hints you can give teams when they are stuck. To change the student guide, edit `student-guide.md` and regenerate the PDF with the AI Education guide's `resources/brand/documents/tools/md2pdf.py`.

**Instructor resources:** [Bot Builder solution and Studio web app](https://instructor.parallax-labs.org/apcsp/bot-builder/), sign-in required, for instructors only. It holds the base Python solution, a desktop GUI version and a browser version of the Studio. Never share it with students.

## The task (student-facing)

Your team will build a **Bot Builder**: a Python app that makes a random robot from 24 parts. Each bot gets one **head**, one **body** and one **base**, stacked into one picture, plus a list of its parts (its "traits"). With 8 of each, there are 8 × 8 × 8 = **512 different bots**.

The real goal is learning to build one program **as a team**. You will:

1. **Break the app into tasks** (decomposition).
2. **Put every task on a Kanban board** and give each one an owner.
3. **Build your part** on your own and test it.
4. **Put the parts together** and show your bot collection.

**Turn in:** your team's code, a screenshot of your Kanban board at the end of each period, and 3 bots your app made.

## The parts

All 24 parts are see-through PNG pictures at the same scale, stored in this repository. **Your app loads them from their web addresses.** Don't download and rename them, so every team uses the same files.

Every address follows one pattern:

```
https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/FOLDER/NAME.png
```

| Kind | FOLDER | NAME |
|---|---|---|
| Heads | `heads` | `head-1` to `head-8` |
| Bodies | `bodies` | `body-1` to `body-8` |
| Bases | `bases` | `base-1` to `base-8` |

For example, head 3 is `https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/heads/head-3.png`.

Click any part below to open it. The short names under each picture are trait names your app can use.

**Heads**

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/heads/head-1.png" width="80" alt="head-1, Glare">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/heads/head-1.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/heads/head-2.png" width="80" alt="head-2, Grin">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/heads/head-2.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/heads/head-3.png" width="80" alt="head-3, Scowl">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/heads/head-3.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/heads/head-4.png" width="80" alt="head-4, Worried">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/heads/head-4.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/heads/head-5.png" width="80" alt="head-5, Wink">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/heads/head-5.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/heads/head-6.png" width="80" alt="head-6, Flat">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/heads/head-6.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/heads/head-7.png" width="80" alt="head-7, Crashed">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/heads/head-7.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/heads/head-8.png" width="80" alt="head-8, Heart eyes">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/heads/head-8.png) |
| `head-1`<br>Glare | `head-2`<br>Grin | `head-3`<br>Scowl | `head-4`<br>Worried | `head-5`<br>Wink | `head-6`<br>Flat | `head-7`<br>Crashed | `head-8`<br>Heart eyes |

**Bodies**

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bodies/body-1.png" width="80" alt="body-1, Sentry">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bodies/body-1.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bodies/body-2.png" width="80" alt="body-2, Crate">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bodies/body-2.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bodies/body-3.png" width="80" alt="body-3, Armor">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bodies/body-3.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bodies/body-4.png" width="80" alt="body-4, Orb">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bodies/body-4.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bodies/body-5.png" width="80" alt="body-5, Striker">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bodies/body-5.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bodies/body-6.png" width="80" alt="body-6, Pod">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bodies/body-6.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bodies/body-7.png" width="80" alt="body-7, Hauler">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bodies/body-7.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bodies/body-8.png" width="80" alt="body-8, Rig">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bodies/body-8.png) |
| `body-1`<br>Sentry | `body-2`<br>Crate | `body-3`<br>Armor | `body-4`<br>Orb | `body-5`<br>Striker | `body-6`<br>Pod | `body-7`<br>Hauler | `body-8`<br>Rig |

**Bases**

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bases/base-1.png" width="80" alt="base-1, Thruster cup">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bases/base-1.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bases/base-2.png" width="80" alt="base-2, Twin rockets">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bases/base-2.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bases/base-3.png" width="80" alt="base-3, Hover ring">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bases/base-3.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bases/base-4.png" width="80" alt="base-4, Quad drone">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bases/base-4.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bases/base-5.png" width="80" alt="base-5, Jet engine">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bases/base-5.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bases/base-6.png" width="80" alt="base-6, Glider">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bases/base-6.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bases/base-7.png" width="80" alt="base-7, Hex pad">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bases/base-7.png) | [<img src="https://raw.githubusercontent.com/k0b41t/apcsp-course-repo/main/projects/bot-builder/parts/bases/base-8.png" width="80" alt="base-8, Sphere jet">](https://github.com/k0b41t/apcsp-course-repo/blob/main/projects/bot-builder/parts/bases/base-8.png) |
| `base-1`<br>Thruster cup | `base-2`<br>Twin rockets | `base-3`<br>Hover ring | `base-4`<br>Quad drone | `base-5`<br>Jet engine | `base-6`<br>Glider | `base-7`<br>Hex pad | `base-8`<br>Sphere jet |

**Credit:** the parts were made by the course teacher with an image generator and cleaned up for this project. They are shared with the course under the MIT License.

## Milestones

| Period | Milestone | Check |
|---|---|---|
| 1 · Plan | Tasks broken down, contract written, board set up, every card has one owner | Teacher signs off on your contract and board |
| 2 · Build | Every member's part works on its own | Each card is in **Review** or **Done**, tested by a teammate |
| 3 · Put it together | The whole app makes unique bots | Your team shows 3 bots and their traits |

---

## Period 1 · Break it down and plan

### 1. Understand the app (10 min)

As a team, say what the app does in one sentence. Then answer:

- What are the **inputs**? (The 24 part addresses. Nothing is typed by the user.)
- What does the app **do** with them? (Pick one of each kind, load the pictures, stack them.)
- What are the **outputs**? (One bot picture and its list of traits.)

### 2. Decompose: break the app into tasks (10 min)

Big programs are built from small parts that each do one job. Here is a suggested split for a team of 4. Your team may change it, but every task needs **one owner**.

| Role | Owns | Does one job |
|---|---|---|
| **1 · Parts List** | `part_urls(kind)` | Builds the list of 8 web addresses for `"head"`, `"body"` or `"base"` (use a loop, not 8 typed lines) |
| **2 · Picker** | `pick_traits()` | Picks one random part of each kind and returns them together |
| **3 · Builder** | `build_bot(traits)` | Loads the 3 pictures from their addresses and stacks them into one bot picture |
| **4 · Show and Record** | `save_bot(number, traits, picture)` | Saves the picture as `bot-1.png`, `bot-2.png`… and prints the bot's name and traits |

- **Team of 3:** Parts List and Picker are one person.
- **Team of 5:** add **Collection**: the loop that makes 10 bots and skips any combination the team already made.

### 3. Write the contract (10 min)

A **contract** is what each function takes in and gives back. Once the team agrees on it, everyone can build at the same time, because nobody has to wait to see a teammate's code. Copy this into a comment at the top of your team's main file and change it if your team decides differently:

```python
# CONTRACT (team agreed, period 1)
# part_urls(kind)        kind is "head", "body" or "base"  -> list of 8 address strings
# pick_traits()          no input -> {"head": "head-3", "body": "body-6", "base": "base-2"}
# build_bot(traits)      a traits dictionary -> one picture with all 3 parts stacked
# save_bot(n, traits, picture)  saves bot-n.png and prints "Proto #n" and its traits
```

### 4. Set up the Kanban board (15 min)

Use your class's Kanban board app (or a poster with sticky notes). Make five columns:

| Backlog | To Do | Doing | Review | Done |
|---|---|---|---|---|
| Every task, not started | Chosen for today | Being worked on now | Built and waiting for a teammate to test | Tested and working |

**Rules for the board**

- **One card, one owner.** Put the owner's name on every card.
- **One card in Doing per person.** Finish or move a card before you start another one (this is the "work in progress limit").
- **Done means tested by someone else.** A teammate runs your part and moves the card to Done.
- **Bugs become cards.** When something breaks, write a new card for it.

**Starter cards** (make one card for each, then add your own):

- Parts List: write `part_urls(kind)`
- Picker: write `pick_traits()`
- Builder: load one picture from an address
- Builder: stack three pictures with `build_bot(traits)`
- Show and Record: write `save_bot(number, traits, picture)`
- Team: write the main program that connects everything (period 3)
- Team: make 3 bots and pick your favorite (period 3)

**Before you leave:** every card has an owner, and you've taken a screenshot of the board.

---

## Period 2 · Build your part

### Stand-up (5 min)

Each person answers three questions in under a minute:

1. What did I finish?
2. What will I do today?
3. Is anything blocking me?

Move your card to **Doing**.

### Build and test on your own (35 min)

You don't need your teammates' code to test yours. **Use fake input** that matches the contract:

- **Builder:** test with a traits dictionary you type yourself: `build_bot({"head": "head-2", "body": "body-4", "base": "base-3"})`
- **Show and Record:** test with any picture, like `Image.new("RGBA", (100, 100))`, and made-up traits.
- **Picker:** run `pick_traits()` 10 times and print the results. Do you ever get a name that doesn't exist?
- **Parts List:** print your list and open one address in a browser. Does a part appear?

### Hints for each role

**Parts List.** Build each address from the pattern above with an f-string inside a loop:

```python
f"{BASE_URL}/{folder}/{kind}-{i}.png"   # i goes from 1 to 8
```

`"body"` lives in the folder `"bodies"`, so a small dictionary helps: `{"head": "heads", "body": "bodies", "base": "bases"}`.

**Picker.** `random.choice(a_list)` picks one item from a list. Return a dictionary with the keys `"head"`, `"body"` and `"base"`.

**Builder.** This loads one picture from a web address (Pillow library):

```python
from io import BytesIO
from urllib.request import urlopen
from PIL import Image

def load_picture(url):
    with urlopen(url) as response:
        return Image.open(BytesIO(response.read())).convert("RGBA")
```

Then stack the parts on a see-through canvas, **bottom to top: base, body, head**. These numbers work for every combination:

- Canvas: `Image.new("RGBA", (600, 1200))`
- Center each part: `x = (600 - part.width) // 2`
- Base: its bottom touches the canvas bottom: `y = 1200 - base.height`
- Body: sits on the base, overlapping it by 40 pixels: `y = base_y + 40 - body.height`
- Head: sits on the body the same way, and looks best moved 40 pixels right (`x + 40`)
- Paste with `canvas.alpha_composite(part, (x, y))` so the see-through parts stay see-through.

**Show and Record.** Name each bot `"Proto #1"`, `"Proto #2"`… Save with `picture.save(f"bot-{number}.png")`. Print the name and the traits on one line, using the trait names from the parts table if you like.

### Review (10 min)

When your part works, move your card to **Review**. A teammate runs your part with their own fake input. If it works, they move it to **Done**. If not, they write what happened on the card and move it back to **Doing**.

**Before you leave:** take a screenshot of the board.

---

## Period 3 · Put it together

### Stand-up (5 min)

Same three questions. Is any card still in Doing or Review? Who can help finish it?

### Integrate (25 min)

Put everyone's functions in one program (or import them from each other's files). The main program is short, because the hard work is in the parts:

```python
traits = pick_traits()
picture = build_bot(traits)
save_bot(1, traits, picture)
```

Run it. When something breaks, **don't guess. Find which part broke.** Does `pick_traits()` give names that match the contract? Do the addresses open in a browser? Write a bug card, give it an owner, fix it, and move it across the board.

**Then make a collection:** a loop that makes 10 bots, with no repeats. A set of `(head, body, base)` tuples can remember which combinations you already made.

### Show and reflect (20 min)

1. **Show** your 3 favorite bots and their traits to another team.
2. **Board screenshot:** take the final one.
3. **Reflect** (each person writes 2–3 sentences):
   - Which card did you own, and how did the contract help you build it without waiting?
   - Where did the team get stuck, and how did the board show it?
   - **Is this app AI?** Explain your answer. (Hint: does it learn from examples, or does it follow rules and chance?)

## Requirements

- The app picks one of each kind at random and makes one picture with the parts stacked base, body, head.
- It loads parts from their repository addresses.
- Each team member owns at least one function, with their name in a comment above it.
- Code has comments that explain each function. If anyone used AI help, it's credited in a comment, as in every lesson.
- Three Kanban board screenshots (end of each period) and each person's reflection.

## Scoring

| | 4 | 3 | 2 | 1 |
|---|---|---|---|---|
| **Decomposition and contract** | Clear tasks with one owner each; contract matches the code | Clear tasks; contract mostly matches | Tasks unclear or shared without owners | No plan |
| **Kanban board** | Cards move every period; bugs added as cards; WIP limit kept | Cards move most periods | Board set up but rarely updated | No board |
| **My part** | Works, tested by a teammate, commented | Works and commented | Works with help | Not finished |
| **Integration** | Makes 10 unique bots | Makes bots; repeats possible | Makes one bot | Parts don't connect |
| **Reflection** | Specific examples from the board and the build | Some examples | General statements | Missing |

## Supports and extensions

- **Supports:** pair a newer coder with a teammate as navigator. Give the Builder the canvas numbers above on a card. A team can start with 2 kinds (body and base) and add heads once that works.
- **Rarity:** give each part a weight so some are rare (`random.choices(names, weights=...)`). Make 1,000 bots without saving them and count: do the rare parts show up as often as the weights say? Why not exactly?
- **Gallery:** save all 10 bots into one picture, side by side.
- **Variety:** your team picks one more part kind it would add, and explains how it changes the contract and the number of possible bots.

## Teacher notes

- **Setup:** students need Python 3 with the Pillow library (`pip install pillow`) and internet access to `raw.githubusercontent.com`. Test the class editor first. If it can't load pictures from web addresses, download the `parts` folder once and change the address pattern to the folder path.
- **Kanban board:** use a district-approved board app with school accounts, or a poster and sticky notes. Students don't create personal accounts.
- **What to watch:** the contract is the key idea. Teams that skip it end up waiting on each other in period 2. Point stuck students back to fake input.
- **About the parts:** all 24 were made for the course, so students don't use an image generator (they require users to be 13 or older), and none is used in class.
- **Faces:** these bots are Proto, the high school robot from the guide's learning-robot family, so their screens show faces. The younger robots (Blip, Ping, Jank) show icons only.
