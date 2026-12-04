# Answering a Research Question with Data: Checklist

> **The goal:** pick a dataset you care about, clean it, find patterns, and tell a three-chart data story that answers your own research question.

## Step 1: Choose a Dataset and a Question

- [ ] Find a **tabular** dataset (rows and columns, like a `.csv`) on a topic that interests you
- [ ] Write a specific, testable research question your dataset can answer
- [ ] Check your question with your instructor ✋

<details>
<summary>Stuck? How do I know if my question is testable?</summary>

A testable question names things you can measure with your columns.

- Too vague: *"What makes a good movie?"*
- Testable: *"Do movies with higher budgets earn higher ratings?"*

If you can't point to the columns that would answer it, narrow it down.

</details>

## Step 2: Load and Explore

- [ ] Save your dataset in the same folder as a new Jupyter Notebook
- [ ] Activate your virtual environment and install `pandas` and `matplotlib`
- [ ] Load your dataset into a `pandas` dataframe
- [ ] In a markdown cell, describe what each row represents
- [ ] List the columns you'll use, and how many rows and columns there are

## Step 3: Clean Your Data

- [ ] Start a **cleaning log** in a markdown cell: every change you make and why
- [ ] Handle missing values
- [ ] Fix wrong data types, like numbers stored as text
- [ ] Remove duplicate rows
- [ ] Find outliers, and decide whether each is a mistake to remove or a real value to keep
- [ ] Fix inconsistent formatting, like mismatched capitalization or extra spaces

<details>
<summary>Stuck? I don't know where the problems are.</summary>

- `.info()` shows each column's type and how many values are missing.
- `.describe()` shows the smallest and largest values, which makes outliers easy to spot.
- If you find a problem you can't solve, ask your instructor.

</details>

## Step 4: Find Patterns

- [ ] Use `groupby` to compare groups in your data
- [ ] Make a pivot table
- [ ] Find the correlation between at least two numeric columns
- [ ] In a markdown cell, describe what you found

<details>
<summary>Stuck? What does a correlation number mean?</summary>

It goes from -1 to 1.

- Close to **1**: when one goes up, the other goes up.
- Close to **-1**: when one goes up, the other goes down.
- Close to **0**: no clear relationship.

</details>

## Step 5: Tell Your Data Story ✋

- [ ] Chart 1, **context**: what the data looks like overall
- [ ] Chart 2, **pattern**: the main thing you found
- [ ] Chart 3, **why it matters**: what the pattern means for your question
- [ ] Give every chart a title and labeled axes
- [ ] Add a short markdown explanation under each chart
- [ ] Show your instructor your three charts

<details>
<summary>Stuck? Which chart should I use?</summary>

- **Bar chart:** comparing categories
- **Line graph:** change over time
- **Histogram:** the distribution of one variable
- **Scatter plot:** the relationship between two variables

</details>

## Step 6: Answer Your Question

- [ ] Answer your research question with evidence from your analysis and charts
- [ ] Write a paragraph on **correlation vs. causation**: does your data show that one thing *causes* another, or only that they're related?
- [ ] Answer the reflection questions:
    - [ ] Why did you choose your research question, and how did your dataset make it possible to answer?
    - [ ] What problems did you find in your data, and how did cleaning it change your results?
    - [ ] Why did you choose each type of chart? How do your three visualizations work together to tell a story?
    - [ ] What are the limitations of your conclusion? What other data would help you answer your question more confidently?
    - [ ] Did your data show that one thing *causes* another, or only that they are related? How could you test whether it's really a cause?

## Step 7: Submit

- [ ] Push your notebook to a GitHub repository
- [ ] Attach the repository to Google Classroom
- [ ] Show your instructor your notebook and present your data story

## Extensions (Optional)

- [ ] Combine your dataset with a second one to answer a follow-up question
- [ ] Find a possible hidden cause (a third variable) that could explain your pattern, and check it with your data
