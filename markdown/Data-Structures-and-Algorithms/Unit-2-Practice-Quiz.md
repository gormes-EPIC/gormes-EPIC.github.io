# Unit 2 Practice Quiz

<quiz-mode></quiz-mode>

## Question 1

Which data structure is **first in, first out** (FIFO)?

- A. A stack
- B. A queue
- C. An array
- D. The call stack

<details>
<summary>Click here to view the answer</summary>

B. A queue

The first one in line is the first one served. A stack is LIFO: last in, first out.

</details>

## Question 2

What does this print?

```java
Stack<String> s = new Stack<>();
s.push("red");
s.push("green");
s.push("blue");
s.pop();
s.push("gold");
System.out.println(s.peek());
System.out.println(s.size());
System.out.println(s);
```

<details>
<summary>Click here to view the answer</summary>

```
gold
3
[red, green, gold]
```

`pop()` takes `"blue"` off the top, then `"gold"` goes on top. Printing a `Stack` lists it bottom to top.

</details>

## Question 3

What do you call the stack of method calls that are still running? Each recursive call gets pushed on top of it.

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the term (two words).">call stack</quiz-answer>

The **call stack.** Too many calls on it causes a `StackOverflowError`.

</details>

## Question 4

Sort each job by the best data structure for it.

<drag-sort buckets="Stack, Queue">
<drag-item bucket="Stack">Checking that every <code>&lt;div&gt;</code> tag has a matching <code>&lt;/div&gt;</code></drag-item>
<drag-item bucket="Stack">Evaluating a postfix expression</drag-item>
<drag-item bucket="Stack">Recursive calls waiting to finish</drag-item>
<drag-item bucket="Stack">A pile of plates in a cafeteria</drag-item>
<drag-item bucket="Queue">Callers on hold for a help line</drag-item>
<drag-item bucket="Queue">Songs in a "play next" list</drag-item>
<drag-item bucket="Queue">Key presses waiting for the game to handle them</drag-item>
<drag-item bucket="Queue">Students turning in tests, graded in the order they came in</drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

- **Stack** (newest first): matching tags, postfix, recursive calls, plates.
- **Queue** (oldest first): callers on hold, "play next" songs, key presses, tests in order.

</details>

## Question 5

What does this print?

```java
Queue<Integer> q = new LinkedList<>();
q.add(10);
q.add(20);
q.add(5);
q.add(q.remove() + q.remove());
System.out.println(q);
System.out.println(q.peek());
```

<details>
<summary>Click here to view the answer</summary>

```
[5, 30]
5
```

The two `remove()` calls take `10` and `20` off the front. Their sum, `30`, goes on the back.

</details>

## Question 6

Evaluate this postfix (Reverse Polish Notation) expression:

`8 3 - 2 4 * +`

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type a number.">13</quiz-answer>

**13.** `8 3 -` is 5. `2 4 *` is 8. Then `5 8 +` is 13.

</details>

## Question 7

What is `A * (B + C)` in postfix?

- A. `A B * C +`
- B. `A B C + *`
- C. `* A + B C`
- D. `A B C * +`

<details>
<summary>Click here to view the answer</summary>

B. `A B C + *`

The parentheses make `B + C` happen first, so its `+` comes before the `*`. C is prefix.

</details>

## Question 8

Write a method `reverseQueue` that reverses a `Queue<Integer>`, using a `Stack`.

For example, a queue holding `[1, 2, 3, 4]` holds `[4, 3, 2, 1]` afterward.

<details>
<summary>Click here to view the answer</summary>

```java
public static void reverseQueue(Queue<Integer> q) {
    Stack<Integer> stack = new Stack<>();
    while (!q.isEmpty()) {
        stack.push(q.remove());
    }
    while (!stack.isEmpty()) {
        q.add(stack.pop());
    }
}
```

Check yours: Does everything go *into* the stack first, then back into the queue? The stack flips the order.

</details>

## Question 9

What do you call the rule that says which operators go first, like `*` before `+`?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">precedence</quiz-answer>
<quiz-answer>order of operations</quiz-answer>

**Precedence.** Postfix and prefix don't need it, or parentheses, because the order is built in.

</details>

## Question 10

This method turns a number into binary using a stack. Put the lines in order. Build the stack first, then make `result`.

<drag-order>

```java
public static String toBinary(int n) {
    Stack<Integer> stack = new Stack<>();
    while (n > 0) {
        stack.push(n % 2);
        n = n / 2;
    }
    String result = "";
    while (!stack.isEmpty()) {
        result += stack.pop();
    }
    return result;
}
```

</drag-order>

<details>
<summary>Click here to view the answer</summary>

```java
public static String toBinary(int n) {
    Stack<Integer> stack = new Stack<>();
    while (n > 0) {
        stack.push(n % 2);
        n = n / 2;
    }
    String result = "";
    while (!stack.isEmpty()) {
        result += stack.pop();
    }
    return result;
}
```

The remainders come out last digit first, so the stack flips them. `toBinary(13)` returns `"1101"`.

</details>

## Question 11

`q` is an **empty** `Queue<Integer>`. What does `q.poll()` do?

- A. It throws a `NoSuchElementException`.
- B. It returns `null`.
- C. It returns `0`.
- D. It waits until something is added.

<details>
<summary>Click here to view the answer</summary>

B. It returns `null`.

`remove()` would throw an exception. `poll()` returns `null` instead.

</details>

## Question 12

