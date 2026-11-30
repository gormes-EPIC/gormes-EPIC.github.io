# Unit 0 Math Practice

**This assignment is under construction for the 26-27 school year.**

## Objectives
1. Calculate measures of center (mean, median, mode) and spread (range, standard deviation), and explain how missing values change them.
2. Summarize data by group with counts, totals, averages, and rates, and choose a chart that fits a question.
3. Represent data and images as vectors and matrices, and identify their dimensions.
4. Perform basic matrix operations, including addition, scalar multiplication, and transposition, and crop, compress, flip, and rotate a grid of pixels.
5. Describe how transformations such as scaling, rotation, and reflection change a set of points.
6. Use a Venn diagram to organize data and find probabilities.

## Exercise 1

A student's last five quiz scores are: 7, 9, 4, 9, 6. Find the mean, median, mode, and range.

<details>
<summary>Click here to view the answer</summary>

- **Mean:** $(7 + 9 + 4 + 9 + 6) / 5 = 35 / 5 = 7$
- **Median:** Sorted: 4, 6, **7**, 9, 9. The middle value is $7$.
- **Mode:** $9$ (it appears twice)
- **Range:** $9 - 4 = 5$

</details>

## Exercise 2

Find the mean and median of this dataset: 12, 3, 8, 5, 10, 6.

<details>
<summary>Click here to view the answer</summary>

- **Mean:** $(12 + 3 + 8 + 5 + 10 + 6) / 6 = 44 / 6 \approx 7.33$
- **Median:** Sorted: 3, 5, **6**, **8**, 10, 12. With an even number of values, average the two middle values: $(6 + 8) / 2 = 7$

</details>

## Exercise 3

Find the standard deviation of this dataset: 2, 4, 4, 4, 5, 5, 7, 9.

Use the formula $\sigma = \sqrt{\frac{\sum (x - \bar{x})^2}{n}}$

<details>
<summary>Click here to view the answer</summary>

$\sigma = 2$

1. Mean: $\bar{x} = 40 / 8 = 5$
2. Squared distances from the mean: $9, 1, 1, 1, 0, 0, 4, 16$
3. Sum of squared distances: $32$
4. Divide by $n$: $32 / 8 = 4$
5. Square root: $\sqrt{4} = 2$

</details>

## Exercise 4

Five employees at a small company earn these salaries (in thousands of dollars): 40, 45, 50, 55, 500.

Calculate the mean and the median. Which one better describes a "typical" salary at this company, and why?

<details>
<summary>Click here to view the answer</summary>

- **Mean:** $690 / 5 = 138$ thousand
- **Median:** $50$ thousand

The **median** is the better description. The single outlier (500) pulls the mean far above what four of the five employees actually earn, while the median is not affected by how extreme the outlier is.

</details>

## Exercise 5

Two classes took the same test.

- Class A scores: 48, 50, 52
- Class B scores: 20, 50, 80

Both classes have the same mean. Which class has the larger standard deviation? Explain what that tells you without calculating.

<details>
<summary>Click here to view the answer</summary>

**Class B.** Both means are 50, but Class B's scores are much farther from the mean. Standard deviation measures how spread out values are from the mean, so Class B's scores are more spread out (less consistent) than Class A's.

</details>

## Exercise 6

A student's quiz scores are 8, 10, *missing*, 6, *missing*. They were absent for the two missing quizzes.

1. Find the mean of the scores you have.
2. Find the mean if you fill each missing score with 0.
3. Which mean better describes how the student does on quizzes?

<details>
<summary>Click here to view the answer</summary>

1. $(8 + 10 + 6) / 3 = 24 / 3 = 8$
2. $(8 + 10 + 0 + 6 + 0) / 5 = 24 / 5 = 4.8$
3. **The first one (8).** Filling with 0 treats "absent" like "scored zero" and drags the mean down. How you handle missing values can change your results.

</details>

## Exercise 7

Six World Cup matches:

| Team | Goals |
| --- | --- |
| Brazil | 3 |
| Germany | 1 |
| Brazil | 1 |
| Germany | 4 |
| Brazil | 2 |
| Italy | 0 |

Group the rows by team. For each team, find the **count** of matches, the **total** goals, and the **average** goals per match. Which team is "best"?

<details>
<summary>Click here to view the answer</summary>

