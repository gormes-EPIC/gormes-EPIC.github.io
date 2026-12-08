# Computational Thinking Pre-assessment

**Instructions:** Complete this exam to the best of your ability. 

> Your instructor will use this exam to identify students who may need additional resources early. Your performance on this exam is **not** a guarantee you will do poorly in this course nor is the content of this exam an exact 1-1 representation of what will be taught in this course.

---

### Question 1

What is the closest **integer** to $-7\pi$?

### Question 2

Let the operation $\nabla$ be defined for all real numbers $a$ and $b$ as:
$$a \nabla b = a^2 − 3b + 1$$
Solve $(4 \nabla 2) \nabla (-1 \nabla 3)$.

### Question 3

Simplify the following: $$\frac{1}{1 + \frac{3}{4}}$$

### Question 4

If I spend $50.00 at dinner and I want to leave a 20% tip, how much is the tip?

### Question 5

Look at this number sequence: `2, 4, 8, 16, ...` What is the next number, and what rule does it follow?

### Question 6

Reorganize this function to solve for $x$.

$$\frac{x}{4} * 5 = 10$$

### Question 7

A bicycle that originally cost $200.00 is on sale.

The new price is $140.00. By what percent was the price reduced? 

### Question 8

Let the operation ⊕ be defined by the following truth table:
|$A$|$B$|$A \oplus B$|
| - | - | - | 
| True | True | False | 
| True | False | True |
| False | True | True |
| False | False | False |

Given that $P = True$, $Q = False$, and $R = True$, evaluate the following expression: 
$$(P \oplus Q) \oplus (Q \oplus R)$$

*You answer should either be True or False.*

### Question 9

A function $f(x)$ is linear. Given the following values:

$$f(3) = 11 \qquad \text{and} \qquad f(7) = 23 \qquad \text{and} \qquad  f(11) = 35$$

Find the equation of $f(x)$. 


### Question 10

<img src="/assets/rpp/dot-question.png">

Which of the following correctly pictures the 5th iteration of the pattern?

<img src="/assets/rpp/dot-answers.png">

### Question 11

What's is an operating system? 

### Question 12

Write down the steps to fold a simple paper airplane. Be specific and precise. 

### Question 13

A robot is in square A1, **facing right** (the red arrow). Get it to the flag in square E5.

<img src="/assets/rpp/robot-grid-question.png" width="400" alt="A 5 by 5 grid with columns A to E and rows 1 to 5. The robot is in A1 facing right, and the flag is in E5. Black squares: D1, A2, B2, D2, B4, C4, D4, and D5. All other squares are white.">

The robot only understands these three commands:

| Command | What it does |
| --- | --- |
| `MOVE_FORWARD` | Moves one square in the direction the robot is facing |
| `TURN_LEFT` | Turns the robot 90° to its left. It stays on the same square. |
| `TURN_RIGHT` | Turns the robot 90° to its right. It stays on the same square. |

The robot can only move onto white squares. If it moves into a black square or off the grid, it crashes.

Write a program for the robot: a list of commands, one per line, that gets it to the flag.

### Question 14

Six planes are parked on a round turntable inside a hangar. The turntable has six parking spots, numbered 1 to 6. Only one spot lines up with the hangar door at a time, and only the plane in that spot can roll out.

<img src="/assets/rpp/hangar-carousel.png" width="600" alt="Left: a round turntable seen from above, split into six spots numbered 1 to 6 around the circle, each with a plane. Right: the hangar door, with spot 1 lined up and its plane rolling out. Left and right arrow buttons turn the turntable.">

- The control panel has two buttons: ◀ and ▶. Each press turns the turntable **one spot** left or right.
- The turntable is very slow, so fewer presses is better. The operator always turns it the shorter way.
- Every morning, spot 1 starts at the door. Pilots arrive one at a time to pick up their planes.

**Best case:** if pilots arrive in the order 1, 2, 3, 4, 5, 6, the operator presses ▶ once between each pilot. That's only **5 presses** in total. (The order 1, 6, 5, 4, 3, 2 with ◀ also takes 5.)

**Worst case:** what order of pilots would take the **most** button presses? Write the order of all six spots, starting with 1, and the total number of presses it takes.

*Adapted from "Hangar Carousel," a Bebras Computational Thinking Challenge task.*

### Question 15

Here is a list named **X** that holds the numbers 3, 5, 2, 4, 1. The small red numbers on top are the **positions** in the list.

<img src="/assets/rpp/lists-question-x.png" width="300" alt="A list named X with five boxes: 3, 5, 2, 4, 1. Red position numbers 1 to 5 are above the boxes.">

