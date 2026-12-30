---
title: "SQL Introduction"
slug: sql-introduction
track: sql
description: "What SQL is, what relational databases, tables, rows and columns are, the main SQL commands, and your first query run right in the browser."
keywords: [sql introduction, what is sql, sql for beginners, relational database, sql tutorial]
updated: 2026-12-27
faq:
  - q: "What does SQL stand for?"
    a: "Structured Query Language. It is the standard language for storing, reading and changing data in relational databases."
  - q: "Is SQL the same in every database?"
    a: "The core (SELECT, INSERT, UPDATE, DELETE, JOIN) is standard across PostgreSQL, MySQL, SQL Server, Oracle and SQLite. Each adds its own extra functions and small syntax differences."
  - q: "Is SQL hard to learn?"
    a: "The basics are quick to learn because SQL reads like English. You can write useful queries after a few lessons."
---

**SQL** (Structured Query Language) is how you talk to a **relational database**: you ask questions and change data using English-like commands.

## Tables, rows and columns

A relational database stores data in **tables**. Each **row** is one record and each **column** is one field.

| id | name | city | country |
| --- | --- | --- | --- |
| 1 | Ayesha Khan | Karachi | Pakistan |
| 2 | Liam Smith | London | UK |

Tables are linked with **keys**: an `orders` table stores `customer_id` to point at a row in `customers`.

## Your first query

The examples on this site run on a small practice database with three tables: `customers`, `products` and `orders`. Press **Try it yourself**, then **Run**.

```sql tryit
SELECT * FROM customers;
```

`SELECT *` means "all columns" and `FROM customers` says which table.

## The main SQL commands

| Command | What it does |
| --- | --- |
| `SELECT` | Read data |
| `INSERT` | Add rows |
| `UPDATE` | Change rows |
| `DELETE` | Remove rows |
| `CREATE TABLE` | Make a new table |
| `ALTER TABLE` | Change a table's structure |
| `DROP TABLE` | Delete a table |

## A slightly bigger question

"Which customers are in Pakistan?"

```sql tryit
SELECT name, city
FROM customers
WHERE country = 'Pakistan';
```

## Where SQL is used

Almost everywhere: websites, banking, analytics, and the cloud's managed databases such as **Amazon RDS**, **Azure SQL Database** and **Google Cloud SQL**, plus warehouses like **BigQuery** and **Amazon Redshift**.

> **Common mistake:** using double quotes for text values. In standard SQL, text goes in **single quotes** (`'Pakistan'`); double quotes are for column and table names.

## Practice

Write a query that shows every product's name and price.
