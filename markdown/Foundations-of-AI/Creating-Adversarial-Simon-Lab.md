# Creating Adversarial Simon Lab

## Objectives
1. Write a testable research question about how players make mistakes in your Adversarial Simon game.
2. Turn your game's database records into a training dataset, with one row for each step a player had to remember.
3. Train a model that predicts how likely a player is to miss a step, and compare it to a simple baseline.
4. Use your model to choose the next color in the game so it works against the player, and serve it through an API.
5. Test whether the model makes the game harder than random, and explain the results with evidence and limitations.

## Vocabulary

| Vocabulary| Description |
| ----------- | ----------- |
| adversary | an opponent that tries to make you fail; here, a model that picks colors you're likely to miss |
| feature | a value the model uses to make its prediction, like how long the sequence is |
| label | the answer the model learns to predict; here, whether the player missed the step (1) or not (0) |
| baseline | a simple model or rule to compare against, so you know if your real model actually helps |
| data leakage | when information from the testing data sneaks into training, so the model looks better than it really is |
| A/B test | an experiment that compares two versions (A and B) by having people use both and measuring the difference |

## The Idea

In Software Engineering, your team built Adversarial Simon and saved every game to a database. Classic Simon picks each new color at random. In this lab, you'll give the game a brain: a model that learns **which steps players tend to miss**, then uses that to pick the color most likely to trip up the player.

Every step follows the same four parts as your other labs: **research question → data → model → interpret.**

## Your Task

### Part 1: Research Question

1. Write one testable research question before you write any code. Check it with your instructor before moving on. For example:
    - *"Can a model predict which step of a sequence a player will miss, and does choosing colors with it make players lose sooner than random?"*

### Part 2: Data

2. **Export your data.** Pull the gameplay records out of your game's database into a `pandas` dataframe. Look at your [Data Design Diagram](#Software-Engineering/Data-Design-Diagram) to remember what each table stores.
    - **Remove player names and emails** before you analyze anything. Use a player ID instead.
    - If your game doesn't save each player's button presses, you'll need to add that and collect more games first. Talk to your instructor.

3. **Build your training table.** Make a dataframe with **one row for every step** a player had to repeat. Choose at least 4 features, like:
    - the step's position in the sequence, and the sequence length
    - the color, and the color before it
    - whether the color repeats the one before it
    - how many times that color already appeared in the sequence

    Your label is whether the player **missed** that step (1) or got it right (0). In a markdown cell, explain why you picked each feature.

4. **Clean and explore.** Keep a cleaning log in a markdown cell: missing values, broken or unfinished games, and anything strange you remove. Then make at least 2 graphs that show when players miss steps (for example, miss rate by position in the sequence).

5. **Split by player.** Split your data into training, validation, and testing sets so that **each player only appears in one set**. *Tip: try `GroupShuffleSplit`.* In a markdown cell, explain why splitting by row instead of by player would be data leakage.

### Part 3: Model

6. **Baseline.** Make a simple rule to beat, such as "players miss steps later in long sequences." Score it on your validation set.

7. **Train models.** Train a logistic regression model, then a small Keras neural network (one or two hidden layers and a sigmoid output). Compare them to your baseline with ROC-AUC, precision, and recall.

8. **Build the adversary.** Write a function that takes the sequence so far, tries each possible next color, and asks your model how likely the player is to miss it. Have it return the hardest color.
    - Always picking the hardest color can make the game impossible or predictable. Add some randomness, or a limit on how hard it gets, so the game stays fun and fair. Explain your choice in a markdown cell.

9. **Plug it into your game.** Save your model, and serve it through a new endpoint (like `/api/next-color`) in your game's back end. Have the game ask that endpoint for each new color. Add the endpoint to your [API Contract](#Software-Engineering/API-Contract).

### Part 4: Interpret

10. **A/B test.** Have at least 5 classmates play both versions: **A** picks colors at random, and **B** uses your model. Record how many rounds each player reaches in each version. *Tip: switch which version each person plays first, so practice doesn't skew your results.*

11. **Score your final model** once on your untouched testing set. Make a confusion matrix and one graph that compares rounds reached in version A and version B.

12. At the end of your notebook, answer your research question in **150–300 words**. Use evidence from your metrics and your A/B test, and include at least one limitation.

## Tips, Tricks, and Resources

- [scikit-learn GroupShuffleSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupShuffleSplit.html)
- [scikit-learn LogisticRegression](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html)
- [Keras Sequential model guide](https://keras.io/guides/sequential_model/)
- Most steps are probably answered correctly, so your data may be **imbalanced**. Look back at how you handled that in the [Why Did the Model Say No? Lab](#Foundations-of-AI/Why-Did-the-Model-Say-No-Lab).
- Use your [Ticket Price Regression in Keras Lab](#Foundations-of-AI/Ticket-Price-Regression-in-Keras-Lab) as a guide for saving a model and serving it with Flask.
- Useful tools: `pd.read_sql()`, `.groupby()`, `.shift()`, `pd.get_dummies()`, `roc_auc_score`, `confusion_matrix`, `model.predict()`.

## Extensions (Optional)

- Train a separate model for each player, so the game learns each person's weak spots.
- Use response times too. Does a player slow down right before they miss?
- Let the adversary pick more than one color at a time, like a whole new sequence.

## Reflection Questions
1. Which features mattered most for predicting a miss? What does that tell you about how people remember sequences?
2. Did your model beat the baseline? By how much, and was it worth the extra work?
3. How did you keep the game fun and fair while still working against the player?
4. What are the limitations of your A/B test? What would make you more confident in the results?

## How to Submit

Attach your GitHub repository to Google Classroom. Then, show your instructor your notebook, demo your game playing against you with the model, and walk them through your A/B test results. You will also need to answer the reflection questions.

## Rubric

**20 points total**

| Category | Points | What full credit looks like |
| --- | --- | --- |
| Research question | 3 | One clear, testable question written before coding. |
| Data handling | 4 | Names are removed, the training table has one row per step, the cleaning log is complete, and the data is split by player. |
| Model | 5 | A baseline, logistic regression, and a Keras model are compared, and the adversary works in the game through an API endpoint. |
| Interpretation | 6 | The A/B test, test-set scores, and graphs answer the research question in 150–300 words, with at least one limitation. |
| Code | 2 | The notebook and game code are readable and run from start to finish. |
