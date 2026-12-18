---
title: Packet Post Office
subtitle: Project 5.1 · the Internet
stats: ["5 | class periods", "1 | message split into packets", "4 | routers (people)", "1 | packet program"]
---

# Packet Post Office

> **Your mission**
>
> Your class becomes the Internet. Split a message into **packets**, address them, and pass them through human "routers" that each choose a path. Then write a program that splits and reassembles messages, even when packets arrive out of order or go missing.
>
> Every video, message and game update you get today traveled like this.

## Briefing

1. When you send a photo to a friend across the country, what do you think happens between your phone and theirs?
2. Why might a long message be easier to send in small pieces?

## Mission questions

1. How does data travel across the Internet in **packets**, and why can packets take different routes?
2. What are **protocols**, and why does it matter that the Internet's protocols are open?
3. How has the Internet been able to grow to billions of devices (**scalability**)?

## Learn it

- A **computing device** connects to others to form a **network**; the **Internet** is a network of networks.
- Data is split into **packets**, each with a header (where from, where to, which piece it is). **Routers** forward packets toward their destination; packets can take different **routes** and arrive out of order, and the receiver reassembles them.
- **Protocols** are agreed rules. **IP** handles addresses and routing; **TCP** makes delivery reliable (resend lost packets, put them in order); **UDP** is faster but doesn't guarantee delivery. **HTTP** is the protocol of the Web, which runs on top of the Internet.
- **Bandwidth** is how much data can move per second; **latency** is delay.
- Official reading: the [Internet Society's brief history of the Internet](https://www.internetsociety.org/internet/history-internet/brief-history-internet/).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Unplugged: write a message on 8 numbered index-card packets with to/from addresses. Routers pass them along paths on the floor map; one router is "slow". Record arrival order. | Message rebuilt |
| 2 | Add a rule: the receiver asks for any missing packet number to be resent (that's TCP's idea). Run again with one lost packet. | Recovery works |
| 3 | Code `split_message(text, size)` → a list of packets (number + data), and `shuffle` them | Packets printed |
| 4 | Code `reassemble(packets)` that sorts by number and reports missing numbers | Works with lost and shuffled packets |
| 5 | Explain your design in protocol terms. Debrief. | Peer review |

## Requirements

- The unplugged run recorded (arrival order, lost packet recovery).
- Split and reassemble procedures with list parameters, tested on shuffled and missing packets.
- A one-page explanation using packet, route, router, protocol, TCP, IP and scalability.

## Debrief

1. Answer each mission question with evidence from the unplugged run and your program.
2. Why does a video call use something like UDP while a file download uses TCP?
3. **Impact:** the Internet's protocols are open so anyone can build on them. Who benefits, and what risks come with that openness?

## Turn in

Run notes, program, explanation, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Unplugged run | Not recorded | Arrival order only | Arrival order and lost-packet recovery recorded | Explains why packets took different routes |
| Code | Doesn't run | Splits but can't reassemble shuffled packets | Splits and reassembles shuffled packets, reports missing | Handles duplicates, empty input and re-sends |
| Explanation | Missing | Some terms misused | Uses all 7 terms correctly | Ties each term to a line of their code |

## Standards

College Board topic 4.1 (the Internet); practices 1, 5. AP Classroom topic questions: 4.1.

## Teacher notes

- Floor map with 4–6 router stations. This project previews AP Networking, the next course in the pathway.
- Sample program and Debrief guide: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/#5.1).
