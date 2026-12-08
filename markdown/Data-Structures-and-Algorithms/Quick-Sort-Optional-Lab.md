# Quick Sort Optional Lab

<img src="/assets/dsa/sorting-quick-sort.gif" alt="Quick sort animation on the array 9, -3, 5, 2, 6, 8, -6, 1, 3: each group is split around its last item, the pivot, until everything is sorted">

## Objective

1. Implement quick sort **in place**, without making new arrays.
2. Find quick sort's worst case, then fix it with a better pivot.

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| Quick Sort | Sorts an array by splitting it around a pivot, then recursively quick sorting each side |
| pivot | The item the array is split around |
| partition | Rearrange part of an array so everything less than or equal to the pivot is on its left, and everything bigger is on its right |
| in place | Sorting inside the original array instead of copying items into new arrays |
| worst case | The input that makes an algorithm take the longest |

## Your Task

In the [Big O notes](#Data-Structures-and-Algorithms/Big-O-Notation-and-Sorting-Algorithms-Notes), quick sort builds new left and right arrays at every step. That works, but it uses a lot of extra memory. In this lab, you'll write a version that does all its work inside the original array.

Following the steps below, you will create the following:

1. A [`partition` method](#partition)
2. A [`quickSort` method](#quicksort)
3. A [timing test](#timing) that finds quick sort's worst case
4. A [random pivot](#random) that fixes the worst case

Put your methods in a class called `QuickSort`. Test each method as soon as you write it. *Tip: print arrays with `Arrays.toString(arr)`.*

### <a id="partition"></a>Step 1: Partition

`public static int partition(int[] arr, int low, int high)`

Partitions the part of `arr` from index `low` to index `high`, using `arr[high]` (the last item) as the pivot. Returns the index where the pivot ends up.

One way to do it: keep a boundary for the "small side," which starts out empty. Walk through the items from `low` up to `high - 1`. Whenever an item is less than or equal to the pivot, grow the small side by one spot and swap the item into it. At the end, swap the pivot into the spot just after the small side.

Here's `partition` on `{5, 2, 9, 1, 7}`, from index `0` to `4`. The pivot is `7`:

| Look at | What to do | Array after | Small side |
| --- | --- | --- | --- |
| `5` | `5 <= 7`, so it joins the small side. | `5 2 9 1 7` | `5` |
| `2` | `2 <= 7`, so it joins the small side. | `5 2 9 1 7` | `5 2` |
| `9` | `9 > 7`, so skip it. | `5 2 9 1 7` | `5 2` |
| `1` | `1 <= 7`, so swap it with the `9` to join the small side. | `5 2 1 9 7` | `5 2 1` |
| *end* | Swap the pivot into the spot after the small side. | `5 2 1 7 9` | |

`partition` returns `3`, the pivot's index. The `7` is now in its final spot: everything to its left is smaller, and everything to its right is bigger.

### <a id="quicksort"></a>Step 2: Quick Sort

`public static void quickSort(int[] arr)`

Sorts `arr` in place. Write a recursive helper method that quick sorts the part of the array from `low` to `high`:
- **Base case:** a part with 0 or 1 items is already sorted.
- **Recursive case:** partition the part, then quick sort the items to the left of the pivot and the items to the right of it.

`quickSort(arr)` just calls the helper on the whole array.

> You never put the pieces back together. The pivot is already in its final spot, so once both sides are sorted, the whole array is sorted.

### <a id="timing"></a>Step 3: Find the Worst Case

In a `SortingTester` class, time `quickSort` on two kinds of arrays for n = 1,000, 10,000, and 100,000:
- an array of **random** numbers
- an array that's **already sorted**: `{0, 1, 2, 3, …}`

Use `System.currentTimeMillis()` like you did in the [Quad Sorts Lab](#Data-Structures-and-Algorithms/Quad-Sorts-Lab), and record your results:

| n | Random | Already sorted |
| --- | --- | --- |
| 1,000 | | |
| 10,000 | | |
| 100,000 | | |

*Note: the sorted array of 100,000 might crash with a `StackOverflowError`. If it does, write that in your table. Figuring out why is part of the lab.*

### <a id="random"></a>Step 4: A Better Pivot

The last item is a bad pivot for a sorted array, because it's always the biggest. Fix it: before partitioning, pick a **random** index from `low` to `high`, and swap that item to the end. Then partition like before.

Time both kinds of arrays again, and add two columns to your table:

| n | Random | Already sorted | Random (random pivot) | Already sorted (random pivot) |
| --- | --- | --- | --- | --- |
| 1,000 | | | | |
| 10,000 | | | | |
| 100,000 | | | | |

### <a id="test"></a>Test Your Methods

| Code | Expected result |
| --- | --- |
| `partition` on `{5, 2, 9, 1, 7}`, from `0` to `4` | returns `3`, and the array is `{5, 2, 1, 7, 9}` |
| `partition` on `{9, -3, 5, 2, 6, 8, -6, 1, 3}`, from `0` to `8` | returns `4`, and the array is `{-3, 2, -6, 1, 3, 8, 5, 9, 6}` |
| `quickSort` on `{9, -3, 5, 2, 6, 8, -6, 1, 3}` | `{-6, -3, 1, 2, 3, 5, 6, 8, 9}` |
| `quickSort` on `{}` | `{}` (no crash) |
| `quickSort` on `{4}` | `{4}` |
| `quickSort` on `{3, 3, 3}` | `{3, 3, 3}` |
| `quickSort` on `{5, 4, 3, 2, 1}` | `{1, 2, 3, 4, 5}` |

> The two `partition` tests use the last item as the pivot. Run them before you add the random pivot.

## Tips, Tricks, and Resources
- [VisuAlgo](https://visualgo.net/en/sorting): pick **QUI** for quick sort
- [Recursion Refresher Notes](#Data-Structures-and-Algorithms/Recursion-Refresher-Notes)

## Extensions
1. Try a **median-of-three** pivot: use the middle value of the first, middle, and last items. Add it to your timing table.
2. Arrays with lots of repeats, like 100,000 numbers from 0 to 9, are slow too. Look up **three-way partitioning** and add it.
3. Add your quick sort to your `QuadSorts` graph from the Quad Sorts Lab.

## Reflection Questions
1. What is the best, average, and worst-case runtime of quick sort? What kind of input causes the worst case when the pivot is the last item?
2. Why did the sorted array of 100,000 cause a `StackOverflowError`, while the random array of the same size didn't?
3. Why does a random pivot make the worst case so unlikely?
4. Merge sort is $O(n \log n)$ even in the worst case, but quick sort is often used instead. What advantage does in-place quick sort have over merge sort?

## How to Submit

Attach your GitHub repository and your timing table to Google Classroom. Then, show your instructor your GitHub repository and demonstrate your working program in class. You will also need to answer the reflection questions, either written or in person.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
