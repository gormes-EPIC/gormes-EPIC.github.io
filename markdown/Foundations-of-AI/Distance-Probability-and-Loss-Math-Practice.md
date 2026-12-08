# Distance, Probability, and Loss Math Practice

## Objectives
1. Interpret the slope, intercept, and weights of a linear model, and use it to make predictions.
2. Encode categories and scale features so a model can compare them fairly.
3. Calculate distances and centroids, and use them to cluster and classify points.
4. Compute loss values (MSE and MAE), and explain how learning rate and epochs affect optimization.
5. Calculate probabilities, and use a confusion matrix to find accuracy, precision, recall, and F1 score.
6. Interpret correlation coefficients, F-scores, p-values, and explained variance.

<flash-cards title="Unit 1 Vocabulary">
<flash-card term="slope">How much the prediction changes when the input goes up by 1</flash-card>
<flash-card term="intercept">The prediction when every input is 0</flash-card>
<flash-card term="weight">The slope for one feature in a model that uses more than one feature</flash-card>
<flash-card term="feature">A column the model uses to make its prediction, like <code>age</code> or <code>fare</code></flash-card>
<flash-card term="label encoding">Turning categories into numbers, like <code>male</code> → <code>0</code> and <code>female</code> → <code>1</code></flash-card>
<flash-card term="one-hot encoding">Turning a category into one 0-or-1 column per choice, so no choice looks bigger than another</flash-card>
<flash-card term="scaling">Putting features on the same range so no single feature controls the distance</flash-card>
<flash-card term="z-score">How many standard deviations a value is from the mean: (<i>x</i> − mean) ÷ standard deviation</flash-card>
<flash-card term="distance formula">The straight-line distance between two points: the square root of (<i>x</i>₂ − <i>x</i>₁)² + (<i>y</i>₂ − <i>y</i>₁)²</flash-card>
<flash-card term="clustering">Grouping data points so similar points end up in the same group</flash-card>
<flash-card term="unsupervised learning">Machine learning with no "right answers" given; the model finds patterns on its own</flash-card>
<flash-card term="cluster">One group of similar data points</flash-card>
<flash-card term="centroid">The center point of a cluster, found by averaging all of its points</flash-card>
<flash-card term="K">The number of clusters you ask K-Means to find</flash-card>
<flash-card term="inertia">The sum of the squared distances from each point to its centroid; lower means tighter clusters</flash-card>
<flash-card term="silhouette score">A score from -1 to 1 for how well each point fits its own cluster compared to the next closest one; higher is better</flash-card>
<flash-card term="converged">When the model stops changing (or the loss stops going down), so more steps won't help</flash-card>
<flash-card term="classification">A model that predicts which group (class) something belongs to, like <em>survived</em> or <em>did not survive</em></flash-card>
<flash-card term="K-nearest neighbors (KNN)">A model that predicts a new point's class by a majority vote of the K closest points in the training data</flash-card>
<flash-card term="training and testing data">The model learns from the training data, then we check it on testing data it has never seen</flash-card>
<flash-card term="hyperparameter">A setting you choose before training, like the number of neighbors in KNN</flash-card>
<flash-card term="overfitting">The model memorizes the training data, so it does well on training data but poorly on new data</flash-card>
<flash-card term="underfitting">The model is too simple, so it does poorly on both training and testing data</flash-card>
<flash-card term="parameters">The values a model learns, like the slope and intercept of a line</flash-card>
<flash-card term="loss">A number that measures how wrong a model's predictions are</flash-card>
<flash-card term="mean squared error (MSE)">The average of the squared errors. Big misses count much more.</flash-card>
<flash-card term="mean absolute error (MAE)">The average size of the errors, in the same units as the data</flash-card>
<flash-card term="gradient descent">Lowering the loss by moving each parameter a small step in the direction that makes the loss smaller</flash-card>
<flash-card term="learning rate">How big each step is. Too big overshoots; too small takes many more steps.</flash-card>
<flash-card term="epoch">One pass through all the training data</flash-card>
<flash-card term="probability">How likely something is: the number of ways it can happen ÷ the total number of outcomes</flash-card>
<flash-card term="conditional probability">The probability of something given that something else is true. The order matters.</flash-card>
<flash-card term="confusion matrix">A table that counts correct and incorrect predictions for each class</flash-card>
<flash-card term="accuracy">Correct predictions ÷ all predictions</flash-card>
<flash-card term="precision">Of the things predicted positive, the fraction that really were: TP ÷ (TP + FP)</flash-card>
<flash-card term="recall">Of the things that really were positive, the fraction the model caught: TP ÷ (TP + FN)</flash-card>
<flash-card term="F1 score">One score from 0 to 1 that combines precision and recall; higher is better</flash-card>
<flash-card term="correlation coefficient (r)">A number from -1 to 1. The sign gives the direction, and the size gives the strength.</flash-card>
<flash-card term="p-value">How likely a result this strong would be by random chance. Under 0.05 means the relationship is unlikely to be chance.</flash-card>
<flash-card term="F-score">A number that compares groups. A big F-score with a tiny p-value means the groups really are different.</flash-card>
<flash-card term="PCA">Principal Component Analysis; combines many features into fewer new features (principal components) that keep most of the information</flash-card>
<flash-card term="explained variance">How much of the data's information one principal component keeps</flash-card>
</flash-cards>

