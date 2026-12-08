# Data Scavenger Hunt: Checklist

> **The goal:** use `pandas` to explore World Cup data, then answer "Which country is the most successful?" and "Does the host have an advantage?" with statistics to back you up.

## Step 1: Get Set Up

- [ ] Download the <a href="assets/fai/Data-Scavenger-Hunt-Activity-Template.ipynb" download>Data Scavenger Hunt notebook template</a>
- [ ] Download `tournaments.csv` and `matches.csv` from the [FIFA Dataset](https://github.com/gormes-EPIC/fifa-dataset)
- [ ] Save all three files in the same folder
- [ ] Import `pandas`

## Step 2: Load and Explore the Data

- [ ] Read each CSV into its own dataframe: `tournaments` and `matches`
- [ ] Look at the first few rows and the column names of each
- [ ] Find how many tournaments and how many matches there are
- [ ] Find the column that connects the two tables

<details>
<summary>Stuck? My file won't load.</summary>

- Check that the CSV files are in the same folder as your notebook.
- Check the spelling of the file names, including `.csv`.

</details>

## Step 3: Define Your Questions

- [ ] Write your definition of "most successful" and why you chose it
- [ ] Write your definition of "host advantage" and why you chose it

*There's more than one correct answer. You just need to defend yours.*

## Step 4: Find the Most Successful Country

- [ ] Use aggregate functions to measure success using your definition
- [ ] Sort your results to find the top country
- [ ] Decide how to handle countries listed under more than one name (like Germany)

<details>
<summary>Stuck? Think SQL.</summary>

Think about how you'd answer this with a SQL query using `GROUP BY` and `COUNT`. The `pandas` versions are `.groupby()` and `.count()`, `.sum()`, `.mean()`, or `.max()`.

</details>

## Step 5: Check for a Host Advantage

- [ ] Combine `tournaments` and `matches` so each match knows who hosted that year
- [ ] Compare the host's results to everyone else's, using your definition
- [ ] Decide how to handle 2002, when two countries hosted together

<details>
<summary>Stuck? Combining tables.</summary>

The host country is in `tournaments`, and the match results are in `matches`. Look for a column both tables share, then try `.join()` or `pd.merge()`. This is like a `JOIN` in SQL.

</details>

## Step 6: Write Your Conclusion ✋

- [ ] At the end of your notebook, explain why your data answers each question and what you concluded
- [ ] Include at least one statistic for each question
- [ ] Answer the reflection questions:
    - [ ] How are dataframes similar to or different from SQL databases?
    - [ ] How did you decide what the most successful team was, and how did you decide if a host had an advantage? Defend your choices.

## Step 7: Submit

- [ ] Push your notebook to a GitHub repository
- [ ] Attach the repository to Google Classroom
- [ ] Show your instructor your notebook and walk them through your conclusions

## Extensions (Optional)

- [ ] Make a graph that supports one of your conclusions
- [ ] Answer your own question about the World Cup data
