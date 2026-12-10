# Build Your Own ArrayList Optional Lab

## Objective

1. Build `MyArrayList<E>`, your own version of Java's `ArrayList`, using an array that grows when it's full.
2. Time your `MyArrayList` against your `DoublyLinkedList` to see which list is faster at what.

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| `ArrayList` | A class that implements the `List` interface by creating and resizing arrays |
| capacity | How many items the array can hold before it has to grow |
| size | How many items are actually in the list |
| shift | Move items over one spot to make room, or to fill a gap |
| amortized | The average cost per operation over many operations. Growing is slow, but it happens so rarely that adding to the end is still $O(1)$ on average. |

## Your Task

You've used `ArrayList` and built a linked list. Now you'll build an `ArrayList` yourself, so you know exactly why it's fast at some things and slow at others.

Do this lab **after** the [Doubly Linked List Lab](#Data-Structures-and-Algorithms/Doubly-Linked-List-Lab). You'll use the same `List` interface, the same tests, and your `DoublyLinkedList` to compare against.

Following the steps below, you will create the following:

1. A [`MyArrayList<E>` class](#setup) with its constructors
2. The [`List` methods](#methods)
3. A [`grow` method](#grow) that makes the array bigger
4. A [`MyArrayListTest` class](#junit) of JUnit tests
5. A [timing comparison](#timing) between your two lists
6. [Javadoc comments](#javadoc) for `MyArrayList`

Test each method as soon as you write it.

### <a id="setup"></a>Step 1: Set Up the Class

Copy your `List.java` interface from the Doubly Linked List Lab into a new project. Then create `public class MyArrayList<E> implements List<E>`.

| Instance Variable | Description |
| --- | --- |
| `E[] data` | The array that holds the items. Its length is the **capacity**. |
| `int size` | How many items are in the list. Only `data[0]` to `data[size - 1]` count. |

| Constructor | What it does |
| --- | --- |
| `MyArrayList()` | Makes an empty list with a capacity of `10`. |
| `MyArrayList(int capacity)` | Makes an empty list with the given capacity. Throws an `IllegalArgumentException` if `capacity` is less than `1`. |

<details>
<summary>Stuck on making an array of E?</summary>

Java won't let you write `new E[10]`. Make an array of `Object` and cast it:

```java
data = (E[]) new Object[capacity];
```

IntelliJ will warn you that it's an "unchecked cast." That's expected here. You can put `@SuppressWarnings("unchecked")` above the constructor to hide the warning.

</details>

### <a id="methods"></a>Step 2: The `List` Methods

Implement every method in the interface. Most of them need to check the index first. Throw an `IndexOutOfBoundsException` if it's invalid.

| Method | What it does | Runtime |
| --- | --- | --- |
| `void add(E element)` | Puts `element` at index `size`. | $O(1)$ on average |
| `void add(int i, E element)` | Shifts everything from `i` onward one spot right, then puts `element` at `i`. `i` can be `0` to `size`. | $O(n)$ |
| `E remove()` | Removes and returns the last item. Throws `IndexOutOfBoundsException` if the list is empty. | $O(1)$ |
| `E remove(int i)` | Removes and returns the item at `i`, then shifts everything after it one spot left. | $O(n)$ |
| `E get(int i)` | Returns the item at `i`. | $O(1)$ |
| `void set(int i, E element)` | Replaces the item at `i`. | $O(1)$ |
| `int size()` | Returns the number of items. | $O(1)$ |
| `boolean isEmpty()` | Returns `true` if there are no items. | $O(1)$ |
| `String toString()` | Returns the items like `[5, 10, 40]`, or `[]` if empty. | $O(n)$ |

Also add `public int capacity()`, which returns `data.length`. It isn't part of `List`, but you'll use it to test Step 3.

> After you remove an item, set the empty spot to `null`. Otherwise the array still holds on to the old object.

### <a id="grow"></a>Step 3: Grow the Array

When `add` is called and the array is full (`size == data.length`), make a new array **twice as big**, copy every item over, and use the new array from then on.

Write this as a `private void grow()` method, and call it at the start of both `add` methods when the array is full.

> Why double, instead of adding 10 more spots? If you add a fixed amount, you copy the whole array again every 10 adds, which makes adding $O(n)$. Doubling makes copies rare, so each add is $O(1)$ on average. That's what **amortized** means.

**Check it with math.** Your list starts with a capacity of `10` and doubles, so its capacities are $10, 20, 40, 80, \dots$ Answer these with your code:

1. Write the capacity after $k$ doublings as an explicit formula, $c(k) = \ ?$ What kind of sequence is this?
2. How many doublings does it take to hold 1,000 items?
3. Add up every item copied on the way: $10 + 20 + 40 + \dots$ (one term per doubling). Use the geometric series formula $S = \frac{a(r^k - 1)}{r - 1}$, then check it with a counter in `grow()`.
4. Divide the total copies by 1,000. About how many copies does each add cost on average?
5. If `grow()` added 10 spots instead, the copies to reach 1,000 items would be $10 + 20 + 30 + \dots + 990$. Find that sum. Is the series arithmetic or geometric? How many times more copying is it than doubling?

### <a id="test"></a>Test Your List

The program from the Doubly Linked List Lab should work with `DoublyLinkedList` replaced by `MyArrayList`:

```java
MyArrayList<Integer> list = new MyArrayList<>();
list.add(10);
list.add(20);
list.add(30);
System.out.println(list.toString()); // [10, 20, 30]

list.add(2, 40);
list.add(0, 5);
list.set(2, 50);
System.out.println(list.toString()); // [5, 10, 50, 40, 30]

list.remove(4);
list.remove(2);
System.out.println(list.size()); // 3
System.out.println(list.toString()); // [5, 10, 40]
```

| Code | Expected result |
| --- | --- |
| `new MyArrayList<String>(2)`, then `capacity()` | `2` |
| `toString()` and `isEmpty()` on that empty list | `[]` and `true` |
| add `"a"`, `"b"`, then `capacity()` | `2` (full, but it hasn't grown yet) |
| add `"c"`, then `capacity()` and `toString()` | `4` and `[a, b, c]` |
| add 6 more, then `size()` and `capacity()` | `9` and `16` |
| `get(size())` | throws `IndexOutOfBoundsException` |
| `remove()` on an empty list | throws `IndexOutOfBoundsException` |
| `new MyArrayList<>(0)` | throws `IllegalArgumentException` |
| `new MyArrayList<Integer>(2)`, add `0` to `999`, then `get(999)` | `999` |

### <a id="junit"></a>Step 4: JUnit Tests

Create a `MyArrayListTest` class. Start by copying your `DoublyLinkedListTest`, and change `DoublyLinkedList` to `MyArrayList`. Because both classes implement the same `List` interface, most of your tests should work without any other changes.

Then add tests for what's new: the constructor that takes a capacity, and growing. Aim for at least **85%** code coverage, like in the Doubly Linked List Lab.

### <a id="timing"></a>Step 5: Race the Lists

In a `ListTimer` class, time each of these on your `MyArrayList` and your `DoublyLinkedList`, for n = 1,000, 10,000, and 100,000:

| Test | What to do |
| --- | --- |
| Add to the end | Start with an empty list, and call `add(i)` n times. |
| Add to the front | Start with an empty list, and call `add(0, i)` n times. |
| Get every item | On a list of n items, call `get(i)` for every `i` from `0` to `n - 1`. |

Use `System.currentTimeMillis()`, and record your results:

| n | Add to end: Array | Add to end: Linked | Add to front: Array | Add to front: Linked | Get every item: Array | Get every item: Linked |
| --- | --- | --- | --- | --- | --- | --- |
| 1,000 | | | | | | |
| 10,000 | | | | | | |
| 100,000 | | | | | | |

*Note: some of these will take a long time at 100,000. If a test takes more than a few minutes, stop it and write "too long."*

### <a id="javadoc"></a>Step 6: Javadoc

Add Javadoc comments to your `MyArrayList` class and each of its methods, then generate the Javadoc HTML reference. See Step 3 of the [Stack and Queue Lab](#Data-Structures-and-Algorithms/Stack-and-Queue-Lab) if you need a refresher.

## Tips, Tricks, and Resources
- [ArrayList, LinkedList, and List Interface Notes](#Data-Structures-and-Algorithms/ArrayList,-LinkedList,-and-List-Interface-Notes)
- [Array vs ArrayList](https://www.youtube.com/watch?v=NbYgm0r7u6o)
- `System.arraycopy()` can copy and shift array items for you, once you've written the loops yourself.

## Extensions
1. Shrink the array to half its size when it's only a quarter full. Why a quarter, and not half?
2. Add `indexOf(E element)` and `contains(E element)`. Use `.equals()`, not `==`.
3. Make `MyArrayList` work in a for-each loop by implementing `Iterable<E>`.
4. Add a fourth race: remove from the front until the list is empty.

## Reflection Questions
1. Which list won each race in your timing table? Explain each result using what happens inside the list.
2. Growing the array copies every item, which is $O(n)$. So how can adding to the end be $O(1)$?
3. Why did your JUnit tests from the Doubly Linked List Lab work on `MyArrayList` with almost no changes?
4. You're writing a program that reads 1 million numbers and then looks up random ones over and over. Which list would you use, and why?
5. In Step 3, you found the total copies for doubling with the geometric series formula. Did the counter in your `grow()` match it? Why or why not? If your list started with a capacity of 1 instead of 10, how would the average copies per add change?

## How to Submit

Attach your GitHub repository, with your test class, your Javadoc, your timing table, and your answers to the math questions in Step 3, to Google Classroom. Then, show your instructor your GitHub repository and demonstrate your working program and your tests' code coverage in class. You will also need to answer the reflection questions, either written or in person.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
