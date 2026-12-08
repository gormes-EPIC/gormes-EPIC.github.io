# Recursion Refresher Notes

<tabs>
<tab title="Grade Level">

Merge sort and quick sort are both **recursive**. Use these notes to brush up on recursion before you write them.

## Vocabulary

| Vocabulary | Description |
| ----------- | ----------- |
| recursion | when a method calls itself to solve a smaller version of the same problem |
| base case | a problem so small you already know the answer; it stops the recursion |
| recursive case | the part where the method calls itself on a smaller problem |
| iteration | repeating code with a loop until a condition is met |
| stack overflow | an error when too many method calls pile up on the call stack |
| divide and conquer | split a problem into smaller pieces, solve each piece, then combine the answers |

## What is Recursion?

**Recursion** is when a method calls itself to solve smaller versions of the same problem. Eventually the problem gets so small that you already know the answer. That's the **base case**. From there, each bigger problem gets solved, one by one, until the original problem is solved.

Every recursive method needs two things:

- **A recursive case:** the method calls itself on a smaller problem.
- **A base case:** a known answer that stops the recursion.

For example, here's how `power(2, 3)` finds $2^3$. Each call waits for the call below it, then multiplies its answer by 2:

<img src="/assets/dsa/recursion-refresher-power.png" alt="power(2, 3) calls power(2, 2), which calls power(2, 1), which calls power(2, 0) = 1, the base case. The answers come back up: 2, then 4, then 8.">

## Iteration vs. Recursion

Both can solve the same problems. They just think about them differently. Here's how each one finds $2^5$:

| | Iteration | Recursion |
| --- | --- | --- |
| **How it works** | A loop repeats until a condition is met. | A method calls itself on a smaller problem. |
| **Finding $2^5$** | Start a counter at 0. Each time through the loop, multiply by 2 and add 1 to the counter. Stop when the counter is 5. | To find $2^5$, find $2^4$ and multiply by 2. To find $2^4$, find $2^3$, and so on. $2^0$ is 1, so work back up from there. |

## Example: Factorial

$n!$ ("n factorial") multiplies every whole number from 1 up to $n$:

$$5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$$

<details>
<summary>Try it first: what are the recursive case and the base case for n!?</summary>

- **Recursive case:** $n! = n \cdot (n-1)!$. For example, $5! = 5 \cdot 4!$.
- **Base case:** $0! = 1$.

</details>

<div class="side-by-side">
<div>

**Iteratively** (with a loop)

```java
public static int factorial(int n) {
    int result = 1;
    for (int i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
```

</div>
<div>

**Recursively**

```java
public static int factorial(int n) {
    if (n == 0) {
        return 1;                    // base case
    } else {
        return n * factorial(n - 1); // recursive case
    }
}
```

</div>
</div>

Step through `factorial(4)` to watch the **call stack**. Each call gets its own frame and its own `n`. The frames pile up until the base case, then each one is popped off as it returns.

<recursion-stepper example="factorial" n="4"></recursion-stepper>

## What Happens Without a Base Case?

```java
public static int factorial(int n) {
    return n * factorial(n - 1);
}
```

Nothing ever stops it. `factorial(3)` calls `factorial(2)`, which calls `factorial(1)`, then `factorial(0)`, `factorial(-1)`, and on forever. Every call waits on the **call stack**, and none of them ever finish and get "popped off." Eventually the stack runs out of room and Java throws a `StackOverflowError`.

## Example: Fibonacci

In the Fibonacci sequence, each number is the sum of the two before it:

$$0, 1, 1, 2, 3, 5, 8, 13, \ldots$$

So $f(n) = f(n-1) + f(n-2)$. This one has **two** base cases: $f(0) = 0$ and $f(1) = 1$.

```java
public static int fibonacci(int n) {
    if (n == 0) {        // f(0) = 0
        return 0;
    } else if (n == 1) { // f(1) = 1
        return 1;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}
```

Each call makes **two** more calls, so the recursion tree branches:

<img src="/assets/dsa/recursion-fibonacci-tree.png" alt="The recursion tree for fib(4). fib(4) calls fib(3) and fib(2). fib(3) calls fib(2) and fib(1). Each fib(2) calls fib(1) and fib(0), the base cases, which return 1 and 0. The answers add back up: fib(2) = 1, fib(3) = 2, and fib(4) = 3. Both fib(2) calls are highlighted, because the same call is solved twice.">

Notice `fib(2)` gets solved twice. As $n$ grows, this repeats a *lot* of work.

Step through `fibonacci(4)` to see the same calls on the stack. A frame finishes its first call, `fibonacci(n - 1)`, before it starts the second one, `fibonacci(n - 2)`.

<recursion-stepper example="fibonacci" n="4"></recursion-stepper>

## Divide and Conquer

A **divide-and-conquer** algorithm solves a problem in three steps:

1. **Divide:** split the problem into smaller subproblems.
2. **Conquer:** solve each subproblem (usually recursively).
3. **Combine:** put the answers together to solve the original problem.

What does that remind you of? Recursion! Merge sort and quick sort both work this way.

### Merge Sort

1. **Divide:** split the array into two halves.
2. **Conquer:** recursively merge sort both halves.
3. **Combine:** merge the two sorted halves into one sorted array.

