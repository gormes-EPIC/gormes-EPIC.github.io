# Using the Debugger

A **debugger** lets you pause your program in the middle and look around. You can see the value of every variable and run your code one line at a time. It's like `print` statements, but you don't have to add or remove anything.

This works in VS Code for both Python and Java. You need the right extension first: see [VS Code Basics](#Tutorials/VS-Code-Basics).

## 1. Set a Breakpoint

A **breakpoint** is a spot where your program will pause.

Click in the empty space just **left of a line number**. A red dot appears. Click it again to remove it.

Put it on a line **a little before** where you think the problem is.

## 2. Start Debugging

| Language | How to start |
| --- | --- |
| Python | Click the arrow next to the **▷ Run** button (top right) and pick **Python Debugger: Debug Python File** |
| Java | Click **Debug** just above your `main` method |

Or press `F5`. The program runs until it reaches your breakpoint, then stops. The line it stopped on is highlighted. **That line hasn't run yet.**

## 3. Look Around

When it's paused, the **Run and Debug** panel on the left shows:

| Section | What it shows |
| --- | --- |
| **Variables** | Every variable and its value right now. Click the arrow next to a list or object to see inside |
| **Watch** | Expressions you want to keep an eye on, like `len(scores)` or `nums[i]`. Click **+** to add one |
| **Call Stack** | Which method called which, like a stack diagram. The one on top is running now |

You can also **hover over a variable** in your code to see its value.

## 4. Step Through Your Code

A toolbar appears at the top of the window:

| Button | Key | What it does |
| --- | --- | --- |
| ▷ Continue | `F5` | Run until the next breakpoint |
| ↷ Step Over | `F10` | Run this line, then pause on the next one |
| ↓ Step Into | `F11` | Go **inside** the function or method on this line |
| ↑ Step Out | `Shift+F11` | Finish this function and pause where it was called |
| ↻ Restart | `Ctrl+Shift+F5` | Start over from the beginning |
| ■ Stop | `Shift+F5` | Stop debugging |

Watch the **Variables** panel as you step. When a value changes to something you didn't expect, you've found your bug!

## Example: Finding an Off-by-One Bug

This Java method crashes with an `ArrayIndexOutOfBoundsException`:

```java
public static int sum(int[] nums) {
    int total = 0;
    for (int i = 0; i <= nums.length; i++) {
        total += nums[i];
    }
    return total;
}
```

1. Put a breakpoint on the `total += nums[i];` line.
2. Start debugging. It pauses with `i = 0`.
3. Press `F5` to continue. Each time it pauses, check `i` and `nums.length` in **Variables**.
4. When `i` is 3 and `nums.length` is 3, ask yourself: is there a `nums[3]`?

## Extra Tools

- **Conditional breakpoints:** right-click the space left of a line number and pick **Add Conditional Breakpoint**. Type a condition like `i == 99`. It only pauses when that's true, which is great for long loops.
- **Debug Console:** at the bottom of the window. Type any expression, like `scores[2]` or `nums.length`, to see its value while you're paused.
- **Recursion:** set a breakpoint inside a recursive function and watch the **Call Stack** grow with each call. It's a live stack diagram!

## Tips

- **Did it run without stopping?** The breakpoint might be on a line that never runs. Move it earlier.
- **Debugging a program that asks for input?** Type your answers in the **Terminal** at the bottom.
- **Not sure where to start?** Put a breakpoint on the first line of the function that crashed. See [Reading Error Messages](#Tutorials/Reading-Error-Messages) to find which one that is.
