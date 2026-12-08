# Stack and Queue Notes

<tabs>
<tab title="Grade Level">

## Vocabulary

| Vocabulary | Description |
| --- | --- |
| stack | A data structure where the last item added is the first one removed (LIFO) |
| queue | A data structure where the first item added is the first one removed (FIFO) |
| LIFO | Last in, first out |
| FIFO | First in, first out |
| top | The end of a stack where items are pushed and popped |
| front / back | A queue removes from the front and adds to the back |
| circular array | An array where the index wraps from the last spot back to 0, using `%` |
| infix notation | The operator goes between its operands: `3 + 4` |
| postfix notation | Also called Reverse Polish Notation (RPN). The operator goes after its operands: `3 4 +` |
| prefix notation | The operator goes before its operands: `+ 3 4` |
| precedence | Which operators go first: `*` and `/` before `+` and `-` |

## Stacks

A **stack** is **last in, first out** (LIFO): the last item you put in is the first one you take out. Think of a stack of plates. You add plates to the top, and you take plates off the top. You can't pull one from the middle.

<img src="/assets/dsa/stack-push-pop.png" alt="A stack holding 5 at the bottom, 8, and 7 at the top. A green arrow shows push(2) putting 2 on the top. A red arrow shows pop() taking the top item, 7, off. Caption: Last in, first out (LIFO): only the top can be reached.">

You've used stacks already:
- The **undo** button undoes your most recent change first.
- The browser's **back** button goes to the page you were on most recently.
- The **call stack** from recursion: each method call is pushed on top, and it's popped off when it returns.

| Method | What it does |
| --- | --- |
| `push(x)` | Puts `x` on the top. |
| `pop()` | Removes the top item and returns it. |
| `peek()` | Returns the top item without removing it. |
| `size()` | Returns how many items are in the stack. |
| `isEmpty()` | Returns `true` if the stack has no items. |

Step through this code to watch the stack change. Only the top is ever touched.

<code-stepper example="stack-basics"></code-stepper>

Calling `pop()` or `peek()` on an **empty** stack throws an `EmptyStackException`. There's nothing on top to give back.

## Queues

A **queue** is **first in, first out** (FIFO): the first item you put in is the first one you take out. Think of a line at the store. New people join at the **back**, and the person at the **front** is served next.

<img src="/assets/dsa/queue-add-remove.png" alt="A queue holding 4 at the front, 9, and 6 at the back. A red arrow shows remove() taking 4 from the front. A green arrow shows add(2) joining at the back. Caption: First in, first out (FIFO): items leave in the order they came in.">

Queues show up whenever things should be handled in the order they arrive:
- A **printer** prints jobs in the order they were sent.
- A **playlist** plays the next song in line.
- A game handles **key presses** in the order you pressed them.

| Method | What it does |
| --- | --- |
| `add(x)` | Puts `x` at the back. |
| `remove()` | Removes the front item and returns it. |
| `peek()` | Returns the front item without removing it. |
| `size()` | Returns how many items are in the queue. |
| `isEmpty()` | Returns `true` if the queue has no items. |

Step through this code. Items join at the back and leave from the front.

<code-stepper example="queue-basics"></code-stepper>

