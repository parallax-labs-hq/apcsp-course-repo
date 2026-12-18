---
title: Break the Network
subtitle: Project 5.2 · fault tolerance
stats: ["4 | class periods", "8 | devices on the map", "1 | budget for links", "1 | network that survives any single cut"]
---

# Break the Network

> **Your mission**
>
> Design a network for 8 buildings with a limited budget for links. Then another team tries to break it by cutting links and knocking out routers. Rebuild until your network survives any single failure, and prove it with a program.
>
> The Internet was designed to keep working when parts fail. Here's how.

## Briefing

1. Your home Wi-Fi goes down. What still works, and why?
2. Why do big websites keep working even when one of their data centers has a problem?

## Mission questions

1. What is **redundancy**, and how does it make a network **fault-tolerant**?
2. What does redundancy cost, and how do you decide how much is enough?
3. How can you check whether every device can still reach every other device?

## Learn it

- A **path** is a series of connections between two devices. **Redundancy** adds extra paths, so if one link or device fails, data can go another way: the network is **fault-tolerant**.
- Redundancy costs money and effort. Designers balance cost against how bad a failure would be.
- A **single point of failure** is one link or device whose loss disconnects part of the network.
- To check a network in code, store links as a list of pairs and search outward from one device, marking everything it can reach.

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Design: 8 buildings, at most 10 links. Draw it; build it with yarn between desks or on paper. | Drawing |
| 2 | Attack: another team cuts one link at a time. Record what's disconnected. Find your single points of failure. | Attack log |
| 3 | Code: store links as a list of pairs; write `can_reach(links, a, b)` and a check that removes each link in turn | Program finds the same weak spots |
| 4 | Redesign within budget so no single cut disconnects anything. Prove it with your program. Debrief. | Program reports zero weak spots |

## Debrief

1. Answer each mission question with evidence from your attack log and program.
2. What would it cost to survive **two** cuts at once? Is that worth it for a school? For a hospital?
3. **Impact:** when one cloud provider fails, thousands of apps go down. Is relying on one company a single point of failure for society?

## Turn in

Designs, attack log, program, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Design | Not connected | Connected, has single points of failure | Within budget, survives any single cut | Also survives single router failures, with reasons for each extra link |
| Program | Missing | `can_reach` works, no weak-spot check | Finds the same weak spots as the attack log | Checks links and routers, and two-cut combinations |
| Debrief | Missing | No evidence | Uses attack log and program output | Reasons about cost vs risk with numbers |

## Standards

College Board topic 4.2 (fault tolerance); practices 1, 2. AP Classroom topic questions: 4.2.

## Teacher notes

- Sample reachability program and a minimal fault-tolerant design: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/#5.2).
