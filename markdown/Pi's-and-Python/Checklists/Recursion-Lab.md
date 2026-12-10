# Recursion Lab: Checklist

> **The goal:** write recursive functions to solve four programming challenges: The Collatz Conjecture, Palindromes, a Folder Size Calculator, and an Hourglass Pattern.
>
> Every recursive function needs a **base case** (when to stop and return a value you already know) and a **recursive case** (when the function calls itself on a smaller problem).

## Step 1: Get Set Up

- [ ] Create a new repository on GitHub for this lab.
- [ ] Clone it onto your Pi, or create a folder for it, and open it in VS Code.

## Step 2: The Collatz Conjecture

The **Collatz Conjecture** says that every positive whole number eventually reaches 1. If **n** is even, divide it by 2. If **n** is odd, multiply it by 3 and add 1. For example, 42 → 21 → 64 → 32 → 16 → 8 → 4 → 2 → 1 takes **8 steps**. Your function `collatz(n)` returns how many steps it takes.

- [ ] Create a new program called `collatz.py`.
- [ ] On paper, draw a recursion tree or a stack diagram for `collatz(5)`.
- [ ] Define your function with the header `def collatz(n):`
- [ ] Add your **base case**. For what value of `n` should your recursion stop?
- [ ] Add your **recursive case**. Use your recursion tree or stack diagram to guide you.
- [ ] Test your function with every test case below and make sure they all match:

| Function Call | Result |
| ----------- | ----------- |
| collatz(42) | 8 |
| collatz(5) | 5 |
| collatz(15) | 17 |
| collatz(50) | 24 |
| collatz(1) | 0 |

- [ ] Commit and push `collatz.py` to GitHub.

## Step 3: Palindromes

A **palindrome** reads the same forward and backward, like "tacocat" or "Never odd or even." Your function `is_palindrome(text)` returns `True` or `False`.

- [ ] Create a new program called `palindrome.py`.
- [ ] Review how string slicing works in Python.
- [ ] On paper, draw recursion trees or stack diagrams for `is_palindrome("tacocat")` and `is_palindrome("abc")`. How are they different?
- [ ] Define your function with the header `def is_palindrome(text):`
- [ ] Make your function ignore spaces, capitalization, and punctuation.
- [ ] Add your **base cases**. This problem has **two**.
- [ ] Add your **recursive case**. It should compare the first and last letters, then pass the middle of the string to itself.
- [ ] Test your function with every test case below and make sure they all match:

| Function Call | Result |
| ----------- | ----------- |
| is_palindrome("aaa") | True |
| is_palindrome("tacocat") | True |
| is_palindrome("racecar") | True |
| is_palindrome("") | True |
| is_palindrome("abc") | False |
| is_palindrome("abcde") | False |

- [ ] Commit and push `palindrome.py` to GitHub.

## Step 4: Folder Size Calculator

A folder can hold files **and** other folders. Here, a folder is a dictionary. Each value is either a **number** (a file's size in KB) or **another dictionary** (a folder inside the folder). Your function `folder_size(folder)` adds up every file, no matter how deep it is.

- [ ] Create a new program called `folder_size.py`.
- [ ] Review how to loop through the values in a dictionary, and how to check whether a value is a dictionary.
- [ ] Copy the test folders below, and the `pi_home` folder from the [lab page](#Pi's-and-Python/Recursion-Lab), into your program.
- [ ] On paper, draw a recursion tree or a stack diagram for `folder_size(school)`.
- [ ] Define your function with the header `def folder_size(folder):`
- [ ] Add your **base case**. What do you add to the total when an item is just a file?
- [ ] Add your **recursive case**. What do you do when an item is another folder? Use your recursion tree or stack diagram to guide you.
- [ ] Test your function with every test folder below and make sure you get **0**, **124**, and **4724**. Then find the total for `pi_home` and write it down. You will tell your instructor this number.

```
empty = {}
# Expected output: 0

homework = {
    "essay.docx": 120,
    "notes.txt": 4
}
# Expected output: 124

school = {
    "schedule.pdf": 300,
    "homework": {
        "essay.docx": 120,
        "notes.txt": 4
    },
    "photos": {
        "field_trip.jpg": 2500,
        "old": {
            "blurry.jpg": 1800
        }
    }
}
# Expected output: 4724
```

- [ ] Commit and push `folder_size.py` to GitHub.

## Step 5: Hourglass Pattern

This function **prints** a pattern instead of returning a value. The rows of asterisks shrink, then grow again, like an hourglass on its side. `draw_pattern(n)` starts and ends with a row of `n` asterisks, so `draw_pattern(3)` should print:

```
***
**
*
**
***
```

- [ ] Create a new program called `hourglass.py`.
- [ ] On paper, draw a recursion tree or a stack diagram for `draw_pattern(3)`.
- [ ] Define your function with the header `def draw_pattern(n):`
- [ ] Add your **base case** and your **recursive case**. What should `draw_pattern(1)` print? What about `draw_pattern(0)`?
- [ ] Place your `print()` statements before and after your recursive call to build the shape.
- [ ] Test your function with `draw_pattern(3)` and make sure it matches the shape above. Then try `draw_pattern(5)`.
- [ ] Commit and push `hourglass.py` to GitHub.

<details>
<summary>Stuck? Try these resources.</summary>

- [W3 Schools: Python Recursion](https://www.w3schools.com/python/python_recursion.asp)
- [Recursion in Python (video)](https://www.youtube.com/watch?v=72uVUU1boKo)

</details>

## Step 6: Reflect and Submit

- [ ] Answer the reflection questions:
  - [ ] What would happen to your program if the Collatz Conjecture were false, and a number got stuck in an infinite loop instead of reaching 1?
  - [ ] "racecar" shrinks down to a single middle letter, but "noon" shrinks down to an empty string. How did your base case(s) handle both?
  - [ ] `folder_size` only looks inside one folder at a time. How does the size of `waves.mp4`, three folders deep in `pi_home`, still end up in the final total?
  - [ ] What is your base case in Folder Size? What does your function return for an empty folder like `Desktop`, and why?
  - [ ] In the Hourglass Pattern, why does code placed **after** the recursive call run in reverse order?
- [ ] Make sure all four programs are pushed to your GitHub repository.
- [ ] Attach your GitHub repository to Google Classroom.
- [ ] ✋ Show your instructor your GitHub repository with your programs in class, and tell them the total size of `pi_home`.

## Extensions (Optional)

- [ ] Want to draw a real fractal? Write a function `sierpinski(n)` that prints a [Sierpinski carpet](https://en.wikipedia.org/wiki/Sierpi%C5%84ski_carpet) of hashtags. A depth of 1 is a 3x3 grid, a depth of 2 is 9x9, a depth of 3 is 27x27, and so on. Each time, the middle square is "punched out."
- [ ] Measure a **real** folder on your Pi. Write `real_folder_size(path)` using Python's `os` module, then check your answer with `du -sb <folder>` in the terminal. Your total may be a little different, because `du` also counts the space the folders themselves take up.