| Team | Count | Total | Average |
| --- | --- | --- | --- |
| Brazil | 3 | 6 | 2 |
| Germany | 2 | 5 | 2.5 |
| Italy | 1 | 0 | 0 |

It depends on what "best" means. Brazil scored the **most goals**, but Germany scored the **most per match**.

</details>

## Exercise 8

1. Team A won 40 of its 80 matches. Team B won 25 of its 40 matches. Which team is more successful?
2. A country won 6 of its 8 matches when it hosted the World Cup, and 20 of its 50 matches everywhere else. Find both win rates. Does this prove hosts have an advantage?

<details>
<summary>Click here to view the answer</summary>

1. Team A has more wins, but Team B has a higher **win rate**: $\frac{25}{40} = 62.5\%$ vs. $\frac{40}{80} = 50\%$. Rates make teams fair to compare when they played different numbers of matches.
2. Home: $\frac{6}{8} = 75\%$. Away: $\frac{20}{50} = 40\%$. It **suggests** an advantage, but 8 matches is a small sample. Check other host countries before you decide.

</details>

## Exercise 9

Choose the best chart (bar chart, line graph, histogram, or scatter plot) for each question.

1. How did ticket sales change each month this year?
2. Which of 5 countries has the highest average goals per match?
3. How are the heights of 200 students spread out?
4. Do students who study longer get higher test scores?

<details>
<summary>Click here to view the answer</summary>

1. **Line graph** (change over time)
2. **Bar chart** (comparing categories)
3. **Histogram** (the distribution of one variable)
4. **Scatter plot** (the relationship between two variables)

</details>

## Exercise 10

A dataset describes three houses using three features: number of bedrooms, number of bathrooms, and square footage.

| House | Bedrooms | Bathrooms | Square Feet |
| --- | --- | --- | --- |
| 1 | 3 | 2 | 1500 |
| 2 | 4 | 3 | 2200 |
| 3 | 2 | 1 | 900 |

1. Write House 2 as a vector.
2. Write the whole dataset as a matrix.
3. What are the dimensions of the matrix?
4. In this matrix, what does a single row represent? What does a single column represent?

<details>
<summary>Click here to view the answer</summary>

