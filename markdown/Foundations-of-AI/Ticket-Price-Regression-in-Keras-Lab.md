# Ticket Price Regression in Keras Lab

![An animation of linear regression. Gray points show ticket prices that drop as the days left before the flight go up. A line starts at a random slant, with dotted lines showing how far off each point is. Epoch by epoch, the line tilts to fit the points while a small loss graph in the corner drops. At the end, the line predicts that a flight with 12 days left costs about 7,500 rupees.](assets/fai/ticket_price_regression.gif)

## Objectives
1. Explore flight data with graphs, and engineer features: drop columns that don't help, turn `stops` into a number, one-hot encode categories, and scale numbers.
2. Build a linear regression model in Keras (one `Dense` layer with one unit), train it, and plot its loss for each epoch.
3. Test your model with mean absolute error (MAE), and explain what that error means in rupees.
4. Experiment with epochs and learning rates, and compare a model with all features to one with only the numeric features.
5. Save your best model, load it back, and use it to predict prices for new flights.

## Vocabulary

| Vocabulary| Description |
| ----------- | ----------- |
| linear regression | a model that predicts a number by multiplying each feature by a weight and adding them up |
| feature engineering | creating or changing features so the model can use them, like turning `"one"` stop into `1` |
| one-hot encoding | turning a category into several 0/1 columns, one per value (`class_Economy`, `class_Business`) |
| scaling | putting features on the same range so no single feature controls training |
| loss | how wrong the model's predictions are; training tries to make it smaller |
| mean absolute error (MAE) | the average distance between the predicted and real prices |
| epoch | one full pass through the training data |
| learning rate | how big a step the model takes each time it updates its weights |

## The Dataset

<a href="assets/fai/ticket-price.csv" download>Download `ticket-price.csv`</a> (about 25 MB). It has **300,153 flights** between India's 6 biggest cities, scraped from the travel site EaseMyTrip from February 11 to March 31, 2022. Prices are in Indian rupees (₹). Original source: [Kaggle Flight Price Prediction](https://www.kaggle.com/datasets/shubhambathwal/flight-price-prediction).

| Column | Description |
| --- | --- |
| `airline` | airline name (6 airlines) |
| `flight` | flight code, like `SG-8709` |
| `source_city` / `destination_city` | where the flight leaves from and lands (6 cities) |
| `departure_time` / `arrival_time` | time of day, like `Morning` or `Late_Night` |
| `stops` | `zero`, `one`, or `two_or_more` |
| `class` | `Economy` or `Business` |
| `duration` | flight length in hours |
| `days_left` | days between booking and the flight |
| `price` | ticket price in rupees. **This is what you predict.** |

## Your Task

> **Start here:** Download the <a href="assets/fai/Linear-Regression-Ticket-Price-Calculator-Lab-Template.ipynb" download>Ticket Price Calculator notebook template</a> and the <a href="assets/fai/ticket-price.csv" download>ticket price dataset</a>. Save them in the same folder. The template walks you through each step below.

1. **Load and explore.** Load `ticket-price.csv` into a dataframe. Drop the unnamed index column. Make at least 3 graphs that show how `price` changes with different features (try `class`, `days_left`, `stops`, and `airline`). In a markdown cell, explain which features seem to matter most.

2. **Engineer features.**
    - Drop columns that won't help. In a markdown cell, explain why. *(Hint: think about `flight`.)*
    - Turn `stops` into a number (0, 1, 2).
    - One-hot encode the other categorical columns.
    - Scale your numeric features.

3. **Split the data.** Make `y` the `price` column and `x` your features. Use 80% for training and 20% for testing with `random_state=42`.

4. **Build and train.** In Keras, a linear regression model is a `Sequential` model with **one** `Dense` layer that has **one** unit. Compile it with the `Adam` optimizer, `mean_squared_error` loss, and `mean_absolute_error` as a metric. Train it, then plot the loss for each epoch.

5. **Test it.** Find the MAE on your testing data. In a markdown cell, explain what that number means in rupees.

6. **Experiment.** Train new models with different epochs and learning rates. Record your results in a markdown table like this:

    | Epochs | Learning rate | Final training loss | Test MAE |
    | --- | --- | --- | --- |
    | 10 | 0.01 | | |
    | 10 | 0.1 | | |
    | 50 | 0.01 | | |

    Try at least 6 combinations. Plot the loss curves for a few of them on the same graph.

7. **Select features.** Train your best settings with only the numeric features (`duration`, `days_left`, `stops`). Compare its test MAE to the model with all features. In a markdown cell, explain the difference.

8. **Export.** Save your best model with `model.save("ticket_model.keras")`. Then load it back with `keras.models.load_model()` and use it to predict the price of at least 3 made-up flights. *Tip: encode and scale your made-up flights the same way as your training data.*

9. At the end of your notebook, add a short conclusion. What is your best model's test MAE? Which features and settings helped most?

## Tips, Tricks, and Resources

- [Keras Sequential model guide](https://keras.io/guides/sequential_model/)
- [TensorFlow: Basic regression tutorial](https://www.tensorflow.org/tutorials/keras/regression)
- Useful tools: `pd.get_dummies()`, `.map()`, `StandardScaler`, `train_test_split`, `keras.optimizers.Adam(learning_rate=...)`, `model.fit(..., validation_split=0.2)`, `history.history["loss"]`, `model.evaluate()`, `keras.models.load_model()`.
- `model.fit()` takes a while on 300,000 rows. Use `batch_size=256` or test ideas on `df.sample(20000)` first.
- If your loss shows `nan` or jumps around, your learning rate is too high.
- Make sure you activate your virtual environment before you `pip install pandas seaborn scikit-learn tensorflow`.

## Reflection Questions
1. Which features did you keep, drop, or change? How did that affect your model?
2. What happened to the loss when the learning rate was too high or too low? When did more epochs stop helping?
3. Is your model accurate enough to use for real ticket prices? Why or why not?
4. Why do new inputs need the same encoding and scaling as your training data?

## How to Submit

Attach your GitHub repository to Google Classroom. Then, show your instructor your GitHub repository with your notebook, and demo a prediction from your exported model. You will also need to answer the reflection questions.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