## Exercise 1

A taxi company charges using the equation $y = 2.5x + 4$, where $x$ is the number of miles driven and $y$ is the total cost in dollars.

1. What does the slope mean in this situation?
2. What does the intercept mean in this situation?
3. How much does a 10 mile ride cost?

<details>
<summary>Click here to view the answer</summary>

1. The slope ($2.5$) means the cost goes up by **2.50 dollars for every mile** driven.
2. The intercept ($4$) is the **4 dollar starting fee**, the cost before any miles are driven.
3. $y = 2.5(10) + 4 = 25 + 4 = 29$, so the ride costs **29 dollars**.

</details>

## Exercise 2

A student notices that studying 2 hours led to a test score of 50, and studying 6 hours led to a score of 70. Assume the relationship is a straight line.

1. Find the slope.
2. Find the intercept.
3. Write the equation in the form $y = mx + b$.
4. Predict the score for a student who studies 8 hours.

<details>
<summary>Click here to view the answer</summary>

1. $m = \frac{70 - 50}{6 - 2} = \frac{20}{4} = 5$ (each extra hour of studying adds 5 points)
2. Plug in a point: $50 = 5(2) + b$, so $b = 40$ (the predicted score with 0 hours of studying)
3. $y = 5x + 40$
4. $y = 5(8) + 40 = 80$

</details>

## Exercise 3

A phone's battery level is modeled by $y = -12x + 100$, where $x$ is the number of hours since the phone was unplugged and $y$ is the battery percentage.

1. What does the negative slope tell you?
2. What is the battery level after 5 hours?
3. About how many hours until the battery is dead?

<details>
<summary>Click here to view the answer</summary>

1. The battery **loses 12 percentage points every hour**. A negative slope means $y$ goes down as $x$ goes up.
2. $y = -12(5) + 100 = 40$, so the battery is at 40%.
3. Set $y = 0$: $0 = -12x + 100$, so $x = \frac{100}{12} \approx 8.3$ hours.

</details>

## Exercise 4

A linear regression model can use more than one feature. Each feature gets its own **weight** (slope). A model predicts flight prices in rupees (₹):

$$\text{price} = 4000 + 300 \cdot \text{duration} - 60 \cdot \text{days left} + 45000 \cdot \text{business}$$

duration is in hours, days left is the number of days until the flight, and business is 1 for Business class and 0 for Economy.

1. Predict the price of a 2 hour Economy flight booked 10 days early.
2. Predict the price of the same flight in Business class.
3. What does the weight $-60$ mean?

