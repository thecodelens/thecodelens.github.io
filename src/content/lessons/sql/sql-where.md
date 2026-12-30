---
title: "SQL WHERE"
slug: sql-where
track: sql
description: "Filter rows with SQL WHERE - comparison operators, AND, OR, NOT, IN, BETWEEN, LIKE pattern matching and IS NULL."
keywords: [sql where, sql and or, sql in, sql between, sql like, sql is null]
updated: 2026-12-27
faq:
  - q: "What is the difference between = NULL and IS NULL?"
    a: "NULL means \"unknown\", so nothing is ever equal to it, not even NULL. Always write IS NULL or IS NOT NULL."
  - q: "How do I search for text that contains a word?"
    a: "Use LIKE with the % wildcard, for example WHERE name LIKE '%Cloud%'."
  - q: "Is BETWEEN inclusive?"
    a: "Yes. price BETWEEN 10 AND 50 includes 10 and 50."
---

`WHERE` keeps only the rows that match a condition.

```sql tryit
SELECT name, price
FROM products
WHERE price > 50;
```

## Comparison operators

| Operator | Meaning |
| --- | --- |
| `=` | equal |
| `<>` or `!=` | not equal |
| `>` `<` `>=` `<=` | greater / less |

## AND, OR, NOT

```sql tryit
SELECT name, category, price
FROM products
WHERE category = 'Hardware' AND price < 100;
```

```sql tryit
SELECT name, city
FROM customers
WHERE city = 'Karachi' OR city = 'Lahore';
```

Use brackets when mixing `AND` and `OR`:

```sql tryit
SELECT name, category, price
FROM products
WHERE (category = 'Book' OR category = 'Course') AND price < 20;
```

## IN and BETWEEN

```sql tryit
SELECT name, country
FROM customers
WHERE country IN ('UK', 'USA', 'Canada');
```

```sql tryit
SELECT id, order_date
FROM orders
WHERE order_date BETWEEN '2025-10-05' AND '2025-10-15';
```

## LIKE patterns

- `%` = any number of characters
- `_` = exactly one character

```sql tryit
SELECT name FROM customers WHERE name LIKE 'A%';      -- starts with A
```

```sql tryit
SELECT name FROM products WHERE name LIKE '%Hub%';    -- contains Hub
```

## NULL values

```sql
SELECT name FROM customers WHERE city IS NULL;
SELECT name FROM customers WHERE city IS NOT NULL;
```

> **Common mistake:** `WHERE city = NULL` returns nothing, even when cities are missing. Use `IS NULL`.

## Practice

Find all hardware products priced between 30 and 150, then all customers whose name ends in "n".
