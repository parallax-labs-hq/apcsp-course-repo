# Python and the Exam Pseudocode

The AP exam doesn't use Python. It uses the College Board's own pseudocode, printed on the **exam reference sheet** that you get during the exam. Get the official sheet from the [AP CSP student handouts](https://apcentral.collegeboard.org/pdf/ap-csp-student-task-directions.pdf) (it's at the back) and keep it next to this page.

This page doesn't copy the sheet. It lists the places where Python and the exam pseudocode **behave differently**, because that's where exam questions catch people.

## Watch out for these

| Idea | In Python | What to check on the reference sheet |
|---|---|---|
| Assignment | `x = 5` | Assignment uses an arrow, and a single equals sign means "is equal to" |
| Equal to | `==` | Equality is a single `=` in the pseudocode |
| Remainder | `%` | Called `MOD` |
| Repeat a set number of times | `for i in range(n):` | A `REPEAT n TIMES` block |
| Repeat until | `while not done:` | `REPEAT UNTIL (condition)` stops when the condition becomes **true**, the opposite of a `while` loop |
| List positions | First item is `my_list[0]` | Lists start at index **1** on this exam |
| Random numbers | `random.randint(1, 6)` | A `RANDOM(a, b)` procedure that includes both ends |
| Logical operators | `and`, `or`, `not` | Written in capitals |
| Procedures | `def name(param):` | A `PROCEDURE` block; `RETURN` sends a value back |
| Output | `print()` | `DISPLAY` |

## Practice

1. Rewrite one loop from Game Night as a `REPEAT UNTIL` loop. Is the condition the same or the opposite?
2. A list holds 5 names. Which index is the last name in Python? On the exam?
3. Do the AP Classroom topic questions for the topic you just finished. They use this pseudocode.

> Next year (2027–28) the College Board is redesigning the course and its pseudocode. This page is for the May 2027 exam.