<details>
<summary>Click here to view the answer</summary>

1. $4000 + 300(2) - 60(10) + 45000(0) = 4000$, so **₹4,000**
2. Same, plus $45000$: **₹49,000**
3. Each extra day you book ahead **lowers the price by ₹60**.

</details>

## Exercise 5

A dataset has a `city` column with three values: Delhi, Mumbai, and Chennai.

1. **Label encoding** turns them into Delhi = 0, Mumbai = 1, Chennai = 2. Why could this confuse a linear regression model?
2. Write the **one-hot encoded** columns for each city.
3. `stops` has the values zero, one, and two_or_more. Why is it OK to turn this column into 0, 1, 2?

<details>
<summary>Click here to view the answer</summary>

1. The model treats the numbers as amounts, so it thinks Chennai is "twice" Mumbai. Cities don't have an order like that.
2. One-hot encoding:

| city | city_Delhi | city_Mumbai | city_Chennai |
| --- | --- | --- | --- |
| Delhi | 1 | 0 | 0 |
| Mumbai | 0 | 1 | 0 |
| Chennai | 0 | 0 | 1 |

3. Stops have a real order and size: 2 stops really is more than 1.

</details>

## Exercise 6

Find the distance between the points $(1, 2)$ and $(4, 6)$.

Use the distance formula $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$

<details>
<summary>Click here to view the answer</summary>

$d = \sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{9 + 16} = \sqrt{25} = 5$

</details>

## Exercise 7

A K-Means cluster has three points: $(1, 2)$, $(3, 4)$, and $(5, 0)$.

1. Find the **centroid** (the average of the points).
2. Find the cluster's **inertia**: the sum of the squared distances from each point to the centroid.

<details>
<summary>Click here to view the answer</summary>

1. Average the x's and the y's: $\left(\frac{1 + 3 + 5}{3}, \frac{2 + 4 + 0}{3}\right) = (3, 2)$
2. Squared distances to $(3, 2)$:

| Point | Squared distance |
| --- | --- |
| $(1, 2)$ | $(-2)^2 + 0^2 = 4$ |
| $(3, 4)$ | $0^2 + 2^2 = 4$ |
| $(5, 0)$ | $2^2 + (-2)^2 = 8$ |

Inertia $= 4 + 4 + 8 = 16$

</details>

## Exercise 8

K-Means groups points by repeating two steps: **assign** each point to its closest centroid, then **update** each centroid to the average of its points.

| Point | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| Location | $(0, 0)$ | $(2, 0)$ | $(1, 3)$ | $(6, 5)$ | $(8, 5)$ | $(7, 8)$ |

The two starting centroids are $C_1 = (1, 0)$ and $C_2 = (7, 7)$.

1. Assign each point to its closest centroid.
2. Update both centroids.
3. Assign the points again using the new centroids. Does anything change? What does that mean?

<details>
<summary>Click here to view the answer</summary>

1. Comparing squared distances is enough to find the closest one:

| Point | To $C_1 = (1, 0)$ | To $C_2 = (7, 7)$ | Closest |
| --- | --- | --- | --- |
| A | $1$ | $98$ | $C_1$ |
| B | $1$ | $74$ | $C_1$ |
| C | $9$ | $52$ | $C_1$ |
| D | $50$ | $5$ | $C_2$ |
| E | $74$ | $5$ | $C_2$ |
| F | $100$ | $1$ | $C_2$ |

2. $C_1 = \left(\frac{0 + 2 + 1}{3}, \frac{0 + 0 + 3}{3}\right) = (1, 1)$ and $C_2 = \left(\frac{6 + 8 + 7}{3}, \frac{5 + 5 + 8}{3}\right) = (7, 6)$
3. Nothing changes: A, B, and C are still closest to $C_1$, and D, E, and F to $C_2$. The algorithm has **converged**, so K-Means stops.

</details>

## Exercise 9

A K-nearest neighbors (KNN) model predicts a new point's class by a **majority vote** of its K closest points. A new passenger is at $(2, 2)$.

