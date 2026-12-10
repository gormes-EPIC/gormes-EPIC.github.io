# Recursion Lab

## Objective

1. Write recursive functions to solve problems in Python

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| recursive function | a function that solves problems by calling itself |
| base case | the end case for a recursive function. Instead of calling the function again, we return a standard value we know |
| recursive case | a case for a recursive function where you call the function again |


## Your Task

Solve these 4 programming challenges:
- [The Collatz Conjecture](#collatz)
- [Palindromes](#palindrome)
- [Folder Size Calculator](#folders)
- [Hourglass Pattern](#hourglass)

## Getting Started
1. Create a new repository on GitHub to store your code.
2. When you have finished solving each problem, upload your code there.

## <a id="collatz"></a>The Collatz Conjecture

There is a math sequence that always seems to end up at the number 1, no matter what positive whole number you start with, but nobody has ever been able to prove why. This is called the **Collatz Conjecture**. Here is the process: if n is even, divide it by 2. If n is odd, multiply it by 3 and add 1 (3n + 1).

For example, if you start at 42, you reach 1 in 8 steps:
```
42 (is even so we divide by 2)
21 (is odd so we multiply by 3 and add 1)
64
32
16
8
4
2
1
```

1. Create a new program `collatz.py`.
2. Write a recursive function `collatz(n)` that returns how many steps it takes to reach 1. For 42, it should return 8.
3. Test your function with every test case below.

<details>
<summary>Click here for a hint</summary>

Before you get started, answer the following questions:

1. What two cases do you need to identify to complete this problem?
2. Draw a recursion tree or a stack diagram for `collatz(5)`. Think critically about what numbers need to be added to the recursive call to get the correct result.


Decomposing the problem:

1. Define your function with the header `def collatz(n):`
2. Add your base case. For what value of `n` should your recursion stop?
3. Add your recursive case. Use your recursion tree or stack diagram to guide you.

</details>


### Test Cases
| Function Call | Result |
| ----------- | ----------- |
| collatz(42) | 8 |
| collatz(5) | 5 |
| collatz(15) | 17 |
| collatz(50) | 24 |
| collatz(1) | 0 |

## <a id="palindrome"></a>Palindromes

A **palindrome** is a word or phrase that reads the same forward and backward, like "tacocat" or "Never odd or even."

1. Create a new program `palindrome.py`.
2. Write a recursive function `is_palindrome(text)` that returns `True` or `False`. It must ignore spaces, capitalization, and punctuation.
3. Your recursive case should compare the first and last letters, then pass the middle of the string to itself.
4. Test your function with every test case below.

<details>
<summary>Click here for a hint</summary>

Before you get started, answer the following questions:

1. What two cases do you need to identify to complete this problem?
2. How can you use string slicing to get the first character in a string? How can I get the last character?
3. What characters do we need to compare to figure out if `text` is a palindrome? How could we slowly reduce the length of `text` to reach our base case, comparing as we go?
4. Draw a recursion tree or a stack diagram for `is_palindrome("tacocat")`.
5. Draw a recursion tree or a stack diagram for `is_palindrome("abc")`. Remember we don't have to call a recursive case if we already know the solution.
6. How does question 4 differ from question 5?


Decomposing the problem:

1. Define your function with the header `def is_palindrome(text):`
2. Add your base cases. This problem has **two**.
3. Add your recursive case. Use your recursion trees or stack diagrams to guide you.

</details>


### Test Cases
| Function Call | Result |
| ----------- | ----------- |
| is_palindrome("aaa") | True |
| is_palindrome("tacocat") | True |
| is_palindrome("racecar") | True |
| is_palindrome("") | True |
| is_palindrome("abc") | False |
| is_palindrome("abcde") | False |

## <a id="folders"></a>Folder Size Calculator

Your computer needs to know how much space a folder takes up. But a folder can hold files **and** other folders, and those folders can hold even more folders. To get the total, you have to add up every file, no matter how deep it is.

In this problem, a folder is a dictionary. Each key is a name. Each value is either:
- a number, if it's a **file** (its size in kilobytes, KB), or
- another dictionary, if it's a **folder** inside this folder.

1. Create a new program `folder_size.py`.
2. Write a recursive function `folder_size(folder)` that returns the total size of every file in the folder, including the files inside its subfolders.
3. Test your function with every test case below.
4. Use your function to find the total size of the `pi_home` folder below. **You will tell your instructor this number** when you submit.

<details>
<summary>Click here for a hint</summary>

Before you get started, answer the following questions:

1. How do we loop through the values in a dictionary?
2. How can we check what variable type something is? How can you check if a value is a dictionary?
3. What should an empty folder, `{}`, return?
4. Draw a recursion tree or a stack diagram for `folder_size(school)` in the test cases.


Decomposing the problem:

1. Define your function with the header `def folder_size(folder):`
2. Add your base case. What do you add to the total when an item is just a file?
3. Add your recursive case. What do you do when an item is another folder? Use your recursion tree or stack diagram to guide you.

</details>


### Test Cases
```
empty = {}
# Expected output: 0
```

```
homework = {
    "essay.docx": 120,
    "notes.txt": 4
}
# Expected output: 124
```

```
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

### Your Turn

What is the total size of `pi_home`? Write down your answer.

```
pi_home = {
    "notes.txt": 3,
    "Desktop": {},
    "Documents": {
        "resume.docx": 85,
        "budget.xlsx": 40,
        "poems": {
            "haiku.txt": 1,
            "sonnet.txt": 2
        }
    },
    "Music": {
        "playlist.m3u": 2,
        "rock": {
            "song1.mp3": 4200,
            "song2.mp3": 3900
        },
        "jazz": {
            "take_five.mp3": 5300,
            "live": {
                "encore.mp3": 6100
            }
        }
    },
    "Pictures": {
        "cat.png": 950,
        "trip": {
            "beach.jpg": 2200,
            "sunset.jpg": 2050,
            "videos": {
                "waves.mp4": 48000
            }
        }
    },
    "projects": {
        "README.md": 1,
        "recursion-lab": {
            "collatz.py": 2,
            "palindrome.py": 2,
            "folder_size.py": 3
        }
    }
}
```

## <a id="hourglass"></a>Hourglass Pattern

This function **prints** a pattern instead of returning a value. The rows of asterisks shrink, then grow again, like an hourglass on its side.

1. Create a new program `hourglass.py`.
2. Write a recursive function `draw_pattern(n)` that prints the pattern, starting and ending with a row of `n` asterisks.
3. Test your function with the test case below. Then try `draw_pattern(5)`.

<details>
<summary>Click here for a hint</summary>

Before you get started, answer the following questions:

1. What should `draw_pattern(1)` print? What about `draw_pattern(0)`?
2. Draw a recursion tree or a stack diagram for `draw_pattern(3)`.


Decomposing the problem:

1. Define your function with the header `def draw_pattern(n):`
2. Add your base case and your recursive case.
3. Place your `print()` statements before and after your recursive call to build the shape.

</details>


### Test Cases

`draw_pattern(3)` should print:

```
***
**
*
**
***
```

## Tips, Tricks, and Resources
- [W3 Schools](https://www.w3schools.com/python/python_recursion.asp)
- [Recursion in Python](https://www.youtube.com/watch?v=72uVUU1boKo)

## Extensions
1. The Sierpinski carpet is a famous 2D fractal. It was first described by the Polish mathematician Wacław Sierpiński in 1916. The carpet is constructed through a simple, repetitive process of subdividing and "punching out" the middle. Every time you increment the recursion depth, the grid size grows by powers of 3 (a depth of 1 is a 3x3 grid, a depth of 2 is a 9x9 grid, depth 3 is 27x27, and so on). Create a function `sierpinski(n)` that produces a Sierpinski carpet of hashtags.
2. For Folder Size, measure a **real** folder on your Pi. Write a function `real_folder_size(path)` that uses Python's `os` module to add up the size of every file in a folder, including its subfolders. Check your answer with the `du -sb <folder>` command in the terminal. (Your total may be a little different, because `du` also counts the space the folders themselves take up.)

## Reflection Questions
1. What would happen to your program if the Collatz Conjecture was actually false, and a certain number got stuck in an infinite loop instead of reaching 1?
2. A palindrome like "racecar" has an odd number of letters, eventually shrinking to a single middle letter ("e"). A palindrome like "noon" has an even number of letters, eventually shrinking to an empty string (""). How did your base case(s) handle both of these scenarios?
3. Your `folder_size` function only looks inside one folder at a time. How do the sizes of files buried three folders deep like `waves.mp4` still end up in the final total?
4. What is your base case in Folder Size? What does your function return for an empty folder like `Desktop`, and why?
5. To draw the hourglass, you likely had to use `print()` statements both before your recursive call and after it. Explain why code placed after the recursive call executes in reverse order.

<details>
<summary>Need help getting started? See sentence starters.</summary>

1. "If a number never reached 1, my program would ___, because ___."
2. "For an odd-length word like 'racecar', my base case ___. For an even-length word like 'noon', my base case ___."
3. "The call for the `videos` folder returns ___ to the call for the `trip` folder. That call adds it to ___ and returns its total to ___. This keeps happening until ___."
4. "My base case is ___. An empty folder returns ___ because ___."
5. "Code before the recursive call runs ___. Code after the recursive call runs in reverse order because ___."

</details>

## How to Submit

Attach your GitHub repository to Google Classroom. Then, show your instructor your GitHub repository with your programs in class, and tell them the total size of `pi_home`. You will also need to answer the reflection questions.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.