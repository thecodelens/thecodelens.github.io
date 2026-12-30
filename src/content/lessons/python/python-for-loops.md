---
title: "Python For Loops"
slug: python-for-loops
track: python
description: "Repeat code with Python for loops - looping over lists, strings and dictionaries, range(), enumerate(), zip(), break, continue and list comprehensions."
keywords: [python for loop, python range, python enumerate, python loop list, python list comprehension]
updated: 2026-12-27
faq:
  - q: "How does range work in Python?"
    a: "range(stop) gives 0 up to stop minus 1, range(start, stop) starts at start, and range(start, stop, step) moves by step. For example range(2, 10, 2) gives 2, 4, 6, 8."
  - q: "How do I get the index in a Python for loop?"
    a: "Use enumerate(), for example for i, item in enumerate(items). It gives the position and the value together."
  - q: "What is the difference between break and continue?"
    a: "break stops the loop completely. continue skips the rest of the current iteration and moves to the next one."
---

A `for` loop repeats code **once for each item** in a sequence.

```python tryit
services = ["EC2", "S3", "Lambda"]

for service in services:
    print("Learning", service)
```

## Looping with range()

```python tryit
for i in range(5):            # 0, 1, 2, 3, 4
    print(i, end=" ")
print()

for day in range(1, 8):       # 1 to 7
    print(f"Day {day}", end=" ")
print()

for n in range(10, 0, -3):    # 10, 7, 4, 1
    print(n, end=" ")
```

## enumerate() and zip()

```python tryit
playlists = ["Fundamentals", "AWS", "Azure", "Google Cloud"]
for number, name in enumerate(playlists, start=1):
    print(number, name)

months = [2, 2, 2, 2]
for name, m in zip(playlists, months):
    print(f"{name}: {m} months")
```

## Looping over a dictionary

```python tryit
prices = {"t3.micro": 0.0104, "t3.small": 0.0208, "t3.medium": 0.0416}
for size, hourly in prices.items():
    print(f"{size:<10} ${hourly * 24 * 30:.2f} per month")
```

*(Example prices only; real prices vary by region.)*

## break and continue

```python tryit
for n in range(1, 20):
    if n % 2 == 0:
        continue          # skip even numbers
    if n > 9:
        break             # stop the loop
    print(n, end=" ")
```

## List comprehensions

A compact way to build a list from a loop:

```python tryit
squares = [n * n for n in range(1, 6)]
print(squares)

big = [s for s in ["vm", "database", "cdn", "kubernetes"] if len(s) > 3]
print(big)
```

> **Common mistake:** changing a list while looping over it, for example removing items. It skips elements. Loop over a copy (`for x in items[:]:`) or build a new list with a comprehension.

## Practice

Print the multiplication table of 7 from 7 × 1 to 7 × 10, then build a list of only the results that are even.
