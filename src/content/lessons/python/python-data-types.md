---
title: "Python Data Types"
slug: python-data-types
track: python
description: "Python's built-in data types - str, int, float, bool, list, tuple, dict, set and None - how to check a value's type with type(), and how to convert between types."
keywords: [python data types, python type function, python int float str, python type conversion, python casting]
updated: 2026-12-27
faq:
  - q: "What are the main data types in Python?"
    a: "Text (str), numbers (int, float, complex), booleans (bool), sequences (list, tuple, range), mappings (dict), sets (set, frozenset), binary types (bytes) and None."
  - q: "How do I check the type of a variable in Python?"
    a: "Use the built-in type() function, for example type(3.5) returns <class 'float'>. Use isinstance(value, int) to test for a type."
  - q: "How do I convert a string to a number in Python?"
    a: "Use int(\"42\") for whole numbers or float(\"3.14\") for decimals. Converting text that isn't a number raises a ValueError."
---

Every value in Python has a **type**. The type decides what you can do with it: you can add numbers, but you can't add a number to text without converting it.

## The built-in types

| Type | Example | Used for |
| --- | --- | --- |
| `str` | `"hello"` | Text |
| `int` | `42` | Whole numbers |
| `float` | `3.14` | Decimal numbers |
| `bool` | `True`, `False` | Yes/no values |
| `list` | `[1, 2, 3]` | Ordered, changeable collection |
| `tuple` | `(1, 2, 3)` | Ordered, unchangeable collection |
| `dict` | `{"name": "Zara"}` | Key → value pairs |
| `set` | `{1, 2, 3}` | Unique items, no order |
| `NoneType` | `None` | "No value" |

## Checking a type

```python tryit
values = ["cloud", 7, 2.5, True, [1, 2], (3, 4), {"a": 1}, {5, 6}, None]

for v in values:
    print(repr(v).ljust(12), type(v).__name__)
```

## Converting between types

```python tryit
age_text = "25"
age = int(age_text)          # str → int
print(age + 5)

price = float("19.99")       # str → float
print(round(price * 2, 2))

print(str(100) + " users")   # int → str
print(bool(0), bool(42), bool(""), bool("hi"))
```

Empty values (`0`, `""`, `[]`, `{}`, `None`) count as `False`; everything else counts as `True`.

## Mutable vs immutable

- **Immutable** (can't change after creation): `int`, `float`, `str`, `tuple`, `bool`.
- **Mutable** (can change): `list`, `dict`, `set`.

```python tryit
name = "cloud"
upper = name.upper()   # creates a NEW string
print(name, upper)

items = ["a"]
items.append("b")      # changes the SAME list
print(items)
```

> **Common mistake:** `input()` always returns a string. `input("Age: ") + 1` fails with a `TypeError`. Convert first: `int(input("Age: ")) + 1`.

## Practice

Make one variable of each type in the table above and print each with its type name.
