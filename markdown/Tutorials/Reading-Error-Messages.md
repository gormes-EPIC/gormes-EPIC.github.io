# Reading Error Messages

An error message isn't the computer yelling at you. It's a clue. It tells you **what** went wrong and **where**. This tutorial shows you how to read errors in Python and Java.

## The Three Questions

Every error message answers three questions. Find these first:

1. **What kind of error is it?** (like `TypeError` or `NullPointerException`)
2. **What does the message say?** (the words after the error type)
3. **Which line?** (a file name and a line number)

## Python: Read From the Bottom Up

Here's a program that crashes:

```python
def average(scores):
    total = 0
    for score in scores:
        total += score
    return total / len(scores)

scores = [90, 85, "77", 100]
print(average(scores))
```

And here's the error, called a **traceback**:

```
Traceback (most recent call last):
  File "/home/student/project/grades.py", line 8, in <module>
    print(average(scores))
          ~~~~~~~^^^^^^^^
  File "/home/student/project/grades.py", line 4, in average
    total += score
TypeError: unsupported operand type(s) for +=: 'int' and 'str'
```

**Start at the last line.** That's the error type and message:

- **Type:** `TypeError`, so a value is the wrong type.
- **Message:** you can't add (`+=`) an `int` and a `str`.

**Then look just above it.** That's where it crashed: line 4, `total += score`, inside `average`.

**The lines above that** show how the program got there. Line 8 called `average`. So one of the scores is a string. Sure enough, `"77"` has quotes around it!

### Common Python Errors

| Error | What it usually means |
| --- | --- |
| `SyntaxError` | Python can't read the line: a missing `:`, `)`, or quote. Check the line **before** it too |
| `IndentationError` | The spaces at the start of a line don't line up |
| `NameError` | You used a name Python doesn't know. Check the spelling, or define it first |
| `TypeError` | A value is the wrong type, like adding a number and a string |
| `ValueError` | The type is right but the value isn't, like `int("hello")` |
| `IndexError` | A list index is too big. A list of 3 items has indexes 0, 1, and 2 |
| `KeyError` | That key isn't in the dictionary |
| `AttributeError` | That object doesn't have that method or variable. Check the spelling, or check for `None` |
| `ZeroDivisionError` | You divided by zero. Is a list empty? |
| `ModuleNotFoundError` | That package isn't installed, or your virtual environment isn't on |

## Java: Two Kinds of Errors

### Compile Errors (from `javac`)

These happen **before** your program runs. Java shows the file, the line number, and a `^` under the spot:

```
Main.java:3: error: ';' expected
        int count = 5
                     ^
1 error
```

Line 3 is missing a semicolon. Fix it and compile again.

> **Fixing one error can show a new one.** Java stops at some errors before it checks for others. That's normal. Keep going one at a time.

```
Main.java:4: error: cannot find symbol
        System.out.println(cout);
                           ^
  symbol:   variable cout
  location: class Main
```

`cannot find symbol` means Java doesn't know that name. Here it's a typo: `cout` should be `count`.

### Runtime Errors (Exceptions)

These happen **while** your program runs. Here's a loop that goes one step too far:

```java
public static int sum(int[] nums) {
    int total = 0;
    for (int i = 0; i <= nums.length; i++) {
        total += nums[i];
    }
    return total;
}
```

```
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
	at Main.sum(Main.java:5)
	at Main.main(Main.java:12)
```

**In Java, read from the top down.** This is the opposite of Python.

- **First line:** the type and message. You asked for index 3, but the array only has 3 items (indexes 0 to 2).
- **First `at` line:** where it crashed, line 5 in `sum`.
- **The `at` lines below it** show what called it: `main`, on line 12.

The fix: change `<=` to `<`.

### Common Java Errors

| Error | What it usually means |
| --- | --- |
| `';' expected` | A missing semicolon, usually at the end of that line |
| `cannot find symbol` | A misspelled name, a missing `import`, or a variable used outside its `{ }` |
| `incompatible types` | You put the wrong type in a variable, like a `String` in an `int` |
| `missing return statement` | Some path through your method doesn't `return` |
| `NullPointerException` | You used a variable that's `null`. Did you forget to create the object with `new`? |
| `ArrayIndexOutOfBoundsException` | An array index is too big or negative. Check `<` vs `<=` |
| `StringIndexOutOfBoundsException` | The same thing, for a character in a String |
| `InputMismatchException` | `Scanner` expected a number but got something else |
| `StackOverflowError` | A recursive method never reaches its base case |

## When You're Still Stuck

1. **Read the line it points to slowly**, out loud if it helps.
2. **Search the error message** (without your variable names) on the web. Lots of people have seen it before.
3. **Print values** right before the crash to see what they really are.
4. **Use the debugger** to pause and look around. See [Using the Debugger](#Tutorials/Using-the-Debugger).
5. **Ask for help** and bring the whole error message with you.
