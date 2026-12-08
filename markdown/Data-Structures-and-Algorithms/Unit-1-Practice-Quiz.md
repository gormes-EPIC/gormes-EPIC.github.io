# Unit 1 Practice Quiz

<quiz-mode></quiz-mode>

## Question 1

In a recursive method, what does the **base case** do?

- A. It calls the method again with a smaller input.
- B. It's the first line of every method.
- C. It handles a problem so small you already know the answer, so the recursion stops.
- D. It makes the method run in $O(1)$ time.

<details>
<summary>Click here to view the answer</summary>

C. It handles a problem so small you already know the answer, so the recursion stops.

A is the recursive case. Without a base case, the calls never stop.

</details>

## Question 2

What does this print?

```java
static int mystery(int n) {
    if (n <= 1) return 1;
    return n + mystery(n - 2);
}

// in main:
System.out.println(mystery(7));
```

<details>
<summary>Click here to view the answer</summary>

```
16
```

`mystery(7)` = 7 + 5 + 3 + `mystery(1)` = 7 + 5 + 3 + 1 = 16.

</details>

## Question 3

What is the Big O of this code?

```java
for (int i = n; i > 1; i /= 2) {
    System.out.println(i);
}
```

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the Big O, like O(1) or O(2^n).">log n</quiz-answer>
<quiz-answer>log(n)</quiz-answer>
<quiz-answer>log2 n</quiz-answer>

**$O(\log n)$.** `i` is cut in half each time, so the loop runs about $\log_2 n$ times.

</details>

## Question 4

Sort each algorithm by its **worst-case** run-time.

<drag-sort buckets="O(n²), O(n log n)">
<drag-item bucket="O(n²)">Bubble sort</drag-item>
<drag-item bucket="O(n²)">Selection sort</drag-item>
<drag-item bucket="O(n²)">Insertion sort</drag-item>
<drag-item bucket="O(n²)">Quick sort</drag-item>
<drag-item bucket="O(n log n)">Merge sort</drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

- **$O(n^2)$:** bubble, selection, insertion, and quick sort.
- **$O(n \log n)$:** merge sort.

Quick sort is *usually* $O(n \log n)$, but a bad pivot every time (like the smallest item) makes it $O(n^2)$.

</details>

## Question 5

What do you call a sort that works inside the original array, instead of copying items into new arrays?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the term (two words).">in place</quiz-answer>
<quiz-answer>in-place</quiz-answer>

**In place.** Bubble, selection, insertion, and quick sort are in place. Merge sort isn't.

</details>

## Question 6

Write a **recursive** method `sumDigits` that returns the sum of the digits of a positive `int`.

For example, `sumDigits(4096)` returns `19` (4 + 0 + 9 + 6). Don't use a loop.

<details>
<summary>Click here to view the answer</summary>

```java
public static int sumDigits(int n) {
    if (n < 10) {
        return n;
    }
    return n % 10 + sumDigits(n / 10);
}
```

Check yours: Is there a base case? Does each call get a smaller number? (`n % 10` is the last digit. `n / 10` drops it.)

</details>

## Question 7

Insertion sort (smallest to largest) runs on this array:

`[6, 2, 9, 4, 1]`

What does it look like after the first **three** passes?

- A. `[2, 6, 9, 4, 1]`
- B. `[2, 4, 6, 9, 1]`
- C. `[1, 2, 4, 6, 9]`
- D. `[1, 2, 9, 4, 6]`

<details>
<summary>Click here to view the answer</summary>

B. `[2, 4, 6, 9, 1]`

| Pass | Insert | Array |
| --- | --- | --- |
| 1 | 2 | `[2, 6, 9, 4, 1]` |
| 2 | 9 | `[2, 6, 9, 4, 1]` |
| 3 | 4 | `[2, 4, 6, 9, 1]` |

The front of the array is always sorted. The `1` hasn't been reached yet.

