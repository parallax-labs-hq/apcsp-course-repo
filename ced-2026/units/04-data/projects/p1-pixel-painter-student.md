---
title: Pixel Painter
subtitle: Project 4.1 · binary and images
stats: ["5 | class periods", "24 | bits per pixel", "16,777,216 | possible colors", "1 | pixel-art gallery"]
---

# Pixel Painter

> **Your mission**
>
> Build a **pixel-art program** that stores a picture as numbers and draws it, then make it show the bits behind every color. Finish with a team gallery and a "bit budget" challenge: the best picture with the fewest bits.
>
> Photos, songs and messages are all just bits. Once you see how, you'll see the limits too.

## Briefing

1. How many different things can you count with 1 light switch? With 2? With 3?
2. Zoom all the way into a photo on your phone. What do you see?

## Mission questions

1. How do **bits** represent numbers, and why does each extra bit double what you can represent?
2. How does a computer represent a **color** and an **image**?
3. What goes wrong when a value needs more bits than it has (**overflow**), or when a decimal can't be stored exactly (**round-off**)?

## Learn it

- A **bit** is 0 or 1. With n bits you can represent 2ⁿ different values. 8 bits (a **byte**) hold 0 to 255.
- **Binary to decimal:** each place is a power of 2: 1, 2, 4, 8, 16, 32, 64, 128. `0b1101` is 8 + 4 + 1 = 13. In Python: `bin(13)` and `int("1101", 2)`.
- **Colors:** RGB uses 0–255 for red, green and blue: 24 bits per pixel. A picture is a grid (a list of lists) of colors. The same bits can mean a number, a letter or a color: what they mean depends on how they're used (abstraction).
- **Overflow:** a fixed-size counter that goes past its maximum wraps around or errors. **Round-off:** `0.1 + 0.2` isn't exactly `0.3` in binary.
- Official help: [bin()](https://docs.python.org/3/library/functions.html#bin), [int()](https://docs.python.org/3/library/functions.html#int), [turtle graphics](https://docs.python.org/3/library/turtle.html) or [Pillow](https://pillow.readthedocs.io/en/stable/) for drawing.

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Binary by hand: count to 31 on five fingers; convert 10 numbers each way | Checked by a teammate |
| 2 | Store an 8×8 picture as a list of lists of RGB values; draw it with turtle or Pillow | Picture appears |
| 3 | Add a "show bits" mode: print each pixel's color in binary. Compute the picture's size in bits. | Size correct |
| 4 | Bit budget: redraw your art with a 2-bit palette (4 colors). How many bits now? What was lost? Demonstrate overflow with an 8-bit counter you code yourself. | Both versions and the overflow demo |
| 5 | Gallery walk, Debrief | Gallery cards with bit counts |

## Requirements

- A picture stored as a list of lists and drawn by your program.
- A binary display of colors, and a correct bit count.
- A reduced-palette version, with the bits saved.
- An overflow demonstration.

## Debrief

1. Answer each mission question with evidence from your program.
2. How many bits would a 1080 × 1920 photo need at 24 bits per pixel? Is that why photos get compressed?
3. **Impact:** a sensor records temperature in 8 bits. What could go wrong in a heat wave?

## Turn in

Program, gallery card, overflow demo, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Representation | Picture not stored as data | Stored, but bits or counts wrong | List of lists, correct binary display and bit count | Explains the palette's own cost in bits |
| Bit budget and overflow | Missing | One of the two | Reduced palette with bits saved, and an overflow demo | Explains what was lost and why the counter wraps |
| Debrief | Missing | No evidence | Answers backed by program output | Connects to real limits (sensors, image files) |

## Standards

College Board topic 2.1 (binary numbers), with 3.10 (lists); practices 2, 4. AP Classroom topic questions: 2.1.

## Teacher notes

- Answer key for the conversions and bit counts, and a sample program: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/#4.1).
