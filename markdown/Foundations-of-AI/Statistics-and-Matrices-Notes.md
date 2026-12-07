# Statistics and Matrices Notes

These notes cover the math in the [Statistics and Matrices Math Practice](#Foundations-of-AI/Statistics-and-Matrices-Math-Practice). Each topic has a short explanation and a worked example.

## Vocabulary

| Vocabulary | Description |
| --- | --- |
| mean | the average: add the values, then divide by how many there are |
| median | the middle value once the values are in order |
| mode | the value that appears most often |
| range | the largest value minus the smallest |
| standard deviation | how far values usually are from the mean |
| outlier | a value far away from the rest of the data |
| rate | a fraction of the total, like wins ÷ games played |
| vector | a list of numbers in one row or one column |
| matrix | a grid of numbers in rows and columns |
| dimensions | the size of a matrix, written rows × columns |
| transpose | flipping a matrix so its rows become columns |

---

## Center and Spread

The **mean**, **median**, and **mode** describe the center of the data. The **range** describes how spread out it is.

**Example:** Find the mean, median, mode, and range of `3, 8, 5, 8, 11`.

1. **Mean:** $\frac{3 + 8 + 5 + 8 + 11}{5} = \frac{35}{5} = 7$
2. **Median:** put them in order: `3, 5, 8, 8, 11`. The middle value is **8**.
3. **Mode:** 8 appears twice, so the mode is **8**.
4. **Range:** $11 - 3 = 8$

With an **even** number of values, the median is the average of the two middle values. For `4, 10, 6, 2`: in order it's `2, 4, 6, 10`, so the median is $\frac{4 + 6}{2} = 5$.

## Standard Deviation

Standard deviation measures how far the values usually are from the mean. A small standard deviation means the values are bunched together. A large one means they are spread out.

$$\sigma = \sqrt{\frac{\sum (x - \bar{x})^2}{n}}$$

$\bar{x}$ is the mean, $n$ is the number of values, and $\sum$ means "add them all up."

**Example:** Find the standard deviation of `2, 2, 6, 6`.

1. Find the mean: $\frac{2 + 2 + 6 + 6}{4} = 4$
2. Subtract the mean from each value, then square it:

| $x$ | $x - \bar{x}$ | $(x - \bar{x})^2$ |
| --- | --- | --- |
| 2 | $-2$ | 4 |
| 2 | $-2$ | 4 |
| 6 | $2$ | 4 |
| 6 | $2$ | 4 |

3. Add the squares and divide by $n$: $\frac{4 + 4 + 4 + 4}{4} = 4$
4. Take the square root: $\sigma = \sqrt{4} = 2$

Every value is exactly 2 away from the mean, so the standard deviation is 2.

## Outliers: Mean vs. Median

An outlier pulls the mean toward it, but the median barely moves.

**Example:** Five houses on a street sell for (in thousands of dollars) `200, 220, 240, 260, 2000`.

- **Mean:** $\frac{200 + 220 + 240 + 260 + 2000}{5} = 584$
- **Median:** **240**

Four of the five houses cost less than 584, so the mean doesn't describe a typical house. The **median** is better when there are outliers.

## Missing Values

How you handle a missing value changes your answer. Filling it with 0 treats "no data" as "a score of 0."

**Example:** A player's game scores are `6, missing, 9, 9`.

- **Ignore the missing game:** $\frac{6 + 9 + 9}{3} = 8$
- **Fill it with 0:** $\frac{6 + 0 + 9 + 9}{4} = 6$

If the player didn't play that game, **8** better describes how they play. Always explain how you handled missing values.

---

## Summarizing by Group

To compare groups, sort the rows into groups, then **count**, **total**, or **average** each group.

**Example:** Pizza sales at three stores:

| Store | Pizzas |
| --- | --- |
| North | 12 |
| South | 5 |
| North | 8 |
| East | 9 |
| South | 7 |

| Store | Count | Total | Average |
| --- | --- | --- | --- |
| North | 2 | 20 | 10 |
| South | 2 | 12 | 6 |
| East | 1 | 9 | 9 |

North sold the most in total **and** per day. East has only one day of data, so its average is less reliable.

## Rates

Totals can be unfair when groups are different sizes. A **rate** compares them fairly.

**Example:** Team X won 30 of 60 games. Team Y won 18 of 24 games.

- Team X: $\frac{30}{60} = 50\%$
- Team Y: $\frac{18}{24} = 75\%$

Team X has more wins, but Team Y wins a bigger share of its games.

## Choosing a Chart

| Question | Chart |
| --- | --- |
| Compare categories (which store sold the most?) | Bar chart |
| Show change over time (sales each month) | Line graph |
| Show how one variable is spread out (heights of 300 people) | Histogram |
| Show the relationship between two variables (sleep vs. test score) | Scatter plot |

---

## Vectors and Matrices

A **vector** is a list of numbers. A **matrix** is a grid of numbers. Its **dimensions** are written **rows × columns**.

In a dataset, each **row** is one example and each **column** is one feature.

**Example:** Three students, described by age, height (inches), and hours of sleep:

| Student | Age | Height | Sleep |
| --- | --- | --- | --- |
| 1 | 15 | 64 | 8 |
| 2 | 16 | 70 | 6 |
| 3 | 17 | 67 | 7 |

- Student 3 as a vector: $\begin{bmatrix} 17 & 67 & 7 \end{bmatrix}$
- The whole dataset: $\begin{bmatrix} 15 & 64 & 8 \cr 16 & 70 & 6 \cr 17 & 67 & 7 \end{bmatrix}$, which is $3 \times 3$
- A row is one student. A column is one feature, like every student's height.

A **row vector** like $\begin{bmatrix} 4 & 1 \end{bmatrix}$ is $1 \times 2$. A **column vector** like $\begin{bmatrix} 4 \cr 1 \end{bmatrix}$ is $2 \times 1$.

## Images as Matrices

A **grayscale** image is a matrix: one brightness number (0 = black, 255 = white) per pixel.

**Example:** A grayscale image is 32 pixels tall and 32 wide.

- As a matrix: $32 \times 32$
- Numbers needed: $32 \times 32 = 1{,}024$
- **Flattened** into one column: $1{,}024 \times 1$

A **color** image stores 3 numbers per pixel: red, green, and blue. Its shape is **(height, width, channels)**.

**Example:** A color photo is 300 pixels tall and 500 wide.

- Shape: $(300, 500, 3)$
- Numbers needed: $300 \times 500 \times 3 = 450{,}000$
- Some colors: $[0, 0, 255]$ is blue, $[0, 255, 0]$ is green, and $[128, 128, 128]$ is gray.

---

## Adding and Scaling Matrices

To **add** or **subtract** matrices, combine the numbers in the same spot. The matrices must have the **same dimensions**.

To **multiply by a number** (a scalar), multiply every entry.

**Example:** $A = \begin{bmatrix} 2 & 0 \cr 1 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 4 \cr -2 & 1 \end{bmatrix}$

- $A + B = \begin{bmatrix} 2+1 & 0+4 \cr 1-2 & 3+1 \end{bmatrix} = \begin{bmatrix} 3 & 4 \cr -1 & 4 \end{bmatrix}$
- $2A = \begin{bmatrix} 4 & 0 \cr 2 & 6 \end{bmatrix}$
- $2A - B = \begin{bmatrix} 4-1 & 0-4 \cr 2+2 & 6-1 \end{bmatrix} = \begin{bmatrix} 3 & -4 \cr 4 & 5 \end{bmatrix}$

**On an image**, multiplying changes the brightness. For $G = \begin{bmatrix} 80 & 160 \cr 240 & 40 \end{bmatrix}$:

- $0.5G = \begin{bmatrix} 40 & 80 \cr 120 & 20 \end{bmatrix}$ makes it **darker**.
- $1.5G = \begin{bmatrix} 120 & 240 \cr 360 & 60 \end{bmatrix}$ makes it **brighter**, but 360 is past the maximum of 255. It gets **clipped** to 255, so that pixel loses detail.

## Transpose

The **transpose** turns rows into columns. An $m \times n$ matrix becomes $n \times m$.

**Example:**

$$\begin{bmatrix} 7 & 8 \cr 9 & 10 \cr 11 & 12 \end{bmatrix}^T = \begin{bmatrix} 7 & 9 & 11 \cr 8 & 10 & 12 \end{bmatrix}$$

The first **row** $(7, 8)$ became the first **column**. The dimensions changed from $3 \times 2$ to $2 \times 3$.

---

## Cropping and Shrinking Images

**Cropping** keeps a block of rows and columns. **Downsampling** keeps every $k$th row and column, which divides the number of pixels by $k^2$.

**Example:** A photo has shape $(300, 500, 3)$.

- **Crop** a $50 \times 50$ square from the **bottom left**: keep rows 250–299 and columns 0–49. New shape: $(50, 50, 3)$.
- **Every 2nd** row and column: $(150, 250, 3)$, which is $\frac{1}{4}$ of the pixels.
- **Every 5th** row and column: $(60, 100, 3)$, which is $\frac{1}{25}$ of the pixels.

The 3 color channels never change.

## Flipping and Rotating

**Example:** $N = \begin{bmatrix} 1 & 2 \cr 3 & 4 \cr 5 & 6 \end{bmatrix}$ ($3 \times 2$)

- **Flip left to right** (reverse each row): $\begin{bmatrix} 2 & 1 \cr 4 & 3 \cr 6 & 5 \end{bmatrix}$
- **Flip upside down** (reverse the order of the rows): $\begin{bmatrix} 5 & 6 \cr 3 & 4 \cr 1 & 2 \end{bmatrix}$
- **Rotate 90° counterclockwise:** transpose, then flip upside down.

$$N^T = \begin{bmatrix} 1 & 3 & 5 \cr 2 & 4 & 6 \end{bmatrix} \quad \longrightarrow \quad \begin{bmatrix} 2 & 4 & 6 \cr 1 & 3 & 5 \end{bmatrix}$$

The rotated matrix is $2 \times 3$: rotating swaps the number of rows and columns.