1. $\begin{bmatrix} 4 & 3 & 2200 \end{bmatrix}$
2. $\begin{bmatrix} 3 & 2 & 1500 \cr 4 & 3 & 2200 \cr 2 & 1 & 900 \end{bmatrix}$
3. $3 \times 3$ (3 rows by 3 columns)
4. A **row** is one data point (one house). A **column** is one feature (for example, every house's number of bedrooms).

</details>

## Exercise 11

Give the dimensions (rows × columns) of each of the following.

$A = \begin{bmatrix} 5 & 1 & 8 & 2 \end{bmatrix}$ $\quad B = \begin{bmatrix} 3 \cr 7 \cr 0 \end{bmatrix}$ $\quad C = \begin{bmatrix} 1 & 2 & 3 \cr 4 & 5 & 6 \end{bmatrix}$

<details>
<summary>Click here to view the answer</summary>

- $A$: $1 \times 4$ (a row vector)
- $B$: $3 \times 1$ (a column vector)
- $C$: $2 \times 3$

Remember: dimensions are always written as **rows × columns**.

</details>

## Exercise 12

A grayscale image is 28 pixels tall and 28 pixels wide. Each pixel stores one brightness value.

1. If the image is stored as a matrix, what are its dimensions?
2. How many numbers are needed to store the whole image?
3. If the image is "flattened" into a single column vector, what would its dimensions be?

<details>
<summary>Click here to view the answer</summary>

1. $28 \times 28$
2. $28 \cdot 28 = 784$ numbers
3. $784 \times 1$

</details>

## Exercise 13

A color photo is 400 pixels tall and 600 pixels wide. Each pixel stores 3 values: red, green, and blue (RGB), each from 0 to 255.

1. What is the shape of the image array, written as (height, width, channels)?
2. How many numbers are needed to store the whole image?
3. What color is each pixel? $[255, 0, 0]$, $[0, 0, 0]$, $[255, 255, 255]$, $[255, 255, 0]$

<details>
<summary>Click here to view the answer</summary>

1. $(400, 600, 3)$
2. $400 \cdot 600 \cdot 3 = 720{,}000$ numbers
3. Red, black, white, and yellow (red + green light makes yellow)

`plt.imread()` loads `.png` files with values from 0 to 1 instead, so red is $[1, 0, 0]$.

</details>

## Exercise 14

Use the matrices below to answer the question.

$A = \begin{bmatrix} 1 & 2 \cr 3 & 4 \end{bmatrix}$ $\quad B = \begin{bmatrix} 5 & 0 \cr -1 & 2 \end{bmatrix}$

Find $A + B$.

<details>
<summary>Click here to view the answer</summary>

Add the entries in matching positions:

$A + B = \begin{bmatrix} 1 + 5 & 2 + 0 \cr 3 + (-1) & 4 + 2 \end{bmatrix} = \begin{bmatrix} 6 & 2 \cr 2 & 6 \end{bmatrix}$

</details>

## Exercise 15

Using the same matrices $A$ and $B$ from Exercise 14, find $3A$ and $2A - B$.

<details>
<summary>Click here to view the answer</summary>

Multiply every entry by the scalar:

$3A = \begin{bmatrix} 3 & 6 \cr 9 & 12 \end{bmatrix}$

$2A - B = \begin{bmatrix} 2 & 4 \cr 6 & 8 \end{bmatrix} - \begin{bmatrix} 5 & 0 \cr -1 & 2 \end{bmatrix} = \begin{bmatrix} -3 & 4 \cr 7 & 6 \end{bmatrix}$

</details>

## Exercise 16

A tiny grayscale image has brightness values from 0 (black) to 255 (white):

$G = \begin{bmatrix} 100 & 200 \cr 50 & 250 \end{bmatrix}$

1. Find $0.5G$. What happens to the image?
2. Find $1.2G$. What problem do you run into?

<details>
<summary>Click here to view the answer</summary>

1. $0.5G = \begin{bmatrix} 50 & 100 \cr 25 & 125 \end{bmatrix}$. Every pixel is half as bright, so the image gets **darker**.
2. $1.2G = \begin{bmatrix} 120 & 240 \cr 60 & 300 \end{bmatrix}$. The image gets brighter, but $300$ is above the max of $255$. It gets cut off to $255$ (pure white).

</details>

## Exercise 17

Find the transpose of $C = \begin{bmatrix} 1 & 2 & 3 \cr 4 & 5 & 6 \end{bmatrix}$. How do the dimensions change?

<details>
<summary>Click here to view the answer</summary>

$C^T = \begin{bmatrix} 1 & 4 \cr 2 & 5 \cr 3 & 6 \end{bmatrix}$

The rows become columns, so the dimensions change from $2 \times 3$ to $3 \times 2$.

</details>

## Exercise 18

Can you add a $2 \times 3$ matrix to a $3 \times 2$ matrix? Why or why not?

<details>
<summary>Click here to view the answer</summary>

**No.** Matrix addition only works when both matrices have exactly the same dimensions, because each entry needs a matching entry in the same position to add to.

</details>

## Exercise 19

The image from Exercise 13 has shape $(400, 600, 3)$. Give the shape of each new image.

1. A 100 × 100 crop from the top right corner. Which rows and columns does it keep?
2. Keep every other row and every other column. What fraction of the pixels is left?
3. Keep every 4th row and every 4th column.

<details>
<summary>Click here to view the answer</summary>

1. $(100, 100, 3)$. It keeps rows 0 to 99 and the **last** 100 columns (500 to 599).
2. $(200, 300, 3)$. Half the rows times half the columns leaves $\frac{1}{4}$ of the pixels.
3. $(100, 150, 3)$, which is $\frac{1}{16}$ of the pixels. Fewer pixels make the image look more pixelated.

</details>

## Exercise 20

Think of this matrix as a tiny image, where each number is one pixel:

$M = \begin{bmatrix} 1 & 2 & 3 \cr 4 & 5 & 6 \end{bmatrix}$

1. Flip it left to right.
2. Flip it upside down.
3. Rotate it 90° counterclockwise. What are its new dimensions?

<details>
<summary>Click here to view the answer</summary>

1. $\begin{bmatrix} 3 & 2 & 1 \cr 6 & 5 & 4 \end{bmatrix}$
2. $\begin{bmatrix} 4 & 5 & 6 \cr 1 & 2 & 3 \end{bmatrix}$
3. $\begin{bmatrix} 3 & 6 \cr 2 & 5 \cr 1 & 4 \end{bmatrix}$, which is $3 \times 2$. The last column became the top row.

</details>

## Exercise 21

A triangle has corners at $(1, 1)$, $(3, 1)$, and $(1, 2)$. Every point is **scaled by 2** (both coordinates are multiplied by 2).

1. What are the new corners?
2. Describe how the triangle changed.

<details>
<summary>Click here to view the answer</summary>

1. $(2, 2)$, $(6, 2)$, and $(2, 4)$
2. The triangle keeps the same shape, but every side is twice as long, and every point is twice as far from the origin.

</details>

## Exercise 22

Reflect the point $(2, 3)$:

1. Across the x-axis
2. Across the y-axis

<details>
<summary>Click here to view the answer</summary>

1. Across the x-axis, flip the sign of $y$: $(2, -3)$
2. Across the y-axis, flip the sign of $x$: $(-2, 3)$

</details>

## Exercise 23

Rotating a point 90° counterclockwise around the origin moves $(x, y)$ to $(-y, x)$.

Rotate the point $(3, 1)$ 90° counterclockwise. Does its distance from the origin change?

<details>
<summary>Click here to view the answer</summary>

$(3, 1) \rightarrow (-1, 3)$

The distance does **not** change. Both points are $\sqrt{10}$ away from the origin. Rotations move points around the origin without stretching or shrinking anything.

</details>

## Exercise 24

For each change below, name the transformation (scaling, rotation, or reflection).

1. $(4, 2) \rightarrow (-4, 2)$
2. $(4, 2) \rightarrow (2, 1)$
3. $(4, 2) \rightarrow (-2, 4)$

<details>
<summary>Click here to view the answer</summary>

1. **Reflection** across the y-axis (only the sign of $x$ flipped)
2. **Scaling** by $\frac{1}{2}$ (both coordinates were cut in half)
3. **Rotation** 90° counterclockwise (follows the rule $(x, y) \rightarrow (-y, x)$)

</details>

## Exercise 25

A spam filter checks 50 emails for two words.

- 20 emails contain the word "free."
- 15 emails contain the word "winner."
- 8 emails contain **both** words.

1. How many emails contain **neither** word?
2. What is the probability the email contains "free" **or** "winner"?
3. What is the probability the email contains **exactly one** of the two words?

*Hint: draw a Venn diagram with one circle for "free" and one for "winner," inside a box for all 50 emails.*


<details>
<summary>Click here to view the answer</summary>

Start with the overlap, then subtract it from each circle:

- **Both:** $8$
- **Only "free":** $20 - 8 = 12$
- **Only "winner":** $15 - 8 = 7$
- **Neither:** $50 - (12 + 8 + 7) = 23$

<div style="text-align: center; margin: 1rem 0;">
<svg viewBox="0 0 400 270" width="400" style="max-width: 100%; height: auto;" role="img" aria-label="Filled Venn diagram: 12 only free, 8 both, 7 only winner, 23 neither" font-family="inherit" fill="currentColor">
<rect x="10" y="10" width="380" height="250" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="22" y="34" font-size="15">All 50 emails</text>
<circle cx="155" cy="150" r="85" fill="#3b82f6" fill-opacity="0.3" stroke="#3b82f6" stroke-width="2"/>
<circle cx="245" cy="150" r="85" fill="#ef4444" fill-opacity="0.3" stroke="#ef4444" stroke-width="2"/>
<text x="120" y="56" font-size="15" text-anchor="middle">Has "free"</text>
<text x="280" y="56" font-size="15" text-anchor="middle">Has "winner"</text>
<text x="115" y="157" font-size="22" font-weight="bold" text-anchor="middle">12</text>
<text x="200" y="157" font-size="22" font-weight="bold" text-anchor="middle">8</text>
<text x="285" y="157" font-size="22" font-weight="bold" text-anchor="middle">7</text>
<text x="362" y="246" font-size="22" font-weight="bold" text-anchor="middle">23</text>
</svg>
</div>

1. $23$ emails contain neither word.
2. $\frac{12 + 8 + 7}{50} = \frac{27}{50} = 0.54$
3. $\frac{12 + 7}{50} = \frac{19}{50} = 0.38$

Watch out: if you just add $20 + 15 = 35$, you count the 8 "both" emails twice.

</details>
