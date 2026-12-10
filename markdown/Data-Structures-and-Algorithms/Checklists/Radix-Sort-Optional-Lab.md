# Radix Sort Optional Lab: Checklist

> **The goal:** read a list of words from a file, sort them alphabetically with radix sort, and write them to a new file. Javadoc and JUnit tests are optional.

## Step 1: Get Set Up

- [ ] Watch [Radix Sort on the Playground](https://www.youtube.com/watch?v=ibtN8rY7V5k).
- [ ] Create a new Java project in IntelliJ and share it on GitHub.
- [ ] Make a test file, like `some_file.txt`, with one word per line. Use the words from the example below.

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

Notice the words are in **alphabetical** order, ignoring capital letters, and each word keeps its original capitals in the output.

## Step 2: Read the File

- [ ] Ask the user for a file name, like `some_file.txt`.
- [ ] Read every word from the file into a list.
- [ ] Print the list to check that it read every word.

## Step 3: Radix Sort

- [ ] Write a radix sort that sorts the words alphabetically.
- [ ] Make sure it ignores capital letters while sorting, but keeps each word's original capitals.
- [ ] Make sure words of different lengths sort correctly, like `milder` before `mildew`, and `mild` before `milder`.
- [ ] Print the sorted list and compare it with the example above.

<details>
<summary>Stuck on getting started?</summary>

- Sort using the lowercase version of each word.
- Give each letter its own bucket, numbered by its place in the alphabet.
- Pad shorter words with spaces so every word is the same length.

</details>

## Step 4: Write the Output File

- [ ] Write the sorted words to a new file named after the input file plus `_key`, like `some_file_key.txt`.
- [ ] Open the new file and compare it with the example.
- [ ] Commit and push to GitHub.

## Step 5: Javadoc (Optional)

You learn Javadoc later, in the [Stack and Queue Lab](#Data-Structures-and-Algorithms/Stack-and-Queue-Lab). Skip this step if you haven't done that lab yet.

- [ ] Add Javadoc comments to your main class and its methods.
- [ ] Generate the Javadoc HTML reference.

## Step 6: JUnit Tests (Optional)

You learn JUnit later, in the [Doubly Linked List Lab](#Data-Structures-and-Algorithms/Doubly-Linked-List-Lab). Skip this step if you haven't done that lab yet.

- [ ] Create a testing directory in your project and mark it as your testing folder in the project settings.
- [ ] Write several word list files to test with, like a short list, a list with repeated words, and a list of words with very different lengths.
- [ ] Write JUnit tests that check your sorted output.
- [ ] Check your code coverage. Keep adding tests until it's at least **85%**.
- [ ] Commit and push to GitHub.

## Step 7: ✋ Check In

- [ ] Attach your repository, with your program (and tests, if you wrote them), to Google Classroom.
- [ ] Show your instructor your working program.
- [ ] Answer the reflection questions, written or in person:
    - [ ] What is the runtime of radix sort? What do the letters in your answer stand for?
    - [ ] Why does radix sort start with the **last** letter instead of the first?
    - [ ] Radix sort never compares two words to each other. How is that different from the other sorts you've learned, like merge sort and quick sort?

## Extensions (Optional)

- [ ] Sort words with punctuation and special characters, using your own mapping from characters to numbers.
- [ ] For a serious challenge, sort UTF-8 words without case sensitivity, like treating `ß` as `ss` and handling accented letters like `é`.
