---
title: "SQL SELECT"
slug: sql-select
track: sql
description: "Read data with SQL SELECT - choose columns, rename them with AS, calculate new columns, remove duplicates with DISTINCT and limit results."
keywords: [sql select, sql select columns, sql distinct, sql alias as, sql limit]
updated: 2026-12-27
faq:
  - q: "What does SELECT * mean?"
    a: "It returns every column of the table. In real applications, list the columns you need instead; it is faster and safer if the table changes."
  - q: "How do I rename a column in the result?"
    a: "Use AS, for example SELECT price * 1.18 AS price_with_tax FROM products."
  - q: "How do I get only the first few rows?"
    a: "Use LIMIT in PostgreSQL, MySQL and SQLite (LIMIT 5), TOP in SQL Server (SELECT TOP 5 ...), or FETCH FIRST 5 ROWS ONLY in standard SQL."
---

`SELECT` reads data from a table. It is the command you'll use most.

## Choose columns

```sql tryit
SELECT name, country
FROM customers;
```

## Rename with AS

```sql tryit
SELECT name AS product, price AS price_usd
FROM products;
```

## Calculated columns

```sql tryit
SELECT name,
       price,
       ROUND(price * 1.18, 2) AS price_with_tax
FROM products;
```

## Remove duplicates with DISTINCT

```sql tryit
SELECT DISTINCT country
FROM customers;
```

## Limit the number of rows

```sql tryit
SELECT name, price
FROM products
LIMIT 3;
```

## Count rows

```sql tryit
SELECT COUNT(*) AS total_customers
FROM customers;
```

## The order SQL actually runs in

You **write** `SELECT … FROM … WHERE … ORDER BY … LIMIT`, but the database **runs** it like this:

1. `FROM`: pick the table
2. `WHERE`: filter rows
3. `SELECT`: choose and compute columns
4. `ORDER BY`: sort
5. `LIMIT`: cut the list

That's why you can't use a column alias from `SELECT` inside `WHERE`.

> **Common mistake:** a trailing comma before `FROM`, as in `SELECT name, price, FROM products`. It is a syntax error.

## Practice

Show each product's name and its price in cents (price × 100), named `price_cents`.
