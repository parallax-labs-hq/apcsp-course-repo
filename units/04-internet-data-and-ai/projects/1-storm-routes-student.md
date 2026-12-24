---
title: Storm Routes (draft)
subtitle: Unit 4 team project · a network that survives the worst night
stats: ["4 | class periods", "3–4 | teammates", "8 | places to connect", "$45k | budget"]
---

# Storm Routes

> **Your mission**
>
> Design a network that connects eight places in a harbor city and **keeps working when any one link is cut**, on a budget that doesn't quite feel like enough. Prove it with a program, then defend who got the backup links and who didn't.
>
> The Internet stays up because someone paid for a second path. Someone else decided who would wait.

> **Draft for review**
>
> This project is new for 2027–28 and may still change.

**The client:** Kestrel Fiber, the Internet provider for made-up Kestrel Bay. Last winter one storm cut one cable, and the whole Eastside neighborhood was offline for two days.

| Letter | Place | Letter | Place |
|---|---|---|---|
| **H** | Kestrel Fiber's hub, the way out to the Internet | **G** | Gullwing Mall |
| **F** | The Foundry tech district | **C** | Harbor Point Clinic |
| **P** | Pier 9 Arena | **E** | Eastside High School |
| **T** | Old Ferry Terminal | **S** | Eastside Community Shelter |

**Links you can buy** (cost in thousands of dollars). Nothing else can be built.

| Link | Cost | Link | Cost | Link | Cost |
|---|---|---|---|---|---|
| HF | 4 | PT | 3 | PE | 8 |
| HP | 5 | PC | 4 | ES | 3 |
| HT | 6 | TG | 7 | CS | 10 |
| FG | 3 | GC | 4 | TS | 12 |
| FC | 5 | CE | 9 | | |

**Budget: 45.**

## Briefing

1. Draw 4 dots. What's the fewest lines that connect them all? What's the fewest that still connect them after you erase any one line?
2. When you send a photo, does it all have to take the same path?

## Mission questions

1. How do **packets**, **routing** and **redundancy** keep a network working when part of it fails?
2. What's the difference between **bandwidth** and **latency**, and which one does your design change?
3. When there isn't enough money for everyone, **who decides** who gets the backup path?

## Learn it

- **Redundancy** means more than one path between two places. It costs money and buys **fault tolerance**.
- **Dynamic routing:** when a path fails, routers send packets another way, if there is one.
- **Hops** are the links a packet crosses. More hops usually means more latency.
- Download [route_check.py](files/route_check.py). Write your network as a list of links, such as `["HF", "FG"]`. Its procedures tell you which places can reach each other. Read its description first, as you would any library.
- Read more: [how the Internet works (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Draw the cheapest network that connects all eight. Cut each link by hand: who goes dark? | Map 1, its cost, and a failure table |
| 2 | Write `plan_cost(links)` and a loop that removes each link in turn and prints who gets cut off. Use `route_check`. | Program agrees with your hand table |
| 3 | Redesign until no single cut takes anyone offline, within 45. Swap maps with another team: they get **one** cut and **one** dead router. | Map 2 passes; attack results |
| 4 | City meeting: 2 minutes for each team to defend its plan. The others play residents, the clinic and the mall. Debrief. | One change you'd make after listening |

> **AI use**
>
> Draw your maps and write your loop without AI. You may ask the coding assistant to explain an error message; log it. **No-AI path:** use the Python documentation or a teammate.

## Requirements

- Two maps with costs: the cheapest one, and the one that survives any single cut.
- A program with a list of links, a loop that tests every single failure, and a cost procedure.
- A **hop count** from H to every place, before and after the worst cut.
- A half-page plan for the city: who is protected, what it cost, and who still loses out.

## Debrief

1. Answer each mission question with evidence from your maps and program.
2. Which one failure hurts your final plan the most, even though everyone stays connected?
3. **Access:** the shelter uses the least data and costs the most to connect twice. A resident says, "Spend that money downtown." Answer them.
4. Your backup path keeps messages moving. Does it keep them **private**? What would?

## Turn in

- [ ] Both maps, the program and its output.
- [ ] The hop table and the city plan.
- [ ] Your own paragraph: trace one packet from the shelter to the Internet before a cut and after it.
- [ ] The Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| The design | Doesn't connect all eight | Connects all, but one cut takes someone offline, or it's over budget | Survives any single cut within budget | Also survives any single dead router, or is shown to be the cheapest the team could find by comparing several plans |
| The program | Doesn't run | Tests some failures, or the cost is wrong | Tests every single link and matches the hand check | Also tests routers, and uses procedures so any plan can be tested |
| How the Internet works (scored for each person) | Missing | Uses the words without connecting them to the map | Traces a packet before and after a cut, using routing, redundancy and hops correctly | Explains what the backup path costs in latency, and what happens to packets already on the way |
| Who gets served | Not mentioned | Says access matters, without a decision | Names who is protected, who isn't, and why, with costs | Weighs two groups' needs fairly and changes or defends the plan after the city meeting |

## Standards

College Board topics 4.1, 4.2, with 3.1 and 3.2; practices 1.A, 2.B, 3.F, 4.D, 5.A.

## Teacher notes

- **When:** after Lesson 4.1 Day 1. It can stand in for Lesson 4.1 Day 2 (failure and redundancy) and Lesson 4.2 Day 2 (access).
- **Setup:** string or dry-erase boards for maps. Hand out `route_check.py`.
- The access talk is about the made-up city. Don't ask students to share their own home Internet access.
- **Answer key, tested program and every plan that works:** [instructor site](https://instructor.parallax-labs.org/apcsp/2027-28/#storm-routes).
