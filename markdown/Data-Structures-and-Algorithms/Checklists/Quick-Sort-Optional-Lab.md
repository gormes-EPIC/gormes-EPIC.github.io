# Quick Sort Optional Lab: Checklist

> **The goal:** write a quick sort that works inside the original array, find its worst case, then fix it with a random pivot.

## Step 1: Get Set Up

- [ ] Review quick sort in the [Big O Notation and Sorting Algorithms Notes](#Data-Structures-and-Algorithms/Big-O-Notation-and-Sorting-Algorithms-Notes) and the [Recursion Refresher Notes](#Data-Structures-and-Algorithms/Recursion-Refresher-Notes).
- [ ] Create a new Java project in IntelliJ and share it on GitHub.
- [ ] Create a class called `QuickSort` for your methods.

## Step 2: Partition

`public static int partition(int[] arr, int low, int high)` partitions `arr` from index `low` to `high`, using `arr[high]` as the pivot, and returns the index where the pivot ends up.

- [ ] Trace the example below by hand until you can explain each row.

Here's `partition` on `{5, 2, 9, 1, 7}`, from index `0` to `4`. The pivot is `7`:

| Look at | What to do | Array after | Small side |
| --- | --- | --- | --- |
| `5` | `5 <= 7`, so it joins the small side. | `5 2 9 1 7` | `5` |
| `2` | `2 <= 7`, so it joins the small side. | `5 2 9 1 7` | `5 2` |
| `9` | `9 > 7`, so skip it. | `5 2 9 1 7` | `5 2` |
| `1` | `1 <= 7`, so swap it with the `9` to join the small side. | `5 2 1 9 7` | `5 2 1` |
| *end* | Swap the pivot into the spot after the small side. | `5 2 1 7 9` | |

- [ ] Write `partition`.
- [ ] Test it. Print arrays with `Arrays.toString(arr)`.

| Code | Expected result |
| --- | --- |
| `partition` on `{5, 2, 9, 1, 7}`, from `0` to `4` | returns `3`, and the array is `{5, 2, 1, 7, 9}` |
| `partition` on `{9, -3, 5, 2, 6, 8, -6, 1, 3}`, from `0` to `8` | returns `4`, and the array is `{-3, 2, -6, 1, 3, 8, 5, 9, 6}` |

## Step 3: Quick Sort

`public static void quickSort(int[] arr)` sorts `arr` in place, using a recursive helper that sorts the part from `low` to `high`.

- [ ] Write the helper's base case.
- [ ] Write the helper's recursive case.
- [ ] Write `quickSort` so it calls the helper on the whole array.
- [ ] Test it with the table below.

| Code | Expected result |
| --- | --- |
| `quickSort` on `{9, -3, 5, 2, 6, 8, -6, 1, 3}` | `{-6, -3, 1, 2, 3, 5, 6, 8, 9}` |
| `quickSort` on `{}` | `{}` (no crash) |
| `quickSort` on `{4}` | `{4}` |
| `quickSort` on `{3, 3, 3}` | `{3, 3, 3}` |
| `quickSort` on `{5, 4, 3, 2, 1}` | `{1, 2, 3, 4, 5}` |

<details>
<summary>Stuck on the recursion?</summary>

Draw a recursion tree or a stack diagram for `{5, 2, 9, 1, 7}`. After the first partition, which parts are left to sort, and where is the pivot?

</details>

- [ ] Commit and push to GitHub.

## Step 4: Find the Worst Case

- [ ] Create a `SortingTester` class.
- [ ] Time `quickSort` on an array of **random** numbers for n = 1,000, 10,000, and 100,000. Use `System.currentTimeMillis()` like in the [Quad Sorts Lab](#Data-Structures-and-Algorithms/Quad-Sorts-Lab).
- [ ] Time it on an array that's **already sorted** (`{0, 1, 2, 3, …}`) for the same sizes.
- [ ] Record your results:

| n | Random | Already sorted |
| --- | --- | --- |
| 1,000 | | |
| 10,000 | | |
| 100,000 | | |

> The sorted array of 100,000 might crash with a `StackOverflowError`. If it does, write that in your table. Figuring out why is part of the lab.

## Step 5: A Better Pivot

- [ ] Change your code so each partition uses a **random** pivot instead of always the last item.
- [ ] Run your Step 3 tests again to make sure it still sorts.
- [ ] Time both kinds of arrays again and add two columns to your table:

| n | Random | Already sorted | Random (random pivot) | Already sorted (random pivot) |
| --- | --- | --- | --- | --- |
| 1,000 | | | | |
| 10,000 | | | | |
| 100,000 | | | | |

- [ ] Commit and push to GitHub.

## Step 6: ✋ Check In

- [ ] Attach your GitHub repository and your timing table to Google Classroom.
- [ ] Show your instructor your working program.
- [ ] Answer the reflection questions, written or in person:
    - [ ] What is the best, average, and worst-case runtime of quick sort? What kind of input causes the worst case when the pivot is the last item?
    - [ ] Why did the sorted array of 100,000 cause a `StackOverflowError`, while the random array of the same size didn't?
    - [ ] Why does a random pivot make the worst case so unlikely?
    - [ ] Merge sort is $O(n \log n)$ even in the worst case, but quick sort is often used instead. What advantage does in-place quick sort have over merge sort?

## Extensions (Optional)

- [ ] Try a **median-of-three** pivot: the middle value of the first, middle, and last items. Add it to your timing table.
- [ ] Arrays with lots of repeats, like 100,000 numbers from 0 to 9, are slow too. Look up **three-way partitioning** and add it.
- [ ] Add your quick sort to your `QuadSorts` graph from the Quad Sorts Lab.
