---
title: "SQL ORDER BY"
slug: sql-order-by
track: sql
description: "Sort SQL query results with ORDER BY - ascending and descending order, sorting by several columns, by expressions, and getting the top N rows."
keywords: [sql order by, sql sort, sql desc, sql order by multiple columns, sql top n]
updated: 2026-12-27
faq:
  - q: "What is the default sort order in SQL?"
    a: "Ascending (ASC), from smallest to largest, A to Z, oldest to newest."
  - q: "How do I sort by two columns?"
    a: "List both, for example ORDER BY country, name. Rows are sorted by country first, then by name within each country."
  - q: "Are results sorted if I don't use ORDER BY?"
    a: "No. Without ORDER BY the database can return rows in any order, even if they often look sorted."
---

`ORDER BY` sorts your results.

```sql tryit
SELECT name, price
FROM products
ORDER BY price;
```

## Descending order

```sql tryit
SELECT name, price
FROM products
ORDER BY price DESC;
```

## Sort by several columns

```sql tryit
SELECT country, name
FROM customers
ORDER BY country ASC, name ASC;
```

## Sort by an expression or alias

```sql tryit
SELECT name, price, ROUND(price * 1.18, 2) AS with_tax
FROM products
ORDER BY with_tax DESC;
```

## Top N

Combine `ORDER BY` with `LIMIT` to get the "top" rows:

```sql tryit
SELECT name, price
FROM products
ORDER BY price DESC
LIMIT 3;
```

## Newest first

```sql tryit
SELECT id, customer_id, order_date
FROM orders
ORDER BY order_date DESC
LIMIT 5;
```

> **Common mistake:** relying on the order rows were inserted. Databases don't promise any order without `ORDER BY`, and the order can change after updates, backups or scaling.

## Practice

List customers sorted by the date they joined, newest first, then show only the three oldest customers.
