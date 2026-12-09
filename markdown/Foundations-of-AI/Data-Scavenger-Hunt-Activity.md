# Data Scavenger Hunt
![Scoring a goal](assets/fai/fifa.gif)

## Objectives
1. Load and explore a multi-table dataset to locate the information needed to answer a question
2. Combine related data to connect records across tables
3. Use aggregate functions (count, sum, average, max) to summarize data by group 
4. Justify a conclusion with supporting statistics

## Vocabulary

| Vocabulary| Description |
| ----------- | ----------- |
| dataframe | a two-dimensional data structure consisting of rows and columns, much like a SQL table |
| aggregate | summarizing many rows into one value, like a count, sum, average, or max |
| merge | combining two dataframes on a shared column, like a SQL `JOIN` |

## Your Task

> **Start here:** Download the <a href="assets/fai/Data-Scavenger-Hunt-Activity-Template.ipynb" download>Data Scavenger Hunt notebook template</a>. It walks you through each step below.

You'll use World Cup data to answer two questions:
- Which country is the most successful in World Cup history?
- Does the host country have an advantage?

1. Download `tournaments.csv` and `matches.csv` from the [FIFA Dataset](https://github.com/gormes-EPIC/fifa-dataset). Save them in the same folder as your notebook.

2. Using `pandas`, load each file into its own **dataframe**: `tournaments` and `matches`.

3. **Explore the data.** Look at the first few rows and the column names of each dataframe. How many tournaments and matches are there? Which column connects the two tables?

4. **Define the questions.** What does "most successful" mean? What does "host advantage" mean? Write your definitions in a markdown cell. *There's more than one correct answer, but you need to defend yours.*

5. **Find the most successful country.** Use `.groupby()` with aggregate functions like `.count()`, `.sum()`, `.mean()`, and `.max()`. **Think about how you'd write it as a SQL query.**

6. **Check for a host advantage.** The host is in `tournaments` and the results are in `matches`, so combine the two tables first. Then compare the host's results to everyone else's.

7. At the end of your notebook, explain your conclusion for each question. Include **at least one statistic** for each.

## Tips, Tricks, and Resources

- [pandas Notes](#Foundations-of-AI/pandas-Notes): loading, combining, and grouping data.
- Combine tables with `pd.merge()` or `.join()`. This is like a `JOIN` in SQL.

## Reflection Questions
1. How are dataframes similar to or different from SQL databases?
2. How did you decide what the most successful team was, and how did you decide if a host had an advantage? Defend your choices.

## How to Submit

Attach your GitHub repository to Google Classroom. Then, show your instructor your GitHub repository with your notebook and walk them through your conclusions. You will also need to answer the reflection questions.

## Rubric
- **10 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.