# Radix Sort Optional Lab

<img src="/assets/dsa/sorting-radix-sort.gif" alt="Radix sort animation on the words bad, Cab, ace, ab, bat, and Cat. Short words are padded with spaces. Each pass puts the words into a bucket for each letter, starting with the last letter, then collects the buckets in order. The result is ab, ace, bad, bat, Cab, Cat.">

## Objective

1. Implement a radix sort that puts words in alphabetical order.
2. Read input from a file and write the results to a new file.
3. (Optional) Document your code with Javadoc and test it with JUnit.

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| radix sort | A sorting algorithm that sorts by one position at a time, starting with the last one. For words, that means sorting by the last letter, then the second to last, and so on. |
| bucket | A list that holds every item with the same value at the current position, like every word whose third letter is `e` |
| stable sort | A sort that keeps items with the same value in the order they started in. Radix sort only works if each pass is stable. |
| padding | Adding characters, like spaces, to the end of shorter words so every word is the same length |
| code coverage | The percent of your code that your tests run |

## Your Task

Write a console program that reads a list of words from a file, sorts them with **radix sort**, and writes them in alphabetical order to a new file.

If you need a review, watch [Radix Sort on the Playground](https://www.youtube.com/watch?v=ibtN8rY7V5k) again.

Following the steps below, you will create the following:

1. A program that [reads the words](#read) from a file
2. A [radix sort](#sort) for words
3. An [output file](#write) with the sorted words
4. **(Optional)** [Javadoc](#javadoc) for your main class
5. **(Optional)** [JUnit tests](#test) with at least 85% code coverage

Javadoc and JUnit are optional in this lab, because you learn them later in the course, in the [Stack and Queue Lab](#Data-Structures-and-Algorithms/Stack-and-Queue-Lab) and the [Doubly Linked List Lab](#Data-Structures-and-Algorithms/Doubly-Linked-List-Lab). If you've already done those, add them for practice.

You will need at least one class. Test each piece as soon as you write it.

### <a id="read"></a>Step 1: Read the Words

Ask the user for the name of a file, like `some_file.txt`, and read its words into a list. You can assume the file has one word per line, in mixed capital and lowercase letters, with no extra spaces.

### <a id="sort"></a>Step 2: Radix Sort the Words

Sort the words with radix sort, in **alphabetical** order: ignore capital letters while sorting, but keep each word's original capitals.

<div class="side-by-side">
<div>

**`some_file.txt`** (the input)

```
enthusiasm
milder
STENCILED
LIBELEES
ReFurbISHMENT
ComMANDEERs
spectroscopy
DiSeMbOdyING
pAnDErING
EXPLORATIONS
```

</div>
<div>

**`some_file_key.txt`** (what your program writes)

```
ComMANDEERs
DiSeMbOdyING
enthusiasm
EXPLORATIONS
LIBELEES
milder
pAnDErING
ReFurbISHMENT
spectroscopy
STENCILED
```

</div>
</div>

> **Alphabetical, not lexicographical.** Java's `compareTo()` puts every capital letter before every lowercase letter, so `"Zebra"` comes before `"apple"`. In alphabetical order, `"apple"` comes first.

<details>
<summary>Need a hint?</summary>

- Sort using the lowercase version of each word.
- Give each letter its own bucket, numbered by its place in the alphabet.
- Pad shorter words with spaces, so every word is the same length. Then `mild` sorts before `milder`.

</details>

### <a id="write"></a>Step 3: Write the Output File

Write the sorted words, one per line, to a file named after the input file plus `_key`. For example, `some_file.txt` becomes `some_file_key.txt`.

### <a id="javadoc"></a>Step 4: Javadoc (Optional)

Add Javadoc comments to your main class and its methods, then generate the Javadoc HTML reference.

### <a id="test"></a>Step 5: Test Your Program (Optional)

Write JUnit tests with at least **85% code coverage**. Make several word list files to test with, and a way to check that each output file is sorted correctly. For example:

- a short list
- a list with repeated words
- words of very different lengths, like `a`, `mild`, and `milder`
- words that are the same except for capital letters

Keep your test files in a testing directory in your project, and mark it as your testing folder in the project settings.

## Tips, Tricks, and Resources
- [JUnit notes](#Data-Structures-and-Algorithms/ArrayList,-LinkedList,-and-List-Interface-Notes)
- [Radix Sort on the Playground](https://www.youtube.com/watch?v=ibtN8rY7V5k)
- [Big O Notation and Sorting Algorithms Notes](#Data-Structures-and-Algorithms/Big-O-Notation-and-Sorting-Algorithms-Notes)
- In IntelliJ, run your tests with **Run with Coverage** to see your code coverage.

## Extensions
1. Sort words with punctuation and special characters. You'll need your own mapping from characters to numbers instead of relying on ASCII.
2. For a serious challenge, sort UTF-8 words without case sensitivity. This means handling characters that take more than one byte and tricky case rules, like treating the German `ß` as `ss`, or sorting accented letters like `é` next to `e`.

## Reflection Questions
1. What is the runtime of radix sort? What do the letters in your answer stand for?
2. Why does radix sort start with the **last** letter instead of the first?
3. Radix sort never compares two words to each other. How is that different from the other sorts you've learned, like merge sort and quick sort?

## How to Submit

Attach your GitHub repository, with your program (and your tests and Javadoc, if you added them), to Google Classroom. Then, show your instructor your GitHub repository and demonstrate your working program in class. You will also need to answer the reflection questions, either written or in person.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
