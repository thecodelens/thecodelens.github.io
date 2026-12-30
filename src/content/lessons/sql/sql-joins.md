---
title: "SQL JOINs"
slug: sql-joins
track: sql
description: "Combine rows from several tables with SQL JOINs - INNER JOIN, LEFT JOIN, joining three tables, table aliases and the difference between join types."
keywords: [sql joins, sql inner join, sql left join, sql join three tables, sql join explained]
updated: 2026-12-27
faq:
  - q: "What is the difference between INNER JOIN and LEFT JOIN?"
    a: "INNER JOIN keeps only rows that have a match in both tables. LEFT JOIN keeps every row from the left table and fills the right side with NULL when there is no match."
  - q: "What is a foreign key?"
    a: "A column that stores the primary key of a row in another table, such as orders.customer_id pointing to customers.id. JOINs usually match on these keys."
  - q: "Can I join more than two tables?"
    a: "Yes. Add one JOIN clause per table, each with its own ON condition."
---

Real databases split data across tables. **JOINs** put it back together.

In our practice database, `orders.customer_id` points to `customers.id`, and `orders.product_id` points to `products.id`.

## INNER JOIN

Returns only rows that match in both tables.

```sql tryit
SELECT orders.id, customers.name, orders.order_date
FROM orders
INNER JOIN customers ON orders.customer_id = customers.id;
```

## Table aliases

Short names make joins easier to read:

```sql tryit
SELECT o.id, c.name, o.quantity
FROM orders AS o
JOIN customers AS c ON o.customer_id = c.id
ORDER BY o.id;
```

(`JOIN` on its own means `INNER JOIN`.)

## Joining three tables

```sql tryit
SELECT c.name AS customer,
       p.name AS product,
       o.quantity,
       p.price * o.quantity AS total
FROM orders o
JOIN customers c ON o.customer_id = c.id
JOIN products  p ON o.product_id  = p.id
ORDER BY total DESC;
```

## LEFT JOIN

Keeps **every** row from the left table, even without a match. Who has never ordered?

```sql tryit
SELECT c.name, o.id AS order_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
```

## Join types at a glance

| Join | Returns |
| --- | --- |
| `INNER JOIN` | Only matching rows from both tables |
| `LEFT JOIN` | All left rows + matches (NULL if none) |
| `RIGHT JOIN` | All right rows + matches |
| `FULL OUTER JOIN` | All rows from both sides |
| `CROSS JOIN` | Every combination of rows |

## JOIN + GROUP BY

```sql tryit
SELECT c.name, COUNT(o.id) AS orders, COALESCE(SUM(p.price * o.quantity), 0) AS spent
FROM customers c
LEFT JOIN orders o   ON o.customer_id = c.id
LEFT JOIN products p ON p.id = o.product_id
GROUP BY c.id
ORDER BY spent DESC;
```

> **Common mistake:** forgetting the `ON` condition or joining on the wrong columns. You get far too many rows, every order paired with every customer. Always join on the key columns.

## Practice

Show each product with the number of times it was ordered, including products that were never ordered.