Calling `remove()` on an **empty** queue throws a `NoSuchElementException`. (`peek()` on Java's built-in queue returns `null` instead. Your own queue in the lab throws the exception.)

## Building a Stack with an Array

In the [Stack and Queue Lab](#Data-Structures-and-Algorithms/Stack-and-Queue-Lab), you'll build your own stack on top of an array. It needs two instance variables:
- an `int[]` that holds the data, and
- an `int` that counts how many items are in the stack.

The trick is to make the **end** of the array the top of the stack. The top item is always at index `count - 1`. Pushing fills the next empty spot, and popping just makes `count` smaller. Nothing ever has to shift over, so both are fast.

| Index | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **data** | 5 | 8 | 7 | | | |

Here `count` is 3, so the top is `data[2]`, which is 7.

**When the array is full**, make a new array that's bigger (usually twice the size), copy everything over, and use the new one from then on:

```java
data = Arrays.copyOf(data, data.length * 2);
```

`System.arraycopy()` works too. Either way, copying is $O(n)$. But it happens so rarely that pushing is still $O(1)$ on average.

## Building a Queue with an Array

A queue is trickier. The simple way is to keep the front at index 0. But then every `remove()` has to shift every other item one spot left, like a whole line of people shuffling forward. That makes `remove()` $O(n)$.

The better way is a **circular array**. Keep track of where the front is, and let the queue wrap around:
- `front` is the index of the front item.
- `count` is how many items are in the queue.
- The next `add` goes at index `(front + count) % data.length`.
- `remove()` moves `front` forward with `front = (front + 1) % data.length`.

The `%` is what makes it circular: when an index goes past the last spot, it wraps back to 0. Step through it:

<code-stepper example="circular-queue"></code-stepper>

When a circular array is full, make a bigger array and copy the items over **in order, starting from `front`**. Put them at the start of the new array, then set `front` to 0.

## Runtimes

| Method | Stack (array) | Queue (shifting array) | Queue (circular array) |
| --- | --- | --- | --- |
| `push` / `add` | $O(1)$ on average | $O(1)$ on average | $O(1)$ on average |
| `pop` / `remove` | $O(1)$ | $O(n)$ | $O(1)$ |
| `peek` | $O(1)$ | $O(1)$ | $O(1)$ |
| `size`, `isEmpty` | $O(1)$ | $O(1)$ | $O(1)$ |

`push` and `add` are $O(n)$ the one time the array has to grow. Since the array doubles, that happens so rarely that the **average** cost stays $O(1)$.

## Throwing Exceptions

When a method can't do its job, like popping an empty stack, it should **throw an exception** instead of returning a made-up value:

```java
throw new EmptyStackException();
throw new NoSuchElementException("Queue is empty");
throw new IllegalArgumentException("Invalid postfix expression");
```

The first two are in `java.util`, so import them at the top of your file. When you test, you can check that an exception happens with `try` / `catch`:

```java
try {
    emptyStack.pop();
    System.out.println("Oops, no exception!");
} catch (EmptyStackException e) {
    System.out.println("Threw EmptyStackException, like it should.");
}
```

## Javadoc

Every public method in your stack and queue gets a **Javadoc** comment. See Step 3 of the [Stack and Queue Lab](#Data-Structures-and-Algorithms/Stack-and-Queue-Lab) for how to write them and make the web pages. Include each method's **runtime** in its description, like "This method is O(1)."

## Java's Built-in Stack and Queue

Java already has both, in `java.util`:

```java
Stack<Integer> stack = new Stack<>();
Queue<Integer> queue = new LinkedList<>();
```

- `Queue` is an **interface**, not a class, so you can't write `new Queue<>()`. Pick a class that implements it, like `LinkedList`.
- The `<Integer>` is a **generic** type. It has to be a class, so you write `Integer`, not `int`. Java turns `int`s into `Integer`s for you (that's called **autoboxing**).
- In the RPN lab, a `Stack<String>` or `Stack<Character>` can hold operators.

Java's queue has two versions of some methods:

| Throws an exception when empty | Returns `null` when empty |
| --- | --- |
| `remove()` | `poll()` |
| `element()` | `peek()` |

(`add` and `offer` both add to the back. They only differ for queues with a size limit.)

## Infix, Postfix, and Prefix Notation

There are three ways to write the same math:

| Notation | Example | The operator goes… |
| --- | --- | --- |
| **Infix** | `3 + 4` | between the operands |
| **Postfix** (Reverse Polish Notation) | `3 4 +` | after the operands |
| **Prefix** (Polish Notation) | `+ 3 4` | before the operands |

People write infix. Computers like **postfix**, because it needs no parentheses and no precedence rules. You read it once, left to right, and the order is already built in. For example, `(3 + 4) * 2` in infix is `3 4 + 2 *` in postfix.

<details>
<summary>Try it: write <code>3 + 4 * 2</code> in postfix and prefix.</summary>

The `*` goes first because of precedence, so `4 * 2` stays together.

- **Postfix:** `3 4 2 * +`
- **Prefix:** `+ 3 * 4 2`

</details>

## Evaluating Postfix with a Stack

A stack makes postfix easy:
1. Read the tokens left to right.
2. If a token is a **number**, push it.
3. If it's an **operator**, pop two numbers, do the math, and push the result.
4. At the end, the one number left on the stack is the answer.

Step through `7 2 + 9 / 3 5 * -`:

<code-stepper example="postfix"></code-stepper>

**Watch the order.** The **first** number you pop is the **right** side. For `+` and `*` it doesn't matter, but for `-` and `/` it does: `9 3 -` is `9 - 3`, not `3 - 9`.

Also, Java's `int` division drops the decimal: `7 / 2` is `3`.

A postfix expression is **invalid** if:
- an operator comes when there are fewer than two numbers on the stack (like `5 +`),
- more than one number is left at the end (like `3 4 5 +`), or
- a token isn't a number or an operator (like `3 x +`).

## Working with Strings

The RPN lab gives you expressions as one `String`. A few tools help:

- **Split it into tokens:** `String[] tokens = input.split(" ");` makes `"7 2 +"` into `["7", "2", "+"]`.
- **Turn a token into a number:** `Integer.parseInt("42")` is `42`.
- **Compare strings with `.equals()`**, never `==`: `token.equals("+")`.
- **`-` or a negative number?** The operator is exactly `"-"`. A negative number, like `"-3"`, is longer than one character.
- **Build the output** with `+=` or a `StringBuilder`, then use `.trim()` to cut the extra space at the end.

## Converting Infix to Postfix

You can also use a stack to turn infix into postfix. This time the stack holds **operators**, and numbers (or letters) go straight to the output.

The rules:
- **A number or letter:** put it in the output.
- **`(`:** always push it.
- **`)`:** pop operators to the output until you reach the `(`. Then throw the `(` away.
- **An operator:** first pop any operators on top with **higher or equal** precedence to the output (stop at a `(`). Then push it.
- **At the end:** pop everything left to the output.

A small helper method that returns an operator's precedence (like 2 for `*` and `/`, and 1 for `+` and `-`) makes the comparisons easy. Step 3 of the [Reverse Polish Notation Lab](#Data-Structures-and-Algorithms/Reverse-Polish-Notation-Lab) walks through `a + b * c + ( d * e + f ) * g` one token at a time.

**Check your work:** translate an expression with numbers, evaluate the postfix, and make sure you get the same answer as the infix.

## Testing

Test each method as soon as you write it, not all at the end. Try the **edge cases**:
- an empty stack or queue (pop, remove, and peek should throw),
- a full array (the next push or add should grow it),
- a circular queue that has wrapped around,
- a postfix expression that's just one number, like `"5"`,
- negative numbers, like `"-3 4 +"`,
- invalid expressions.

</tab>
<tab title="Explain It Like I'm 10">

## Words to Know

- **Stack:** a pile where you can only add or take from the top.
- **Queue:** a line where you join at the back and leave from the front.
- **Push / pop:** put something on top of a stack / take the top thing off.
- **Peek:** look at the top (or front) without taking it.
- **Postfix:** a way to write math where the sign comes after the numbers, like `3 4 +`.

## A Stack of Plates

Picture a stack of plates in a cafeteria. You put a clean plate on the **top**. When you need one, you take it off the **top**. The plate you put on last is the first one you take. That's a **stack**: last in, first out.

Your computer uses stacks all the time. When you press **undo**, it undoes the last thing you did first. When you press **back** in a browser, it goes to the last page you visited.

Press Next to watch a stack. Notice that only the top ever changes.

<code-stepper example="stack-basics"></code-stepper>

## A Line at the Store

Now picture a line at the store. New people join at the **back**. The person at the **front** gets helped first. The person who got there first leaves first. That's a **queue**: first in, first out.

A printer is a queue: it prints pages in the order you sent them.

<code-stepper example="queue-basics"></code-stepper>

## Why Not Just Use a List?

You could! But a stack or a queue keeps you from making mistakes. A stack **only** lets you touch the top. A queue **only** lets you take from the front. That's exactly what you want for undo buttons and lines.

## A Line That Goes in a Circle

If a line of people all shuffled forward every time someone left, that would be slow. Instead, imagine the people stay put, and a sign that says "front" moves to the next person. When the sign reaches the end, it wraps around to the start, like the hands of a clock. That's a **circular array**.

<code-stepper example="circular-queue"></code-stepper>

## Math Without Parentheses

We usually write math like `3 + 4`. That's called **infix**, because the `+` is in the middle. But there's another way, called **postfix**, where the sign comes last: `3 4 +`.

Postfix never needs parentheses. A computer reads it left to right with a stack:
- See a number? Put it on the stack.
- See a sign, like `+`? Take two numbers off, do the math, and put the answer back.

<code-stepper example="postfix"></code-stepper>

When you take two numbers off, the first one you take is the one on the **right**. So `9 3 -` means `9 - 3`, which is 6.

## Oops, It's Empty!

What if you try to take a plate from an empty stack, or help the next person in an empty line? There's nothing there! Java stops and **throws an exception** to tell you something went wrong.

</tab>
<tab title="Just the Highlights">

## Key Ideas

- **Stack:** last in, first out (LIFO). Add and remove at the **top**.
- **Queue:** first in, first out (FIFO). Add at the **back**, remove from the **front**.
- Popping an empty stack throws `EmptyStackException`. Removing from an empty queue throws `NoSuchElementException`.
- A stack built on an array uses the **end** of the array as the top, so nothing shifts.
- A queue built on a **circular array** keeps a `front` index, and wraps around with `%`.

## Methods

| Stack | Queue | What it does |
| --- | --- | --- |
| `push(x)` | `add(x)` | Add an item |
| `pop()` | `remove()` | Remove and return the next item |
| `peek()` | `peek()` | Look at the next item without removing it |
| `size()`, `isEmpty()` | `size()`, `isEmpty()` | How many items / is it empty |

```java
Stack<Integer> stack = new Stack<>();
Queue<Integer> queue = new LinkedList<>();   // Queue is an interface
```

## Runtimes

| | Stack (array) | Queue (shifting) | Queue (circular) |
| --- | --- | --- | --- |
| Add | $O(1)$ average | $O(1)$ average | $O(1)$ average |
| Remove | $O(1)$ | $O(n)$ | $O(1)$ |
| Peek, size, isEmpty | $O(1)$ | $O(1)$ | $O(1)$ |

Growing a full array is $O(n)$, but doubling makes it rare, so adding is $O(1)$ on average.

## Circular Array

- Next `add` goes at `(front + count) % data.length`.
- `remove()` does `front = (front + 1) % data.length`.
- When it's full, copy the items in order starting from `front` into a bigger array.

## Notation

| Infix | Postfix (RPN) | Prefix |
| --- | --- | --- |
| `3 + 4` | `3 4 +` | `+ 3 4` |
| `(3 + 4) * 2` | `3 4 + 2 *` | `* + 3 4 2` |
| `3 + 4 * 2` | `3 4 2 * +` | `+ 3 * 4 2` |

## Evaluating Postfix

Number → push it. Operator → pop the **right** side, pop the left side, push the result. At the end, pop the answer.

## Infix to Postfix

The stack holds operators. Numbers go to the output. `(` → push. `)` → pop to the `(`. Operator → pop higher or equal precedence first, then push. End → pop everything.

## Watch Out For

- **Operand order:** the first number popped is the **right** side of `-` and `/`.
- **Integer division:** `7 / 2` is `3`.
- **Strings:** use `.equals()`, not `==`. `"-"` is an operator, but `"-3"` is a number.
- **`new Queue<>()` won't compile:** use `new LinkedList<>()`.
- **Generics need classes:** `Stack<Integer>`, not `Stack<int>`.
- **Empty checks:** throw the right exception instead of returning a made-up value.

</tab>
</tabs>
