---
title: Squeeze It
subtitle: Project 4.2 · compression
stats: ["5 | class periods", "2 | compression methods", "1 | compressor you build", "1 | recommendation memo"]
---

# Squeeze It

> **Your mission**
>
> Build a **compressor and decompressor** for text and pixel art using run-length encoding, measure how much it saves, then compare it with lossy compression on real photos and write a memo recommending which to use for five real jobs.
>
> Every photo you send and every song you stream has been squeezed. Sometimes something was thrown away to do it.

## Briefing

1. How would you text "aaaaaaaaaabbbbb" to a friend in fewer characters?
2. Why does a video call get blurry when the connection is bad?

## Mission questions

1. How does **lossless** compression shrink data without losing anything?
2. What does **lossy** compression throw away, and why is that sometimes fine?
3. How do you choose between them for a job?

## Learn it

- **Run-length encoding (RLE)** replaces repeats with a count: `aaaabb` → `4a2b`. Decompressing gives back the exact original: **lossless**.
- **Lossy** compression (JPEG photos, most streamed music and video) removes detail people are unlikely to notice. You can't get the original back, but the file is much smaller.
- **Compression ratio** = original size ÷ compressed size. Some data, like random noise, doesn't compress well; RLE can even make it bigger.
- Choose lossless when every bit matters (text, code, medical scans); lossy when size or speed matters more than perfect detail.
- Official help: [Python string methods](https://docs.python.org/3/library/stdtypes.html#string-methods), [zlib](https://docs.python.org/3/library/zlib.html) (a lossless compressor to compare against).

## Build it

| Day | Milestone | Check |
|---|---|---|
| 1 | RLE by hand on 3 strings; write the algorithm in steps | Steps checked |
| 2 | Code `compress(text)` and `decompress(code)`; prove `decompress(compress(x)) == x` on 10 tests | All tests pass |
| 3 | Run RLE on your Pixel Painter art and on ordinary sentences. Compare ratios. Compare with `zlib`. | Ratio table |
| 4 | Lossy: save a photo (one your team took, no faces) at several JPEG quality levels and record file sizes; find where quality gets noticeably worse | Size vs quality table |
| 5 | Memo: lossy or lossless for 5 jobs (medical scan, game texture, legal contract, livestream, music archive). Debrief. | Memo reviewed by another team |

## Requirements

- Working compress and decompress procedures, with round-trip tests.
- A ratio table (RLE, zlib, different kinds of data).
- A lossy size vs quality table.
- The recommendation memo.

## Debrief

1. Answer each mission question with evidence from your tables.
2. Which data got **bigger** with RLE, and why?
3. **Impact:** compression lets people on slow connections use the internet. How does it relate to the digital divide?

## Turn in

Code and tests, tables, memo, Debrief.

## How you'll be scored

| | Beginning | Developing | Proficient | Advanced |
|---|---|---|---|---|
| Compression code | Doesn't work | Works on simple strings only | Round-trips on 10+ tests | Handles digits, multi-digit counts and empty input |
| Evidence | No tables | One table | Ratio table and lossy table | Explains why data got bigger |
| Memo | Missing | Recommendations without reasons | All 5 jobs with reasons | Reasons cite their own measurements |

## Standards

College Board topic 2.2 (data compression), with 3.13 (procedures); practices 1, 2, 5. AP Classroom topic questions: 2.2.

## Teacher notes

- Sample code and memo guide: [instructor site](https://instructor.parallax-labs.org/apcsp/ced-2026/#4.2).