</details>

## Question 8

Solve for $x$: $\log_2(1024) = x$

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type a number.">10</quiz-answer>

**10**, because $2^{10} = 1024$. You can cut 1024 in half 10 times before you reach 1.

</details>

## Question 9

What is the Big O of this method?

```java
public static void printTwice(int[] arr) {
    for (int i = 0; i < arr.length; i++) {
        System.out.println(arr[i]);
    }
    for (int i = 0; i < arr.length; i++) {
        System.out.println(arr[i] * 2);
    }
}
```

- A. $O(1)$
- B. $O(n)$
- C. $O(n^2)$
- D. $O(n \log n)$

<details>
<summary>Click here to view the answer</summary>

B. $O(n)$

The loops come one *after* the other, not one inside the other. That's $n + n = 2n$, and Big O drops the 2.

</details>

## Question 10

In quick sort, what is the item called that the array gets split around?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">pivot</quiz-answer>

The **pivot.** Smaller items go to its left, and bigger items go to its right.

</details>

## Question 11

Binary search finds `target` in a **sorted** array by checking the middle and throwing away half each time. Put the lines in order. Set `low` before `high`, and check for `==` before `<`.

<drag-order>

```java
public static int binarySearch(int[] arr, int target) {
    int low = 0;
    int high = arr.length - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}
```

</drag-order>

<details>
<summary>Click here to view the answer</summary>

```java
public static int binarySearch(int[] arr, int target) {
    int low = 0;
    int high = arr.length - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}
```

If the middle is too small, search the right half. If it's too big, search the left half. It's $O(\log n)$.

</details>

## Question 12

What does this print?

```java
static int calls = 0;

static int fib(int n) {
    calls++;
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

// in main:
System.out.println(fib(5));
System.out.println(calls);
```

<details>
<summary>Click here to view the answer</summary>

```
5
15
```

`fib(5)` is 5, but it takes 15 calls, because the same values get worked out again and again. Draw the recursion tree (or a stack diagram) to see it. That's why this version is about $O(2^n)$.

</details>

## Question 13

What happens when you call `countdown(3)`?

```java
static void countdown(int n) {
    System.out.println(n);
    countdown(n - 1);
}
```

- A. It prints `3 2 1` and stops.
- B. It prints `3 2 1 0` and stops.
- C. It won't compile.
- D. It prints forever into the negatives, then crashes with a `StackOverflowError`.

<details>
<summary>Click here to view the answer</summary>

D. It prints forever into the negatives, then crashes with a `StackOverflowError`.

There's no base case. Each call waits on the stack, and the stack runs out of room.

</details>

## Question 14

Write a method `isSorted` that returns `true` if an `int` array is in order from smallest to largest, and `false` if it isn't. It should be $O(n)$.

For example, `isSorted(new int[]{1, 2, 2, 5})` is `true` and `isSorted(new int[]{3, 1})` is `false`.

<details>
<summary>Click here to view the answer</summary>

```java
public static boolean isSorted(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        if (arr[i - 1] > arr[i]) {
            return false;
        }
    }
    return true;
}
```

Check yours: Do you compare each item to its neighbor? Does your loop stay inside the array (no `arr[i + 1]` on the last item)? Does an empty array return `true`?

</details>

## Question 15

Merge sort splits this array in half, then in half again, until every piece has one item:

`[8, 3, 5, 1, 9, 2, 7, 4]`

How many levels of splitting does it take?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type a number.">3</quiz-answer>

**3.** 8 → 4 → 2 → 1, and $\log_2 8 = 3$. Each level does $O(n)$ merging work, so merge sort is $O(n \log n)$.

</details>

## Question 16

What does it mean for a sort to be **stable**?

- A. It never crashes.
- B. Items with the same value stay in the order they started in.
- C. It always takes the same amount of time.
- D. It doesn't use any extra memory.

<details>
<summary>Click here to view the answer</summary>

