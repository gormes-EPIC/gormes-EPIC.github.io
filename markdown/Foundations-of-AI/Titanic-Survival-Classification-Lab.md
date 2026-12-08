# Titanic Survival Classification Lab

<img src="/assets/fai/titanic.gif">

## Objectives
1. Engineer features (like a title from each name and family size), encode categories, and make a stratified train/test split.
2. Compare a majority-class baseline, logistic regression, and a decision tree or random forest.
3. Evaluate models with accuracy, precision, recall, F1 score, and a confusion matrix.
4. Explain which passenger traits matter most using logistic regression coefficients and feature importance.
5. Use PCA to reduce the features, and explain what you lose in being able to explain the model.

## Vocabulary

| Vocabulary| Description |
| ----------- | ----------- |
| classification | a model that predicts which group (class) something belongs to, like *survived* or *did not survive* |
| feature | a column the model uses to make its prediction, like `age` or `fare` |
| label encoding | turning categories into numbers, like `male` → `0` and `female` → `1` |
| K-nearest neighbors (KNN) | a model that predicts a new point's class by looking at the K closest points in the training data |
| training and testing data | the model learns from the training data, then we check it on testing data it has never seen |
| accuracy score | the number of correct predictions divided by the total number of predictions |
| overfitting | the model memorizes the training data, so it does well on training data but poorly on new data |
| underfitting | the model is too simple, so it does poorly on both training and testing data |
| confusion matrix | a table that counts correct and incorrect predictions for each class |
| F1 score | one score from 0 to 1 that combines precision and recall; higher is better |
| hyperparameter | a setting you choose before training, like the number of neighbors in KNN |
| PCA | Principal Component Analysis; combines many features into fewer new features (principal components) that keep most of the information |

## Your Task

> **Start here:** Download the <a href="assets/fai/Titanic-Survival-Classification-Lab-Template.ipynb" download>Titanic Survival Classification notebook template</a> and the <a href="assets/fai/titanic-dataset.csv" download>Titanic dataset</a>. Save them in the same folder. The template walks you through each step below.

Fun fact: the Titanic dataset is one of the most famous datasets in machine learning, next to MNIST and Iris! You'll build a model that predicts whether a passenger survived.

1. **Set up.** Import `pandas`, `numpy`, `matplotlib.pyplot`, `seaborn`, and `stats` from `scipy`. You'll also need:
    - `from sklearn.neighbors import KNeighborsClassifier`
    - `from sklearn.model_selection import train_test_split`
    - `from sklearn.metrics import confusion_matrix, f1_score`

2. **Load the data.** Read `titanic-dataset.csv` into a dataframe. Remove the extra columns with `df.drop(columns=['id','alive','class','sibsp','parch','who','adult_male','alone'])`.

3. **Find missing values.** Count the missing values in each column. *Tip: Try `.isnull()` with `.sum()`.* You can also see them as a heatmap with `sns.heatmap(df.isnull(), yticklabels=False)`. In a markdown cell, list the 4 columns with missing values and how you think you should handle each one:
    - Drop the whole row or the whole column
    - Replace with the mean, the most common value, or a value based on another column

4. **Clean the data.**
    - `deck` is missing most of its values. Drop the column.
    - `age` is missing a lot, but it could matter. Find the correlation between `age` and the other numerical columns. Then use ANOVA (an F-test) to check if mean `age` is different for each `pclass`. If it is, replace each missing `age` with the mean `age` of that passenger's class.
    - Only 2 rows still have missing data. Drop them.
    - `embarked` and `embark_town` show the same information. Drop `embarked`.

5. **Encode categories.** Use `factorize()` to turn `sex`, `embark_town`, and `survived` into numbers. Replace the original columns with your encoded versions.

6. **Explore survival.** Use `sns.countplot()` to plot:
    - survival overall
    - survival by sex (*Tip: add `hue=`*)
    - survival by passenger class

    In a markdown cell, describe which groups were most likely to survive.

7. **Test relationships.**
    - For `age` and `fare` (continuous variables), find the Pearson correlation coefficient and p-value with `survived`.
    - For `pclass`, `sex`, and `embark_town` (categorical variables), use ANOVA to compare survival across the groups.

    In a markdown cell, explain what the R values, F-scores, and p-values tell you about each feature.