What does this print?

```java
static void echo(int n) {
    if (n == 0) return;
    System.out.println("in " + n);
    echo(n - 1);
    System.out.println("out " + n);
}

// in main:
echo(3);
```

<details>
<summary>Click here to view the answer</summary>

```
in 3
in 2
in 1
out 1
out 2
out 3
```

Each call waits on the **call stack** until the call above it finishes. The last call in is the first one out.

</details>

## Question 13

Write `(A + B) * (C - D)` in **postfix**.

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type it with spaces, like A B +">A B + C D - *</quiz-answer>

**`A B + C D - *`.** Each pair in parentheses becomes postfix first. The `*` joins them at the end.

</details>

## Question 14

Which stack job is $O(n)$, not $O(1)$?

- A. `push`
- B. `pop`
- C. `peek`
- D. Checking whether a value is anywhere in the stack

<details>
<summary>Click here to view the answer</summary>

D. Checking whether a value is anywhere in the stack

`push`, `pop`, and `peek` only touch the top. Searching might have to look at every item.

</details>

## Question 15

Write a method `peekSecond` that returns the **second** item from the top of a `Stack<Integer>`. The stack must be the same afterward. You can assume it has at least 2 items.

For example, if `9` is on top of `2`, `peekSecond` returns `2`.

<details>
<summary>Click here to view the answer</summary>

```java
public static int peekSecond(Stack<Integer> s) {
    int top = s.pop();
    int second = s.peek();
    s.push(top);
    return second;
}
```

Check yours: Did you put the top item back? You can only reach the second item by taking the top one off first.

</details>

## Question 16

What do you call notation where the operator comes **before** its two operands, like `+ 3 4`?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">prefix</quiz-answer>
<quiz-answer>polish</quiz-answer>
<quiz-answer>prefix notation</quiz-answer>

**Prefix** (also called Polish notation). Postfix puts it after, and infix puts it between.

</details>

## Question 17

What does this print?

```java
Queue<String> line = new LinkedList<>();
line.add("Ana");
line.add("Bo");
line.add("Cam");
line.add("Dee");
for (int i = 0; i < 2; i++) {
    String rider = line.remove();
    line.add(rider);
}
System.out.println(line.remove());
System.out.println(line);
```

<details>
<summary>Click here to view the answer</summary>

```
Cam
[Dee, Ana, Bo]
```

The loop moves Ana, then Bo, from the front to the back, so the line is `[Cam, Dee, Ana, Bo]`. Then Cam leaves.

</details>

## Question 18

Sort each expression by its notation.

<drag-sort buckets="Infix, Prefix, Postfix">
<drag-item bucket="Infix"><code>3 + 4</code></drag-item>
<drag-item bucket="Infix"><code>(1 + 2) * 3</code></drag-item>
<drag-item bucket="Prefix"><code>+ 3 4</code></drag-item>
<drag-item bucket="Prefix"><code>* + 1 2 3</code></drag-item>
<drag-item bucket="Postfix"><code>3 4 +</code></drag-item>
<drag-item bucket="Postfix"><code>1 2 + 3 *</code></drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

| Infix | Prefix | Postfix |
| --- | --- | --- |
| `3 + 4` | `+ 3 4` | `3 4 +` |
| `(1 + 2) * 3` | `* + 1 2 3` | `1 2 + 3 *` |

Each row is the same math written three ways.

</details>

## Question 19

Why won't this line compile?

```java
Queue<Integer> q = new Queue<>();
```

- A. `Queue` needs a size, like `new Queue<>(10)`.
- B. `Queue` is an interface, so you have to pick a class that implements it, like `LinkedList`.
- C. You can't use `Integer` in a queue.
- D. `Queue` must be spelled `Queue<int>`.

<details>
<summary>Click here to view the answer</summary>

B. `Queue` is an interface, so you have to pick a class that implements it, like `LinkedList`.

Write `Queue<Integer> q = new LinkedList<>();` instead.

</details>

## Question 20

Write a method `removeAll` that removes every copy of `target` from a `Stack<Integer>`. The other items must stay in the same order. Use a second stack.

For example, if the stack holds `[3, 7, 3, 1, 3]` (bottom to top), `removeAll(s, 3)` leaves `[7, 1]`.

<details>
<summary>Click here to view the answer</summary>

```java
public static void removeAll(Stack<Integer> s, int target) {
    Stack<Integer> temp = new Stack<>();
    while (!s.isEmpty()) {
        int value = s.pop();
        if (value != target) {
            temp.push(value);
        }
    }
    while (!temp.isEmpty()) {
        s.push(temp.pop());
    }
}
```

Check yours: Moving items to `temp` flips them. Moving them back flips them again, so the order comes out the same.

</details>

## Question 21

Evaluate this prefix expression:

`+ 2 * 3 5`

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type a number.">17</quiz-answer>

**17.** `* 3 5` is 15. Then `+ 2 15` is 17.

</details>

## Question 22

In a theme park simulation, riders arrive faster than the ride can load them. What happens to the **wait time** as the simulation runs?

- A. It stays the same.
- B. It goes down, because the ride warms up.
- C. It keeps growing, because the queue keeps getting longer.
- D. It goes to zero.

<details>
<summary>Click here to view the answer</summary>

C. It keeps growing, because the queue keeps getting longer.

When arrivals beat **throughput**, the line never catches up. Simulations let you test fixes, like adding a second car, without building anything.

</details>
