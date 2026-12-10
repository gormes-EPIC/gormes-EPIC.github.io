# ArrayList Lab

## Objective

1. Use Java's `ArrayList` class to solve problems.
2. Build a class that keeps an `ArrayList` of objects in order.

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| `ArrayList` | A class that implements the `List` interface by creating and resizing arrays |
| capacity | The most items something is allowed to hold |

## Your Task

You will write two programs that use `ArrayList`.

Following the steps below, you will create the following:

1. A [`ChatHistory` program](#chat-history) that reads sentences and reports on the words
2. A [`Score` class](#score)
3. A [`Leaderboard` class](#leaderboard) that keeps the top scores in order
4. A [`main` method](#test) that tests your `Leaderboard`
5. [The math behind growing](#growing): why adding to an `ArrayList` stays fast
6. [Javadoc comments](#javadoc) for your `ChatHistory`, `Score`, and `Leaderboard` classes

Test each part as soon as you write it.

### <a id="chat-history"></a>Step 1: Chat History

In a class called `ChatHistory`, let the user type sentences over and over. Add each word of each sentence to an `ArrayList`. When the user types `STOP`, stop asking for input.

Then print a report with:
- The total number of words
- The number of unique words
- The number of times "the" appears
- The longest word
- Whether all the words are lowercase

Finally, print a **condensed chat history**: every word, in lowercase, with duplicates and words of three letters or fewer removed.

> Ignore uppercase vs. lowercase when you count unique words, count "the", and remove duplicates. `THE` and `the` are the same word.

A complete run of the program looks like this:
```
Enter a sentence: the quick brown fox jumped over THE LAZY DOG
Enter a sentence: hello there
Enter a sentence: HELLO WORLD
Enter a sentence: STOP

Chat Report:
You used 13 words.
You used 11 unique words.
You used "the" 2 times.
"jumped" was the longest word.
Are all words lowercase? false

Condensed Chat History:
quick
brown
jumped
over
lazy
hello
there
world
```

### <a id="score"></a>Step 2: The `Score` Class

| Instance Variable | Description |
| --- | --- |
| `String name` | A three-letter name in all caps, like `"ABC"` |
| `int score` | The number of points |

Give `Score` a constructor, getters and setters, and a `toString()` method that shows the name and the score.

### <a id="leaderboard"></a>Step 3: The `Leaderboard` Class

| Instance Variable | Description |
| --- | --- |
| `int capacity` | The most scores the leaderboard can hold |
| `ArrayList<Score> scoreboard` | The scores, stored from **largest to smallest** |

The constructor `Leaderboard(int capacity)` sets the capacity and creates a new, empty `ArrayList`.

| Method | What it does |
| --- | --- |
| `void addScore(String name, int score)` | Adds a new score in the right spot, so the list stays largest to smallest. If that puts the list over capacity, removes the smallest score. |
| `int getHighScore()` | Returns the highest score. |
| `int getAverageScore()` | Returns the average score. |
| `boolean break1000()` | Returns `true` if any score is over 1000 points, `false` otherwise. |
| `void printLeaderboard()` | Prints the scores, largest first. |

### <a id="test"></a>Step 4: Test Your Leaderboard

Run this `main` method:

```java
public static void main(String[] args) {
    Leaderboard board = new Leaderboard(5);

    board.addScore("ABC", 100);
    board.addScore("DEF", 200);
    board.addScore("GHI", 250);
    board.addScore("JKL", 300);
    board.addScore("MNO", 205);

    System.out.println("High Score: " + board.getHighScore());
    System.out.println("Average Score: " + board.getAverageScore());
    System.out.println("Did a player break 1000 points?: " + board.break1000());

    System.out.println("\nLeaderboard: ");
    board.printLeaderboard();

    System.out.println("\nLeaderboard: ");
    board.addScore("PQR", 150);
    board.printLeaderboard();
}
```

| Code | Expected result |
| --- | --- |
| `getHighScore()` | `300` |
| `getAverageScore()` | `211` |
| `break1000()` | `false` |
| First `printLeaderboard()` | JKL 300, GHI 250, MNO 205, DEF 200, ABC 100 |
| `addScore("PQR", 150)`, then `printLeaderboard()` | JKL 300, GHI 250, MNO 205, DEF 200, PQR 150 (ABC is bumped off) |

### <a id="growing"></a>Step 5: The Math Behind Growing

An `ArrayList` hides an array inside it. When that array is full, the `ArrayList` makes a bigger array and copies every item over. Copying is slow, so why is adding to an `ArrayList` still fast? Answer these questions to find out.

Pretend the array starts with a capacity of `1` and **doubles** every time it's full. (Java's real `ArrayList` starts at 10 and grows by 1.5 times, but the idea is the same.)

1. Fill in the table. Each row is one time the array grows.

| Doubling number $k$ | Capacity after it, $c(k)$ | Items copied during it |
| --- | --- | --- |
| 1 | 2 | 1 |
| 2 | 4 | 2 |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |

2. Write the capacity after $k$ doublings two ways: **recursively** (use $c(k - 1)$) and **explicitly** (use only $k$). What kind of sequence is this?
3. To hold $n = 64$ items, how many doublings happen? Add up all the copies: $1 + 2 + 4 + \dots + 32$.
4. That sum is a **geometric series**. Check your answer with the formula $S = \frac{a(r^k - 1)}{r - 1}$, where $a$ is the first term, $r$ is the ratio, and $k$ is the number of terms.
5. For $n$ items (when $n$ is a power of 2), the copies add up to $n - 1$. Divide by $n$. About how many copies does each add cost on average? Explain why adding to the end is $O(1)$ on average, even though one add can copy the whole array.
6. What if the array grew by **10 spots** instead of doubling? Find the total copies to hold 100 items: $10 + 20 + 30 + \dots + 90$. Is this series arithmetic or geometric? Compare it with doubling, which copies $1 + 2 + \dots + 64 = 127$ items to hold 100.

### <a id="javadoc"></a>Step 6: Javadoc

Add Javadoc comments to your `ChatHistory`, `Score`, and `Leaderboard` classes and each of their methods, then generate the Javadoc HTML reference. See Step 3 of the [Stack and Queue Lab](#Data-Structures-and-Algorithms/Stack-and-Queue-Lab) if you need a refresher.

## Tips, Tricks, and Resources
- [W3 Schools](https://www.w3schools.com/java/java_arraylist.asp?authuser=0)
- [Array vs ArrayList](https://www.youtube.com/watch?v=NbYgm0r7u6o)
- [Learn ArrayList in 9 minutes](https://www.youtube.com/watch?v=wsTSREgCE5E)

## Extensions
1. For `ChatHistory`: instead of only counting "the", find and print the most-used word in the whole chat. Look into [HashMaps](https://www.youtube.com/watch?v=H62Jfv1DJlU).
2. For `Leaderboard`: read the scores from a `scores.txt` file when the `Leaderboard` is created, and rewrite the file every time `addScore()` is called. This saves the scores between runs.

## Reflection Questions
1. In Chat History, why was it necessary to use an `ArrayList` instead of a standard array [] to store the user's input?
2. In the Chat History analysis, how did you determine the number of unique words? Walk through the logic of your algorithm.
3. In Leaderboard, you created a custom `Score` class to hold the name and the numerical score. Why is it better to have an `ArrayList<Score>` rather than trying to maintain two separate lists like an `ArrayList<String>` for names and an `ArrayList<Integer>` for scores?
4. In Step 5, doubling copied far fewer items than growing by 10 spots. Explain why, using the words **geometric** and **arithmetic**. What does this mean for how long it takes to add 1 million items to an `ArrayList`?

## How to Submit

Attach your GitHub repository (with your Javadoc) and your Step 5 answers to Google Classroom. Then, show your instructor your GitHub repository and demonstrate your working program in class. You will also need to answer the reflection questions, either written or in person.

## Rubric
- **30 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
