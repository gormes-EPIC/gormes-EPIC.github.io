# Answering a Research Question with Data Lab

![A line graph of US national park visitors from 2000 to 2022, titled "Visitation to US national parks has bounced back since 2020 and is now approaching pre-pandemic attendance levels." Visits drop to 386 million in 2020 and climb back to 475 million in 2022.](assets/fai/example_graph.png)

## Objectives
1. Choose a dataset on a topic that interests you, and write a testable research question it can answer.
2. Clean a dataset by handling missing values, wrong data types, duplicates, and outliers, and keep a cleaning log.
3. Find patterns with `groupby`, pivot tables, and correlation.
4. Tell a data story with three visualizations that move from context, to pattern, to why it matters.
5. Explain the difference between correlation and causation using your own results.

## Vocabulary

| Vocabulary| Description |
| ----------- | ----------- |
| data cleaning | the process of fixing or removing incorrect, missing, duplicate, or inconsistently formatted data |
| missing value | an empty entry in a dataset, shown as `NaN` in `pandas` |
| outlier | a value far from the rest of the data, like a typo or a rare extreme case |
| cleaning log | a list of every change you made to your data and why |
| pivot table | a table that summarizes one column, broken down by two others (like average price by city and year) |
| correlation | how strongly two numeric columns move together, from -1 to 1 |
| visualization | a chart or graph that represents data visually, such as a bar chart, line graph, histogram, or scatter plot |

## Your Task

> **See an example:** [Are Hit Songs Getting Shorter?](https://github.com/gormes-EPIC/spotify_data_example) answers a research question with Spotify's Top 50 charts, following every step of this lab.

### Research Question

1. Choose a dataset on a topic that interests you. It must be **tabular** (rows and columns, like a `.csv` file), not images. [Kaggle Datasets](https://www.kaggle.com/datasets) is a good place to look.
    - *You may want two datasets with a matching column to compare two sets of information.*

2. Write a research question your dataset can answer. Make it specific and testable: *"Do movies with higher budgets earn higher ratings?"* is better than *"What makes a good movie?"* Check with your instructor before moving on.

### Data

3. Save your dataset in the same folder as a new Jupyter Notebook, and load it into a `pandas` **dataframe**.

4. **Explore.** In a markdown cell, describe what each row represents, which columns you'll use, and how many rows and columns there are.

5. **Clean.** Keep a **cleaning log** in a markdown cell: every change you make and why.
    - Missing values
    - Wrong data types, like numbers stored as text
    - Duplicate rows
    - Outliers: decide whether each one is a mistake to remove or a real value to keep
    - Inconsistent formatting, like mismatched capitalization or extra spaces

    *If you find a problem you can't solve, ask your instructor.*

### Analyze

6. Find patterns using `groupby`, a pivot table, and correlation. In a markdown cell, describe what you found.

### Interpret

7. Make **three visualizations** that tell a data story, in this order:
    1. **Context:** what the data looks like overall.
    2. **Pattern:** the main thing you found.
    3. **Why it matters:** what the pattern means for your question.

    Every chart needs a title, labeled axes, and a short markdown explanation. Pick the chart type that fits:
    - **Bar chart:** comparing categories
    - **Line graph:** change over time
    - **Histogram:** the distribution of one variable
    - **Scatter plot:** the relationship between two variables

8. At the end of your notebook, answer your research question with evidence from your analysis and charts. Include a paragraph on **correlation vs. causation**: does your data show that one thing *causes* another, or only that they're related?

## Tips, Tricks, and Resources

- [pandas Notes](#Foundations-of-AI/pandas-Notes): loading, grouping, and making new columns.
- [Kaggle Datasets](https://www.kaggle.com/datasets): filter for `CSV` files, and look for a high **Usability** score.
- [pandas Missing Data Guide](https://pandas.pydata.org/docs/user_guide/missing_data.html)
- [matplotlib Plot Types](https://matplotlib.org/stable/plot_types/index.html)
- Cleaning: `.isna()`, `.dropna()`, `.fillna()`, `.duplicated()`, `.drop_duplicates()`, `.str.strip()`, `.str.lower()`, `pd.to_numeric()`, `.describe()`
- Analyzing: `.groupby()`, `pd.pivot_table()`, `.corr()`
- Make sure you activate your virtual environment before you `pip install pandas matplotlib`.

## Reflection Questions
1. Why did you choose your research question, and how did your dataset make it possible to answer?
2. What problems did you find in your data, and how did cleaning it change your results?
3. Why did you choose each type of chart? How do your three visualizations work together to tell a story?
4. What are the limitations of your conclusion? What other data would help you answer your question more confidently?
5. Did your data show that one thing *causes* another, or only that they are related? How could you test whether it's really a cause?

## How to Submit

Attach your GitHub repository to Google Classroom. Then, show your instructor your GitHub repository with your notebook and present your data story. You will also need to answer the reflection questions.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
