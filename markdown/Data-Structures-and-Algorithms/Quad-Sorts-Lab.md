# Quad Sorts Lab

<img src="/assets/dsa/sorting-bubble-sort.gif" alt="Bubble sort animation on the array 6, 3, 8, 2, 7, 1: neighbors are compared and swapped until the array is sorted">

## Objective

1. In this lab, you will learn to implement multiple sorting algorithms
2. Then, you will graph each algorithm to compare its runtime over different inputs of n.

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| Big O Notation | Describes the efficiency, scalability, and performance of an algorithm as the input size n grows |
| Bubble Sort | Sorts an array by continuously swapping adjacent elements |
| Selection Sort | Sorts an array by selecting the smallest element and swapping it to the front |
| Insertion Sort | Sorts an array by separating the array into a sorted and non-sorted section and moving elements one by one into the sorted section |
| Recursive Methods | Methods that call themselves |
| Merge Sort | Sorts an array by recursively separating the array into smaller arrays and merge sorting them |


## Your Task

You will program four sorting algorithms, then time them to see how their speed changes as the array gets bigger.

Following the steps below, you will create the following:

1. A [`bubbleSort` method](#bubble)
2. A [`selectionSort` method](#selection)
3. An [`insertionSort` method](#insertion)
4. A [`mergeSort` method](#merge)
5. A [`SortingTester` class](#tester) that times each sort
6. A [graph](#graph) that compares the four sorts
7. A [trendline](#fit) that fits your data, and what it tells you

Put all four sorting methods in a class called `QuadSorts`. Each one is `public static`, takes an `int[]`, and returns the sorted `int[]`.

Test each sort as soon as you write it. Every method should turn `{5, 2, 9, 1, 7}` into `{1, 2, 5, 7, 9}`. *Tip: print arrays with `Arrays.toString(arr)`.*

### <a id="bubble"></a>Step 1: Bubble Sort

`public static int[] bubbleSort(int[] arr)`

Go through the array and swap any two neighbors that are out of order. Keep making passes until a pass makes no swaps.

### <a id="selection"></a>Step 2: Selection Sort

`public static int[] selectionSort(int[] arr)`

Find the smallest element and swap it to the front. Then find the smallest of the rest and swap it into the second spot, and so on.

### <a id="insertion"></a>Step 3: Insertion Sort

`public static int[] insertionSort(int[] arr)`

Treat the start of the array as a sorted section. Take the next element and slide it left into the right spot in the sorted section. Repeat until every element is in the sorted section.

### <a id="merge"></a>Step 4: Merge Sort

`public static int[] mergeSort(int[] arr)`

Merge sort is **recursive**:
- **Base case:** an array with 0 or 1 elements is already sorted.
- **Recursive case:** split the array in half, merge sort each half, then merge the two sorted halves into one sorted array.

> You'll probably want a helper method that merges two sorted arrays into one sorted array.

### <a id="tester"></a>Step 5: The `SortingTester` Class

In a new class `SortingTester`, time each sort on random arrays of size n = 100, 1,000, 10,000, 100,000, and 1,000,000.

- Use `System.currentTimeMillis()` right before and right after a sort. The difference is how many milliseconds it took.
- Give each sort its **own copy** of the same random array. If you sort the same array twice, the second sort gets an array that's already sorted.
- Record your results in a table like this:

| n | Bubble | Selection | Insertion | Merge |
| --- | --- | --- | --- | --- |
| 100 | | | | |
| 1,000 | | | | |
| 10,000 | | | | |
| 100,000 | | | | |
| 1,000,000 | | | | |

*Note: Bubble sort (and maybe others) will take too long at the biggest sizes. If a sort takes more than a few minutes, stop it and write "too long."*

### <a id="graph"></a>Step 6: Graph Your Results

Use Google Sheets or a similar program to make a line graph of your table:
- **x-axis:** n
- **y-axis:** time in milliseconds
- **One line per sort**, with a title, axis labels, and a legend

*Tip: n grows by 10 times each row, so try a logarithmic scale on the x-axis to spread the points out.*

### <a id="fit"></a>Step 7: Fit Your Data

Big O says bubble, selection, and insertion sort are $O(n^2)$. Check it with your own data.

1. Make a **scatter plot** of n vs time for selection sort (use the regular x-axis, not the logarithmic one). Use every row that finished. If you can, time a few more sizes between 10,000 and 100,000 so you have more points.
2. Add a **linear** trendline, then a **polynomial trendline of degree 2** (quadratic). In Google Sheets: Customize → Series → Trendline, then pick the type, and turn on "Use equation" and "Show R²." Write down both equations and both $R^2$ values. Which model fits better?
3. Your quadratic equation looks like $t = an^2 + bn + c$. What does $a$ mean? (Hint: what are its units?)
4. Use your equation to **predict** how long selection sort would take for n = 1,000,000. If it was "too long" in your table, does that make sense? How about n = 10,000,000, in hours?
5. Do the same fit for bubble and insertion sort. Compare the three $a$ values. Which sort is fastest, even though all three are $O(n^2)$?
6. Try a quadratic trendline on merge sort. Does the $n^2$ term matter? What does that tell you?


## Tips, Tricks, and Resources
- [VisuAlgo](https://visualgo.net/en/sorting)
- [Other Algorithm Visualizer](https://www.cs.usfca.edu/~galles/visualization/ComparisonSort.html)
- [Another Visualizer](https://algorithm-visualizer.seancoughlin.me/sorting/bubbleSort)
- [W3 Schools](https://www.w3schools.com/dsa/dsa_algo_bubblesort.php)

## Extensions
1. Add Quick Sort to your `QuadSorts` class and to your graph.

## Reflection Questions
1. What is the runtime of each of the 4 sorting algorithms you programmed in this lab?
2. Why is considering the runtime of your programs important?
3. Why do we use Big O notation instead of just measuring how many seconds an algorithm takes to run on a computer?
4. Bubble, Insertion, and Selection sort all have the same worst-case runtimes. However, Insertion sort is actually incredibly fast if the array is already mostly sorted. Why does Insertion sort adapt so well to nearly-sorted data, while Selection sort does not?
5. In Step 7, your trendline predicted how long a sort would take for a much bigger n. How much would you trust that prediction? What could make the real time different?


## How to Submit

Attach your GitHub repository, your graph, and your trendlines and answers from Step 7 to Google Classroom. Then, show your instructor your GitHub repository and demonstrate your working program in class. You will also need to answer the reflection questions, either written or in person.

## Rubric
- **30 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