B. Items with the same value stay in the order they started in.

Radix sort needs each pass to be stable. D describes sorting **in place**.

</details>

## Question 17

Radix sort does its first pass on the **ones digit**:

`[170, 45, 75, 90, 802, 24, 2, 66]`

What does the array look like after that pass?

- A. `[2, 24, 45, 66, 75, 90, 170, 802]`
- B. `[170, 90, 802, 2, 24, 45, 75, 66]`
- C. `[802, 2, 24, 45, 66, 170, 75, 90]`
- D. `[90, 170, 2, 802, 24, 45, 75, 66]`

<details>
<summary>Click here to view the answer</summary>

B. `[170, 90, 802, 2, 24, 45, 75, 66]`

They go into buckets by ones digit: 0 (170, 90), 2 (802, 2), 4 (24), 5 (45, 75), 6 (66). Numbers in the same bucket keep their starting order. That's the stable part.

</details>

## Question 18

What is the Big O of this code?

```java
for (int i = 0; i < n; i++) {
    for (int j = 0; j < 5; j++) {
        System.out.println(i * j);
    }
}
```

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the Big O, like O(1) or O(2^n).">n</quiz-answer>

**$O(n)$.** The inner loop always runs 5 times, no matter what $n$ is. That's $5n$, and Big O drops the 5.

</details>

## Question 19

Sort each task by its Big O. ($n$ is the length of the array.)

<drag-sort buckets="O(1), O(log n), O(n), O(n²)">
<drag-item bucket="O(1)">Get <code>arr[0]</code></drag-item>
<drag-item bucket="O(1)">Get <code>arr.length</code></drag-item>
<drag-item bucket="O(log n)">Binary search a sorted array</drag-item>
<drag-item bucket="O(log n)">A loop where <code>i *= 2</code> until it reaches <code>n</code></drag-item>
<drag-item bucket="O(n)">Find the biggest number</drag-item>
<drag-item bucket="O(n)">Print every item</drag-item>
<drag-item bucket="O(n²)">Compare every item to every other item</drag-item>
<drag-item bucket="O(n²)">Bubble sort a backwards array</drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

| Big O | Tasks |
| --- | --- |
| $O(1)$ | `arr[0]`, `arr.length` |
| $O(\log n)$ | binary search, the `i *= 2` loop |
| $O(n)$ | biggest number, print every item |
| $O(n^2)$ | compare every pair, bubble sort backwards |

</details>

## Question 20

Write a **recursive** method `reverse` that returns a `String` backwards. Don't use a loop.

For example, `reverse("stack")` returns `"kcats"`.

<details>
<summary>Click here to view the answer</summary>

```java
public static String reverse(String s) {
    if (s.length() <= 1) {
        return s;
    }
    return reverse(s.substring(1)) + s.charAt(0);
}
```

Check yours: Does an empty `String` work? Does each call get a shorter `String`? (Putting the first letter at the *end* is what flips it.)

</details>

## Question 21

Quick sort picks `5` as the pivot for `[8, 3, 5, 9, 1]` and partitions the array. After the partition, what **must** be true?

- A. The whole array is sorted.
- B. `5` is at index 0.
- C. `5` is in its final spot, with only smaller items to its left and bigger items to its right.
- D. The array is split into two halves of the same size.

<details>
<summary>Click here to view the answer</summary>

C. `5` is in its final spot, with only smaller items to its left and bigger items to its right.

The two sides aren't sorted yet. Quick sort sorts each side next, using recursion.

</details>

## Question 22

What does this print?

```java
int count = 0;
for (int i = 1; i < 100; i *= 3) {
    count++;
}
System.out.println(count);
```

<details>
<summary>Click here to view the answer</summary>

```
5
```

`i` goes 1, 3, 9, 27, 81, then 243 is too big. Multiplying each time makes it a $\log$ loop: about $\log_3 n$.

</details>
