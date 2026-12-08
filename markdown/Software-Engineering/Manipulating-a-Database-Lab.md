# Maintaining a Database Lab

## Objective
1. Interact with a database with multiple tables
2. Use complex operations filters and joins 

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| database | an organized collection of structured data |
| SQLite | a lightweight, serverless, and self-contained C-language library that implements a full-featured SQL database engine |
| table | a SQL database is made up of tables (with contain types columns and rows of records) |
| record | a "row" in a database table | 
| primary key | a specific column (or set of columns) in a database table that uniquely identifies each row or record |
| foriegn key | a column (or group of columns) in one table that links to the primary key of another table| 

## Your Task

In this lab, you will create a database representing the a sample store.

<img src="/assets/swe/store-schema.png">

This database contains 3 tables:
- `customers`
- `orders`
- `products`

For more information, [click here](https://github.com/gormes-EPIC/store_relational_database/blob/main/data_dictionary.pdf) to view the Data Dictionary for the database.

1. Create a new folder for your new `sqlite` database. Then create a new database called `sample_store.db`. 
2. [Click here](https://github.com/gormes-EPIC/store_relational_database) to download the CSVs for each table. 
3. For each table, identify what will be your **primary key** and if there are any **foreign keys** in your database. Then create the table with the `CREATE TABLE` command.  

Here is an example for a table `persons`:

```
CREATE TABLE persons (
  person_ID int PRIMARY KEY,
  last_name varchar(255) NOT NULL,
  first_name varchar(255),
  address varchar(255),
  city varchar(255)
);
```

Here are some examples of column types:

| Vocabulary| Description |
| ----------- | ----------- |
| `int` | Standard integer |
| `decimal(p, s)` | Floating point number where p is total digits and s is digits after the decimal | 
|  `varchar(n)` | Variable-length string up to length n (typically we use this instead of the text option)|
| `date` | Stores only the calendar date (YYYY-MM-DD) |
| `time` | Stores only the time of day. 
| `datetime` | Stores both date and time |
| `boolean` | Stores TRUE or FALSE | 

See a full list [here](https://www.w3schools.com/sql/sql_datatypes.asp). 

**Tip: Create and run a file `.sql` instead of using the terminal to make it easier to keep track of what you are doing**

4. Use the `SELECT` command to double check you imported everything correctly. 

5. Write a `.sql` script of queries to get:
    - The `customer_id` of all customers older than 50
    - How many card transactions were made total
    - The top three largest orders (orders with the most quanity of items)

Remember the written order of a `SELECT` statement.
- `SELECT`: Specifies the columns and aggregate functions (like SUM or COUNT) to return.
- `FROM`: Specifies the table(s) from which to retrieve data.
- `WHERE`: Filters individual rows before any grouping occurs.
- `GROUP BY`: Collects data into groups based on one or more columns.
- `HAVING`: Filters the resulting groups after aggregation (e.g., "only show groups with a count > 5").
- `ORDER BY`: Sorts the final result set in ascending or descending order.

6. Now that we can filter data, what if I wanted to know all of the  unique `product_id` purchased by customers under 50? I would need to use a `JOIN` statement. 

There are 4 kinds of joins in SQL:
- `(INNER) JOIN`: Returns only rows that have matching values in both tables
- `LEFT (OUTER) JOIN`: Returns all rows from the left table, and only the matched rows from the right table
- `RIGHT (OUTER) JOIN`: Returns all rows from the right table, and only the matched rows from the left table
- `FULL (OUTER) JOIN`: Returns all rows when there is a match in either the left or right tab

7. Using `JOIN` find:

  - Find all unique `product_id` purchased by customers under 50
  - The `product_name` of all items purchased by `C0248`
  - The city of each customer who purchased `P077` 
  - This one is tricky!!: 
    - The gender breakdown of orders in the "Sports" category. (Count how many purchases were made by Male/Female customers)

## Tips, Tricks, and Resources

- [Data Source](https://public.tableau.com/app/learn/sample-data)
- [SQL Joins](https://www.w3schools.com/sql/sql_join.asp)


## Extensions

Write additional queries to find out:
1. The total revenue of the top three best selling items
2. The total revenue of people in the loyalty program vs not in the loyalty program 
3. The city where people spent the most money

## Reflection Questions

1. What is the execution order of a `SELECT` statement?
2. What is the difference between an inner join and an outer join?
3. What is the difference between a primary and foreign keys? Why are they important?
4. Can you create a table without a primary key? If so, why is this ill-advised?

## How to Submit

Show your instructor your SQLite database, your SQL script, and your SQL queries.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