8. **Split the data.** Make `y` the `survived` column and `x` the other 5 features (`pclass`, `sex`, `age`, `fare`, `embark_town`). Split them with `train_test_split()` using `train_size=0.75` and `random_state=55`. Print the length of the full dataset, the training set, and the testing set.

9. **Train a KNN model.** Create a model called `knn` with `KNeighborsClassifier()` and fit it to your training data.

10. **Make a prediction.** Make up a passenger (or use yourself!) with a `pclass`, `sex`, `age`, `fare`, and `embark_town`. Use `knn.predict()` to see if they survive. *Tip: Put your passenger in a DataFrame with the same column names as `x` to avoid a warning.*

11. **Test your model.**
    - Find the accuracy score on the **testing** data and the **training** data with `.score()`.
    - In a markdown cell, decide if your model is overfit, underfit, or neither.

    | Training score | Testing score | Meaning |
    | --- | --- | --- |
    | high | much lower | overfitting |
    | high | about the same | a good fit |
    | low | low | underfitting |

12. **Confusion matrix and F1 score.** Create `conf_matrix` with `confusion_matrix(y_true=y_test, y_pred=...)`, using `knn`'s predictions on `x_test`. Print it with labels using the code below. Then find the F1 score.

    ```python
    class_labels = [str(label) for label in knn.classes_]
    confusion_df = pd.DataFrame(data=conf_matrix,
                                index=[label + " ACTUAL" for label in class_labels],
                                columns=[label + " PREDICTED" for label in class_labels])
    print(confusion_df)
    ```

    In a markdown cell, answer:
    - How many **false positives** are there? (predicted to survive, but did not)
    - How many **false negatives** are there? (predicted to not survive, but did)

13. **Tune the hyperparameters.**
    - **`n_neighbors`** is how many neighbors KNN looks at (default 5). Fewer neighbors can capture more detail but may overfit. More neighbors make a simpler model but may underfit. Train a model for each `n_neighbors` from 2 to 10 and print the training and testing scores.
    - **`weights`** decides if every neighbor counts the same (`"uniform"`, the default) or if closer neighbors count more (`"distance"`). Run the same experiment with `weights="distance"`.
    - Pick the most accurate combination. Make a confusion matrix and find the F1 score for it. In a markdown cell, interpret the results.

14. **Apply PCA.** Scale `x` with `StandardScaler`, then use `PCA` to reduce your 5 features to 2 principal components. Split, train, and score your best KNN model again on the PCA data (same `train_size` and `random_state`). Find its F1 score too.

15. At the end of your notebook, add a short conclusion. Compare your model before and after PCA. Which one would you use, and why?

## Tips, Tricks, and Resources

- [scikit-learn KNeighborsClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsClassifier.html)
- [scikit-learn train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html)
- [scikit-learn PCA](https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html)
- [seaborn countplot](https://seaborn.pydata.org/generated/seaborn.countplot.html)
- Useful tools: `.isnull()`, `.corr()`, `.groupby()`, `.transform("mean")`, `.fillna()`, `.dropna()`, `pd.factorize()`, `stats.pearsonr()`, `stats.f_oneway()`, `.fit()`, `.predict()`, `.score()`.
- `StandardScaler` is in `sklearn.preprocessing`. `PCA` is in `sklearn.decomposition`.
- The F1 score formula, if you want to check `f1_score()` by hand: $F1 = \frac{2 \cdot TP}{2 \cdot TP + FP + FN}$
- Make sure you activate your virtual environment before you `pip install pandas numpy matplotlib seaborn scipy scikit-learn`.

## Reflection Questions
1. How did you handle each column with missing values, and why?
2. Which features had the strongest relationship with survival? What evidence did you use?
3. What do your accuracy scores, confusion matrix, and F1 score tell you about your model?
4. How did changing the hyperparameters and using PCA change your model's performance? Why do you think that happened?

## How to Submit

Attach your GitHub repository to Google Classroom. Then, show your instructor your GitHub repository with your notebook and walk them through your model and conclusion. You will also need to answer the reflection questions.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