| Passenger | Point | Survived? |
| --- | --- | --- |
| A | $(1, 2)$ | yes |
| B | $(2, 4)$ | no |
| C | $(3, 3)$ | yes |
| D | $(5, 2)$ | no |
| E | $(2, 0.5)$ | no |

Find the distance from the new passenger to each point. Then predict if they survive when K = 1, K = 3, and K = 5.

<details>
<summary>Click here to view the answer</summary>

Sorted by distance: A $= 1$, C $= \sqrt{2} \approx 1.41$, E $= 1.5$, B $= 2$, D $= 3$

| K | Nearest | Vote | Prediction |
| --- | --- | --- | --- |
| 1 | A | 1 yes | **survived** |
| 3 | A, C, E | 2 yes, 1 no | **survived** |
| 5 | all | 2 yes, 3 no | **did not survive** |

Changing K can change the prediction.

</details>

## Exercise 10

Three passengers:

| Passenger | Age | Fare |
| --- | --- | --- |
| A | 20 | 100 |
| B | 60 | 100 |
| C | 20 | 160 |

1. Without scaling, which passenger is closer to A?
2. Scale each value with a **z-score**: $z = \frac{x - \text{mean}}{\text{standard deviation}}$. Age has mean 30 and standard deviation 10. Fare has mean 50 and standard deviation 100.
3. After scaling, which passenger is closer to A?

<details>
<summary>Click here to view the answer</summary>

1. A to B $= 40$, A to C $= 60$. **B** looks closer, even though B is 40 years older.
2. Scaled: A $= (-1, 0.5)$, B $= (3, 0.5)$, C $= (-1, 1.1)$
3. A to B $= 4$, A to C $= 0.6$. Now **C** is closer. Without scaling, the feature with the bigger numbers (fare) controls the distance.

</details>

## Exercise 11

A model made predictions for three data points. Calculate the mean squared error (MSE).

| Actual | Predicted |
| --- | --- |
| 3 | 4 |
| 5 | 5 |
| 8 | 6 |

Use the formula $\text{MSE} = \frac{1}{n}\sum (\text{actual} - \text{predicted})^2$

<details>
<summary>Click here to view the answer</summary>

1. Errors: $3 - 4 = -1$, $5 - 5 = 0$, $8 - 6 = 2$
2. Squared errors: $1, 0, 4$
3. Sum: $5$
4. Divide by $n = 3$: $\text{MSE} = \frac{5}{3} \approx 1.67$

</details>

## Exercise 12

Two models predict the same three values. The actual values are 10, 20, and 30.

- Model A predicts: 12, 18, 30
- Model B predicts: 10, 20, 36

Calculate the MSE and the **mean absolute error** (MAE) for each model. Which model is better?

Use the formula $\text{MAE} = \frac{1}{n}\sum |\text{actual} - \text{predicted}|$

<details>
<summary>Click here to view the answer</summary>

| Model | Errors | MSE | MAE |
| --- | --- | --- | --- |
| A | $2, 2, 0$ | $\frac{8}{3} \approx 2.67$ | $\frac{4}{3} \approx 1.33$ |
| B | $0, 0, 6$ | $\frac{36}{3} = 12$ | $\frac{6}{3} = 2$ |

**Model A** is better on both. MSE punishes Model B's one big miss much more because it squares the errors. MAE is easier to read: Model A is off by about 1.33 on average, in the same units as the data.

</details>

## Exercise 13

A line $y = 2x + 1$ is used to predict the data points $(1, 4)$, $(2, 5)$, and $(3, 7)$. Calculate the MSE.

<details>
<summary>Click here to view the answer</summary>

1. Predictions: $2(1) + 1 = 3$, $2(2) + 1 = 5$, $2(3) + 1 = 7$
2. Errors: $4 - 3 = 1$, $5 - 5 = 0$, $7 - 7 = 0$
3. Squared errors: $1, 0, 0$
4. $\text{MSE} = \frac{1}{3} \approx 0.33$

