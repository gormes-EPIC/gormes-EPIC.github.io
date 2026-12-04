# Creating an Adversarial Game Lab

## Objectives
1. Write a testable research question about how players make mistakes in your Software Engineering game.
2. Turn your game's database records into a training dataset, with one row for each challenge the game gave a player.
3. Train a model that predicts how likely a player is to fail a challenge, and compare it to a simple baseline.
4. Use your model to choose the game's next challenge so it works against the player, and serve it through an API.
5. Test whether the model makes the game harder than random, and explain the results with evidence and limitations.

## Vocabulary

| Vocabulary| Description |
| ----------- | ----------- |
| adversary | an opponent that tries to make you fail; here, a model that picks the challenge you're most likely to fail |
| challenge | one thing the game asks the player to do, like repeating one step of a Simon sequence |
| feature | a value the model uses to make its prediction, like how far into the game the player is |
| label | the answer the model learns to predict; here, whether the player failed the challenge (1) or not (0) |
| baseline | a simple model or rule to compare against, so you know if your real model actually helps |
| data leakage | when information from the testing data sneaks into training, so the model looks better than it really is |
| A/B test | an experiment that compares two versions (A and B) by having people use both and measuring the difference |

## The Idea

In Software Engineering, your team built a game, like **Evil Simon** or **Evil Cookie**, and saved every game to a database. Right now your game picks what comes next at random or by a fixed rule. In this lab, you'll give it a brain: a model that learns **which challenges players tend to fail**, then uses that to pick the one most likely to trip up the player.

A **challenge** is one thing your game asks the player to do. Before you start, decide what one challenge is in your game. 


## Your Task

### Part 1: Research Question

1. Write one testable research question before you write any code. Check both with your instructor before moving on. For example:
    - *"Can a model predict which challenges a player will fail, and does choosing challenges with it make players lose sooner than the game does now?"*

### Part 2: Data

2. **Export your data.** Pull the gameplay records out of your game's database into a `pandas` dataframe. Look at your [Data Design Diagram](#Software-Engineering/Data-Design-Diagram) to remember what each table stores.
    - If your game only saves final scores, not each challenge and how the player did on it, you'll need to add that and collect more games first. Talk to your instructor.

3. **Build your training table.** Make a dataframe with **one row for every challenge** a player faced. Choose at least 4 features, like:
    - how far into the game the player is (round, level, or time)
    - what the challenge was, and what came right before it
    - how hard or fast the challenge was
    - how the player did on recent challenges

    Your label is whether the player **failed** that challenge (1) or passed it (0). In a markdown cell, explain why you picked each feature.

4. **Clean and explore.** Keep a cleaning log in a markdown cell: missing values, broken or unfinished games, and anything strange you remove. Then make at least 2 graphs that show when players fail (for example, fail rate by round).

5. **Split by player.** Split your data into training, validation, and testing sets so that **each player only appears in one set**. *Tip: try `GroupShuffleSplit`.* In a markdown cell, explain why splitting by row instead of by player would be data leakage.

### Part 3: Model

6. **Baseline.** Make a simple rule to beat, such as "players fail more often later in the game." Score it on your validation set.

7. **Train models.** Train a logistic regression model, then a small Keras neural network (one or two hidden layers and a sigmoid output). Compare them to your baseline with ROC-AUC, precision, and recall.

8. **Build the adversary.** Write a function that takes the game so far, tries each possible next challenge, and asks your model how likely the player is to fail it. Have it return the hardest one.
    - Always picking the hardest challenge can make the game impossible or predictable. Add some randomness, or a limit on how hard it gets, so the game stays fun and fair. Explain your choice in a markdown cell.

9. **Plug it into your game.** Save your model, and serve it through a new endpoint (like `/api/next-challenge`) in your game's back end. Have the game ask that endpoint what comes next. Add the endpoint to your [API Contract](#Software-Engineering/API-Contract).

### Part 4: Interpret

10. **A/B test.** Have at least 5 classmates play both versions: **A** is your game as it was, and **B** uses your model. Record how far each player gets in each version. *Tip: switch which version each person plays first, so practice doesn't skew your results.*

11. **Score your final model** once on your untouched testing set. Make a confusion matrix and one graph that compares how far players got in version A and version B.

12. At the end of your notebook, answer your research question in **150–300 words**. Use evidence from your metrics and your A/B test, and include at least one limitation.

## Tips, Tricks, and Resources

- [scikit-learn GroupShuffleSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupShuffleSplit.html)
- [scikit-learn LogisticRegression](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html)
- [Keras Sequential model guide](https://keras.io/guides/sequential_model/)
- Players probably pass most challenges, so your data may be **imbalanced**. Look back at how you handled that in the [Why Did the Model Say No? Lab](#Foundations-of-AI/Why-Did-the-Model-Say-No-Lab).
- Use your [Ticket Price Regression in Keras Lab](#Foundations-of-AI/Ticket-Price-Regression-in-Keras-Lab) as a guide for saving a model and serving it with Flask.
- Useful tools: `pd.read_sql()`, `.groupby()`, `.shift()`, `pd.get_dummies()`, `roc_auc_score`, `confusion_matrix`, `model.predict()`.

## Extensions (Optional)

- Train a separate model for each player, so the game learns each person's weak spots.
- Use response times too. Does a player slow down right before they fail?
- Let the adversary plan several challenges ahead instead of one at a time.

## Reflection Questions
1. Which features mattered most for predicting a failure? What does that tell you about how people play your game?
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
| Data handling | 4 | Names are removed, the training table has one row per challenge, the cleaning log is complete, and the data is split by player. |
| Model | 5 | A baseline, logistic regression, and a Keras model are compared, and the adversary works in the game through an API endpoint. |
| Interpretation | 6 | The A/B test, test-set scores, and graphs answer the research question in 150–300 words, with at least one limitation. |
| Code | 2 | The notebook and game code are readable and run from start to finish. |