We write **(X 2)** to mean "the number at position 2 in list X." So (X 2) is 5, and (X 5) is 1.

You can also put one inside another. Work from the inside out:

- (X (X 3)): first, (X 3) is 2. So (X (X 3)) is the same as (X 2), which is **5**.

Here are three more lists, named A, B, and C. Their positions go 1 to 5 from left to right, just like X.

<img src="/assets/rpp/lists-question-abc.png" width="300" alt="Three lists. A: 3, 2, 4, 1, 5. B: 5, 4, 1, 3, 2. C: 2, 5, 4, 3, 1.">

What number is **(A (B (C 3)))**? Show each step.

*Adapted from "Lists," a Bebras Computational Thinking Challenge task.*

### Question 16

In tic-tac-toe, two players take turns marking squares on a 3 × 3 grid. One player uses **X** and the other uses **O**.

- Either player can go first. After that, they take turns, one mark per turn.
- The first player to get three of their marks in a row (across, down, or diagonal) wins, and the game stops.
- If all nine squares are filled and nobody has three in a row, it's a tie.

Here is an example game. The first four boards show the first two moves by each player. The last board shows how the game ended. The newest mark on each board is shaded blue.

<img src="/assets/rpp/tic-tac-toe-example.png" width="600" alt="Five tic-tac-toe boards. Board 1: X in the top right. Board 2: O added in the top left. Board 3: X added in the bottom left. Board 4: O added in the center. Then dots, and the final board: O, empty, X on top; empty, O, O in the middle; X, X, X on the bottom. X wins with the bottom row.">

The last board is called the **result sheet**: what the grid looks like when the game is over. If you fill a grid with random X's and O's, it might not be a result sheet that could really happen by following the rules.

Only **one** of these grids could be a real result sheet. Which one? For each of the other three, explain why it couldn't happen.

<img src="/assets/rpp/tic-tac-toe-choices.png" width="500" alt="Four tic-tac-toe grids, labeled A to D, read row by row. A: X O X, O X O, O O X. B: X O X, O X empty, O X X. C: X X O, empty O X, O O X. D: X O X, O X O, O X empty.">

*Adapted from "Tic-Tac-Toe," a Bebras Computational Thinking Challenge task.*

### Question 17

Ann and Bob are playing a game on the beach. They dug holes in the sand and connected some of them with paths. Ann plays with **seashells**, and Bob plays with dark **pebbles**.

- They take turns. On each turn, a player puts one of their pieces in an empty hole.
- You **lose** if you put a piece in a hole that's connected by a path to a hole that already has one of **your own** pieces.
- Holes next to the other player's pieces are safe.

Ann went first. The board now looks like this, and it's Ann's turn:

<img src="/assets/rpp/seashells-and-pebbles.png" width="500" alt="Holes connected by paths. Two holes have seashells and two have pebbles. Empty holes are numbered 1 to 7. Paths: the left seashell connects to 1, 3, 6, and the bottom right pebble. Hole 1 connects to 2 and the top pebble. The top pebble connects to 4 and 6. Hole 2 connects to 3 and 4. Hole 4 connects to 5 and the right seashell. Hole 3 connects to 5. Hole 5 connects to the bottom right pebble. The right seashell connects to 6 and the bottom right pebble. Hole 6 connects to 7.">

Which empty hole should Ann pick so that she is **sure to win**, no matter what Bob does? Explain why.

*Adapted from "Seashells and Pebbles," a Bebras Computational Thinking Challenge task.*

### Question 18

A wizard can use magic to turn one item into a row of other items. The wizard only knows these four spells:

<img src="/assets/rpp/mysteria-rules.png" width="450" alt="A table of four spells, Before and After. A diamond can become a coin. A diamond can become a diamond then a coin. A coin can become a potion then a dragon. A coin can become a potion, a diamond, then a dragon.">

- Only diamonds and coins can be changed. Potions and dragons stay the same.
- The new items always appear in the order shown, in the same spot as the item they replaced. For example, a coin that turns into a potion and a dragon always becomes potion, then dragon, from left to right.
- The wizard can cast the spells as many times as they want, in any order, on any diamond or coin in the row.

The wizard starts with **one diamond**. Which of these rows is **impossible** to make? Explain how you know.

<img src="/assets/rpp/mysteria-choices.png" width="450" alt="Four rows of items, read left to right. A: potion, diamond, potion, dragon, dragon. B: diamond, potion, coin, dragon, potion, coin, potion, dragon. C: coin, potion, dragon, potion, diamond, dragon. D: potion, dragon, potion, dragon.">

*Adapted from "Mysteria," a Bebras Computational Thinking Challenge task.*