</details>

## Exercise 14

Why do we **square** the errors when calculating loss instead of just adding them up? Use a model with errors of $+5$ and $-5$ as an example.

<details>
<summary>Click here to view the answer</summary>

If you just add the errors, $+5$ and $-5$ cancel out to $0$, which makes the model look perfect even though both predictions were wrong. Squaring makes every error positive ($25 + 25 = 50$), so errors can't cancel each other out.

</details>

## Exercise 15

A model has one parameter, $m$. Its loss is $L = (m - 3)^2$, and the slope of the loss at any value of $m$ is $2(m - 3)$.

Gradient descent updates the parameter with this rule:

$$\text{new } m = m - (\text{learning rate}) \cdot (\text{slope of loss})$$

Start at $m = 7$ with a learning rate of $0.25$. Perform **three** update steps. What value is $m$ heading toward?

<details>
<summary>Click here to view the answer</summary>

| Step | Current $m$ | Slope $2(m - 3)$ | New $m$ |
| --- | --- | --- | --- |
| 1 | 7 | 8 | $7 - 0.25(8) = 5$ |
| 2 | 5 | 4 | $5 - 0.25(4) = 4$ |
| 3 | 4 | 2 | $4 - 0.25(2) = 3.5$ |

$m$ is heading toward **3**, where the loss is $0$ (its minimum). The steps get smaller as the model gets closer because the slope of the loss gets smaller.

</details>

## Exercise 16

Repeat Exercise 15, starting at $m = 7$, but use a learning rate of $1$. Perform two update steps. What goes wrong?

<details>
<summary>Click here to view the answer</summary>

1. Slope is $2(7 - 3) = 8$. New $m = 7 - 1(8) = -1$
2. Slope is $2(-1 - 3) = -8$. New $m = -1 - 1(-8) = 7$

The model jumps back and forth between $7$ and $-1$ forever and **never reaches the minimum** at 3. A learning rate that is too large overshoots. A learning rate that is too small would work, but would take many more steps.

</details>

## Exercise 17

A model's loss was recorded after each **epoch** (one pass through the training data):

50, 30, 18, 12, 10, 9.5, 9.4, 9.4

Describe what is happening during training. When would it make sense to stop?

<details>
<summary>Click here to view the answer</summary>

The loss drops a lot at first, then the improvements shrink. By the end, it has leveled off at about 9.4, which means the model has **converged**. Stop around epoch 7. More epochs won't improve the model.

</details>

## Exercise 18

In your own words, explain how a model "learns" using loss and optimization. Use the words **parameters**, **loss**, and **step** in your answer.

<details>
<summary>Click here to view the answer</summary>

Example answer: A model starts with some **parameters** (like the slope and intercept of a line). It makes predictions, and the **loss** measures how wrong those predictions are. Optimization looks at which direction would make the loss smaller and adjusts the parameters a small **step** in that direction. This repeats over and over until the loss stops going down.

</details>

## Exercise 19

A bag has 4 red marbles and 6 blue marbles. You pick one marble at random. What is the probability that it is red?

<details>
<summary>Click here to view the answer</summary>

$P(\text{red}) = \frac{4}{10} = 0.4$

</details>

## Exercise 20

A spam filter looked at 100 emails and recorded whether each one was spam and whether it contained the word "free."

| | Contains "free" | No "free" | Total |
| --- | --- | --- | --- |
| **Spam** | 30 | 10 | 40 |
| **Not Spam** | 5 | 55 | 60 |
| **Total** | 35 | 65 | 100 |

1. What is the probability an email is spam?
2. If an email contains "free," what is the probability it is spam?
3. If an email is spam, what is the probability it contains "free"?

<details>
<summary>Click here to view the answer</summary>

