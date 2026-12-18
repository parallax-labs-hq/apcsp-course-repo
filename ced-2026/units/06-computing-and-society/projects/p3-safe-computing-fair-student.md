---
title: Safe Computing Fair
subtitle: Project 6.3 · safe computing
stats: ["5 | class periods", "1 | fair booth per team", "1 | cipher program", "1 | password strength checker"]
---

# Safe Computing Fair

> **Your mission**
>
> Run a booth at a **Safe Computing Fair** for another class. Your booth teaches one big idea (phishing, passwords and multifactor authentication, encryption, or what your phone knows about you) with a **demo program** you build, like a cipher machine or a password strength checker.
>
> You protect your own data best when you can explain to someone else how it gets stolen. This is also where AP Cybersecurity begins.

## Briefing

1. What personal information about you could a stranger find online in 10 minutes? (Think about it; don't search yourself in class.)
2. Have you ever gotten a message that looked real but felt off? What gave it away?

## Mission questions

1. What is **personally identifiable information (PII)**, and how is it collected, combined and used?
2. How do **phishing**, **malware** and **keylogging** work, and what defends against them?
3. How do **encryption** and **multifactor authentication** protect data?

## Learn it

- **PII** identifies a person (name, address, birthday, face). Small pieces combined can identify someone even without a name. Apps collect data through accounts, location, cookies and sensors.
- **Phishing** tricks you into giving up information; **malware** is harmful software; a **keylogger** records keystrokes; a **rogue access point** is a fake Wi-Fi network.
- **Defenses:** strong unique passwords and a password manager, **multifactor authentication** (something you know, have, or are), software updates, antivirus, checking links before clicking.
- **Encryption** scrambles data so only someone with the key can read it. **Symmetric** encryption uses one shared key; **public key** encryption uses a public key to lock and a private key to unlock. A **Caesar cipher** is a simple (and weak) symmetric cipher.
- **Certificate authorities** vouch that a website is who it says it is (the lock icon).
- Official reading: [CISA Secure Our World](https://www.cisa.gov/secure-our-world), [FTC: recognize and avoid phishing](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | Choose your booth topic; plan the demo and a 3-minute talk | Plan approved |
| 2–3 | Build the demo program. Cipher booths: `encrypt(text, key)` and `decrypt(text, key)` with a list or string of letters. Password booths: `strength(password)` that scores length, variety and common-password matches, and never stores or prints what was typed. | Demo tested by another team |
| 4 | Rehearse; make a one-page handout with official links | Handout reviewed |
| 5 | Run the fair; collect one question from each visitor. Debrief. | Visitor questions |

## Requirements

- A working demo program with procedures and tests.
- A handout in your own words with official links.
- No real passwords, ever: visitors type made-up ones.

## Debrief

1. Answer each mission question with evidence from your booth and visitors' questions.
2. Break your own cipher: how would an attacker decrypt a Caesar cipher without the key?
3. **Impact:** stronger encryption protects everyone's privacy, and also hides criminals. Who should decide how strong it can be?

## Turn in

Demo program, handout, visitor questions, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Demo program | Doesn't run | Runs, no procedures or tests | Procedures with tests; never stores what visitors type | Includes the attack or shows why its own method is weak |
| Handout | Missing | Copied text or no official links | Own words with official links | Visitors used it to answer a question at the booth |
| Talk and visitors | Not run | Talk only | Talk and a question from each visitor | Answers show understanding beyond the script |

## Standards

College Board topic 5.6 (safe computing); practices 2, 5, 6. AP Classroom topic questions: 5.6.

## Teacher notes

- This booth previews AP Cybersecurity, later in the pathway.
- Sample cipher and password checker: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/#6.3).