<img src="/assets/dsa/recursion-merge-sort-tree.png" alt="Merge sort splitting [38, 27, 43, 3, 9, 82, 10] down to single items, then merging them back into [3, 9, 10, 27, 38, 43, 82]">

### Quick Sort

1. **Divide:** pick a **pivot**. Move everything smaller than the pivot to its left and everything bigger to its right.
2. **Conquer:** recursively quick sort the left side and the right side.
3. **Combine:** nothing to do! The pivot is already in its final spot, so once both sides are sorted, the whole array is sorted.

<img src="/assets/dsa/recursion-quick-sort-tree.png" alt="Quick sort on [9, -3, 5, 2, 6, 8, -6, 1, 3], using the last item as the pivot each time">

## Key Ideas

- A recursive method calls itself on a **smaller** problem.
- It always needs a **base case**, or it causes a stack overflow.
- Anything you can do with a loop, you can do with recursion, and the other way around.
- Merge sort and quick sort are **divide and conquer** algorithms: divide, conquer recursively, combine.

</tab>
<tab title="Explain It Like I'm 10">

## Words to Know

- **Recursion:** when a method calls itself to solve a smaller piece of the same problem.
- **Base case:** the tiny problem where you already know the answer, so you stop.
- **Recursive case:** the part where the method calls itself on a smaller problem.
- **Divide and conquer:** split a big job into small jobs, do them, then put the answers together.

## Nesting Dolls

Think of a set of nesting dolls. To find the tiniest doll, you open a doll, and there's a smaller doll inside. You open that one, and there's an even smaller one. You keep going until you reach a doll that doesn't open. That's the **base case**.

A recursive method works the same way. It keeps calling itself on a smaller problem until the problem is so small the answer is easy.

## A Countdown

```java
public static void countdown(int n) {
    if (n == 0) {
        System.out.println("Liftoff!");  // base case: stop here
    } else {
        System.out.println(n);
        countdown(n - 1);                // recursive case: a smaller countdown
    }
}
```

`countdown(3)` prints `3`, `2`, `1`, then `Liftoff!`.

## Factorial

$5!$ means $5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$. Notice that $5!$ is just $5 \cdot 4!$. And $4!$ is $4 \cdot 3!$. Each one asks a smaller one for help, until $0! = 1$, which we just know.

Then the answers come back up the chain: $1 \to 1 \to 2 \to 6 \to 24 \to 120$.

## Forgetting the Base Case

Without a base case, it's like two mirrors facing each other: the reflections go on forever. The computer keeps track of every call that's waiting for an answer. If the calls never stop, it runs out of room and crashes with a `StackOverflowError`.

## Fibonacci

In the Fibonacci numbers, each number is the two before it added together: 0, 1, 1, 2, 3, 5, 8, 13, …

To find one, the method asks for the **two** numbers before it, and each of those asks for two more. The calls branch out like a tree, and lots of them do the same work over and over.

## Divide and Conquer

Say your class has to put 100 test papers in order. Instead of one person doing it all:
1. **Divide:** split the pile in half, and in half again, until everyone has a tiny pile.
2. **Conquer:** everyone sorts their tiny pile.
3. **Combine:** put the sorted piles back together, in order.

**Merge sort** does exactly this. **Quick sort** is similar, but it splits the pile around one paper, the **pivot**: smaller papers go on one side, bigger papers on the other. Once each side is sorted, you're already done!

</tab>
<tab title="Just the Highlights">

## Key Ideas

- A recursive method calls itself on a **smaller** version of the problem.
- Every recursive method needs a **base case** (stop) and a **recursive case** (call itself, closer to the base case).
- Each call waits on the **call stack** until the call it made returns.
- No base case, or one it never reaches, means a `StackOverflowError`.
- Anything recursive can be written with a loop, and the other way around.

## The Pattern

```java
public static int solve(int n) {
    if (n == 0) {              // base case
        return 1;
    }
    return n * solve(n - 1);   // recursive case: smaller problem
}
```

## Examples

| Problem | Base case | Recursive case |
| --- | --- | --- |
| $b^n$ | $b^0 = 1$ | $b^n = b \cdot b^{n-1}$ |
| $n!$ | $0! = 1$ | $n! = n \cdot (n-1)!$ |
| Fibonacci | $f(0) = 0$, $f(1) = 1$ | $f(n) = f(n-1) + f(n-2)$ |

- Fibonacci makes **two** calls each time, so it branches and repeats a lot of work.

## Divide and Conquer

**Divide** the problem, **conquer** each piece recursively, **combine** the answers.

| | Divide | Conquer | Combine |
| --- | --- | --- | --- |
| **Merge sort** | Split in half | Merge sort both halves | Merge the sorted halves |
| **Quick sort** | Split around a pivot | Quick sort both sides | Nothing: the pivot is already in place |

## Watch Out For

- **Missing base case:** the method never stops.
- **Not getting smaller:** calling `factorial(n)` inside `factorial(n)` never reaches the base case.
- **Forgetting `return`:** in a method that returns a value, return the recursive call's result.
- **Negative input:** `factorial(-1)` skips right past `n == 0`.

</tab>
</tabs>