1. $P(\text{spam}) = \frac{40}{100} = 0.4$
2. Only look at the 35 emails that contain "free": $P(\text{spam} \mid \text{free}) = \frac{30}{35} \approx 0.86$
3. Only look at the 40 spam emails: $P(\text{free} \mid \text{spam}) = \frac{30}{40} = 0.75$

Notice that answers 2 and 3 are different. With conditional probability, the order matters.

</details>

## Exercise 21

A model predicted survival for 150 passengers. "Positive" means *survived*.

| | Predicted: did not survive | Predicted: survived |
| --- | --- | --- |
| **Actual: did not survive** | 80 (true negatives) | 10 (false positives) |
| **Actual: survived** | 20 (false negatives) | 40 (true positives) |

Find the:
1. **Accuracy**: correct predictions ÷ all predictions
2. **Precision**: of the passengers predicted to survive, the fraction who did. $\frac{TP}{TP + FP}$
3. **Recall**: of the passengers who survived, the fraction the model caught. $\frac{TP}{TP + FN}$
4. **F1 score**: $\frac{2 \cdot TP}{2 \cdot TP + FP + FN}$

<details>
<summary>Click here to view the answer</summary>

1. Accuracy $= \frac{80 + 40}{150} = 0.8$
2. Precision $= \frac{40}{40 + 10} = 0.8$
3. Recall $= \frac{40}{40 + 20} \approx 0.67$
4. F1 $= \frac{80}{80 + 10 + 20} = \frac{80}{110} \approx 0.73$

Precision and recall are conditional probabilities, like Exercise 20: $P(\text{survived} \mid \text{predicted survived})$ and $P(\text{predicted survived} \mid \text{survived})$.

</details>

## Exercise 22

In a group of 100 passengers, 90 did not survive. A lazy model always predicts "did not survive." Find its accuracy and its F1 score. What does this show?

<details>
<summary>Click here to view the answer</summary>

- Accuracy $= \frac{90}{100} = 0.9$
- It never predicts "survived," so $TP = 0$ and F1 $= 0$.

High accuracy can hide a useless model when one class is much bigger. F1 catches this.

</details>

## Exercise 23

The **correlation coefficient** $r$ goes from $-1$ to $1$. The sign gives the direction, and the size gives the strength. A **p-value** under 0.05 means the relationship is unlikely to be random chance.

Interpret these results for Titanic passengers:

| Feature vs. survived | $r$ | p-value |
| --- | --- | --- |
| `fare` | 0.26 | 0.000001 |
| `age` | -0.08 | 0.02 |

<details>
<summary>Click here to view the answer</summary>

- **`fare`:** weak positive. Higher fares went with more survival, and it's not chance.
- **`age`:** very weak negative. Older passengers survived slightly less. The p-value says it's real, but it's tiny.

A small p-value means a relationship is real, **not** that it's strong.

</details>

## Exercise 24

An **ANOVA F-test** checks if the means of 3 or more groups are different. Mean passenger age by class:

| First | Second | Third |
| --- | --- | --- |
| 38 | 30 | 25 |

The F-score is 57 and the p-value is less than 0.001. What can you conclude? How could this help you fill in missing ages?

<details>
<summary>Click here to view the answer</summary>

The mean age is **significantly different** for each class (big F-score, tiny p-value). So a missing age is better filled with the mean age of that passenger's class than with the overall mean.

</details>

## Exercise 25

**PCA** combines features into new features called principal components. Each component keeps part of the data's information (its **explained variance**). A dataset with 5 features gives these components:

| PC1 | PC2 | PC3 | PC4 | PC5 |
| --- | --- | --- | --- | --- |
| 50% | 25% | 15% | 7% | 3% |

1. How much of the information do you keep with 2 components?
2. How many components do you need to keep at least 90%?
3. Why might a model trained on 2 components score lower than one trained on all 5 features?

<details>
<summary>Click here to view the answer</summary>

1. $50\% + 25\% = 75\%$
2. **3** components: $50\% + 25\% + 15\% = 90\%$
3. It lost 25% of the information. In exchange, the model is simpler and faster.

</details>
