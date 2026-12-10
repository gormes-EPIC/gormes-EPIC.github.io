# Bracket Checker Optional Lab

## Objective

1. Use a stack to check that every `(`, `[`, and `{` in a Java file is closed in the right order.
2. Report errors the way a compiler does, with the line and column.

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| stack | an abstract data structure that follows the "last in, first out" property |
| opening bracket | `(`, `[`, or `{` |
| closing bracket | `)`, `]`, or `}` |
| balanced | every opening bracket has a matching closing bracket, in the right order |
| string literal | text in double quotes in code, like `"Hi :)"` |

## Your Task

Every time you compile, Java checks that your brackets match. In this lab, you'll build that checker yourself.

The trick is a stack. When you see an opening bracket, push it. When you see a closing bracket, pop the most recent opening bracket and make sure they match. The **last** bracket opened has to be the **first** one closed.

Following the steps below, you will create the following:

1. A [`Bracket` class](#bracket)
2. A [`check` method](#check) that finds unmatched brackets
3. [Error messages](#errors) with the line and column
4. A way to [skip strings and comments](#skip)
5. A [`main` method](#file) that checks a whole `.java` file
6. [Javadoc comments](#javadoc) for your `Bracket` and `BracketChecker` classes

You can use your own `Stack` from the [Stack and Queue Lab](#Data-Structures-and-Algorithms/Stack-and-Queue-Lab) (changed to hold `Bracket` objects), or Java's `Stack`. Test each step as soon as you write it.

### <a id="bracket"></a>Step 1: The `Bracket` Class

Your stack needs to remember **where** each opening bracket was, so you can point to it in an error message.

| Instance Variable | Description |
| --- | --- |
| `char symbol` | The bracket: `(`, `[`, or `{` |
| `int line` | The line it's on, starting at 1 |
| `int column` | The column it's in, starting at 1 |

Give `Bracket` a constructor and getters.

### <a id="check"></a>Step 2: Check the Brackets

`public static String check(String code)`

In a class called `BracketChecker`, go through `code` one character at a time:
- **Opening bracket:** push it.
- **Closing bracket:** pop the top bracket and make sure it's the matching kind.
- **Anything else:** ignore it.

If you get through the whole string and the stack is empty, return `"All brackets match!"`.

> There are three ways to fail. Find all three: a closing bracket when the stack is empty, a closing bracket of the wrong kind, and brackets still on the stack at the end.

### <a id="errors"></a>Step 3: Error Messages

Keep track of the line and column as you go. A `'\n'` character starts a new line. When you find a problem, return a message right away:

| Problem | Message |
| --- | --- |
| A closing bracket with nothing to close | `Line 1, column 12: ) has nothing to close` |
| The wrong kind of closing bracket | `Line 2, column 17: expected ] but found )` |
| An opening bracket that's never closed (report the one on top of the stack) | `Line 1, column 11: { is never closed` |

### <a id="skip"></a>Step 4: Skip Strings and Comments

Brackets inside strings, `char`s, and comments don't count. `System.out.println("Hi :)");` is fine, even though the `)` in `"Hi :)"` looks unmatched.

Change `check` so it ignores everything:
- between a pair of `"` (a string literal)
- between a pair of `'` (a `char` literal)
- from `//` to the end of the line (a comment)

> Think about it like a light switch. When you see a `"`, flip into "inside a string" mode, and flip back out at the next `"`.

### <a id="file"></a>Step 5: Check a File

In `main`, ask the user for the name of a `.java` file. Read the whole file into one `String`, run `check` on it, and print the result. Try it on one of your own labs. Then break a bracket on purpose and make sure your checker finds it.

<details>
<summary>Stuck on reading a whole file?</summary>

`Files.readString()` reads an entire file into one `String`:

```java
import java.nio.file.Files;
import java.nio.file.Path;

String code = Files.readString(Path.of("Main.java"));
```

It can throw an `IOException`, so put it in a `try`/`catch`, or add `throws IOException` to `main`.

</details>

### <a id="test"></a>Test Your Checker

`\n` in the table means a new line.

| Code | Expected result |
| --- | --- |
| `int[] nums = {1, 2, 3};` | `All brackets match!` |
| `x = (a + b));` | `Line 1, column 12: ) has nothing to close` |
| `if (x > 0 {` | `Line 1, column 11: { is never closed` |
| `for (int i = 0; i < n; i++) {\n    sum += arr[i);\n}` | `Line 2, column 17: expected ] but found )` |
| `while (true) {\n    count++;\n` | `Line 1, column 14: { is never closed` |
| `System.out.println("Hi :)");` | `All brackets match!` |
| `char c = '{';` | `All brackets match!` |
| `// TODO: fix (this later` | `All brackets match!` |

### <a id="javadoc"></a>Step 6: Javadoc

Add Javadoc comments to your `Bracket` and `BracketChecker` classes and each of their methods, then generate the Javadoc HTML reference. See Step 3 of the [Stack and Queue Lab](#Data-Structures-and-Algorithms/Stack-and-Queue-Lab) if you need a refresher.

## Tips, Tricks, and Resources
- [Balanced Brackets with a Stack](https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/)
- [Stack and Queue Notes](#Data-Structures-and-Algorithms/Stack-and-Queue-Notes)

## Extensions
1. Skip `/* … */` comments too. They can span many lines.
2. Handle escaped quotes, like `"She said \"hi\""`, so the `\"` doesn't end the string.
3. Report **every** error in the file, not just the first one.
4. Check HTML instead: every `<p>` needs a `</p>`, every `<div>` needs a `</div>`, and so on.

## Reflection Questions
1. Why is a stack the right data structure for this problem? What would go wrong with a queue?
2. Why does your `Bracket` class need to store a line and column, instead of just the bracket character?
3. What is the runtime of your `check` method in terms of n, the number of characters? What is the most memory the stack could ever use?
4. Java's compiler sometimes reports a missing bracket many lines away from where you actually forgot it. Based on how your checker works, why does that happen?

## How to Submit

Attach your GitHub repository, with your Javadoc, to Google Classroom. Then, show your instructor your GitHub repository and demonstrate your working program in class. You will also need to answer the reflection questions, either written or in person.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
