---
title: "Python Introduction"
slug: python-introduction
track: python
description: "What Python is, what it is used for, why beginners love it, and how to run your first Python program in seconds."
keywords: [python introduction, what is python, python for beginners, first python program]
updated: 2026-12-27
faq:
  - q: "Is Python good for beginners?"
    a: "Yes. Python reads almost like English, needs very little boilerplate and has a huge community, which is why it is the most common first language in schools and universities."
  - q: "What is Python used for?"
    a: "Web back ends, automation and scripting, data analysis, machine learning and AI, cloud tooling, testing, and teaching programming."
  - q: "Which Python version should I learn?"
    a: "Learn Python 3. Python 2 reached end of life in 2020 and is no longer maintained."
---

Python is a general-purpose programming language created by Guido van Rossum and first released in 1991. It is known for clean, readable code: you write less and say more.

## What can you do with Python?

- **Automate boring tasks**: rename hundreds of files, fill spreadsheets, send reports.
- **Build web back ends** with frameworks like Django, Flask and FastAPI.
- **Work with data**: analyse it with pandas, chart it with Matplotlib.
- **Machine learning and AI** with scikit-learn, PyTorch and TensorFlow.
- **Cloud and DevOps**: the AWS, Azure and Google Cloud SDKs all support Python.

## Your first Python program

Press **Try it yourself**, change the text, and press **Run**.

```python tryit
print("Hello, The Code Lens!")
print("2 + 3 =", 2 + 3)
```

`print()` is a built-in function that shows a value on the screen. Text goes inside quotes; numbers don't need them.

## Why Python is easy to read

Python uses **indentation** (spaces at the start of a line) to group code, instead of curly braces. That forces tidy code:

```python tryit
temperature = 31

if temperature > 30:
    print("It's hot, drink water!")
else:
    print("Nice weather.")
```

## Running Python on your computer

1. Install Python 3 from [python.org](https://www.python.org/downloads/) (on Windows, tick **Add python.exe to PATH**).
2. Open a terminal and check the version:

```bash
python --version
```

3. Save code in a file such as `hello.py` and run it:

```bash
python hello.py
```

> **Common mistake:** typing `print "Hello"` without brackets. That was Python 2 syntax; in Python 3 `print` is a function, so it needs `print("Hello")`.

## Practice

Write a program that prints your name on the first line and your favourite number multiplied by 7 on the second line.
