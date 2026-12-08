# Unit 3 Practice Quiz

<quiz-mode></quiz-mode>

## Question 1

An `ArrayList` keeps its items in an array. What do you call how many items that array can hold before it has to grow?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">capacity</quiz-answer>

**Capacity.** The **size** is how many items are actually in the list.

</details>

## Question 2

What does this print?

```java
ArrayList<String> list = new ArrayList<>();
list.add("cat");
list.add("dog");
list.add(0, "emu");
list.add("fox");
list.remove("dog");
list.set(1, "gnu");
System.out.println(list);
System.out.println(list.size() + " " + list.contains("cat"));
```

<details>
<summary>Click here to view the answer</summary>

```
[emu, gnu, fox]
3 false
```

After the adds: `[emu, cat, dog, fox]`. Removing `"dog"` gives `[emu, cat, fox]`. Then `set(1, "gnu")` replaces `"cat"`.

</details>

## Question 3

What does `nums` hold after this code?

```java
ArrayList<Integer> nums = new ArrayList<>(List.of(5, 10, 15, 20));
nums.remove(1);
nums.remove(Integer.valueOf(15));
```

- A. `[10, 20]`
- B. `[5, 20]`
- C. `[5, 10, 20]`
- D. `[15, 20]`

<details>
<summary>Click here to view the answer</summary>

B. `[5, 20]`

`remove(1)` removes the item at **index** 1, which is `10`. `remove(Integer.valueOf(15))` removes the **value** `15`.

</details>

## Question 4

The `LinkedList` here is doubly linked, with a head and a tail. Sort each job by which list does it faster.

<drag-sort buckets="ArrayList is faster, LinkedList is faster, About the same">
<drag-item bucket="ArrayList is faster"><code>get(500)</code> on a list of 1,000 items</drag-item>
<drag-item bucket="ArrayList is faster"><code>set(250, x)</code> on a list of 1,000 items</drag-item>
<drag-item bucket="LinkedList is faster">Add to the front</drag-item>
<drag-item bucket="LinkedList is faster">Remove from the front</drag-item>
<drag-item bucket="About the same">Add to the end (when the array has room)</drag-item>
<drag-item bucket="About the same">Print every item with a for-each loop</drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

| ArrayList is faster | LinkedList is faster | About the same |
| --- | --- | --- |
| `get`, `set` ($O(1)$ vs. $O(n)$) | add or remove at the front ($O(1)$ vs. $O(n)$) | add to the end, for-each ($O(1)$ and $O(n)$ for both) |

An `ArrayList` jumps straight to an index. A `LinkedList` only has to change a few pointers at the ends.

</details>

## Question 5

What do **generics**, like the `<E>` in `ArrayList<E>`, let you do?

- A. Make a list that can grow.
- B. Write one class that works with many data types, like `ArrayList<String>` and `ArrayList<Integer>`.
- C. Store primitive types like `int` directly.
- D. Make your code run faster.

<details>
<summary>Click here to view the answer</summary>

B. Write one class that works with many data types, like `ArrayList<String>` and `ArrayList<Integer>`.

C is wrong: generics need a class, so you write `Integer`, not `int`.

</details>

## Question 6

`Node` has a constructor `Node(E value)`, plus `getValue()`, `getNextNode()`, and `setNextNode(Node<E> n)`. What does this print?

```java
Node<Integer> a = new Node<>(1);
Node<Integer> b = new Node<>(2);
Node<Integer> c = new Node<>(3);
a.setNextNode(c);
c.setNextNode(b);

Node<Integer> current = a;
while (current != null) {
    System.out.print(current.getValue() + " ");
    current = current.getNextNode();
}
```

<details>
<summary>Click here to view the answer</summary>

```
1 3 2
```

The order comes from the links, not from when the nodes were made: `a` → `c` → `b` → `null`.

</details>

## Question 7

Write a method `sumList` that returns the sum of every value in a linked list, starting from `head`. Use the `Node` methods from Question 6.

For an empty list (`head` is `null`), return `0`.

<details>
<summary>Click here to view the answer</summary>

```java
public static int sumList(Node<Integer> head) {
    int sum = 0;
    Node<Integer> current = head;
    while (current != null) {
        sum += current.getValue();
        current = current.getNextNode();
    }
    return sum;
}
```

Check yours: Does the loop stop at `null`, not one node early? Does it move `current` forward each time (so it isn't an infinite loop)?

</details>

## Question 8

What do you call unusual input at the edges, like an empty list, index `0`, or the last index?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the term (two words).">edge case</quiz-answer>
<quiz-answer>edge cases</quiz-answer>

An **edge case.** Good tests always check them, because that's where bugs hide.

</details>

## Question 9

Growing an `ArrayList` copies every item, which is $O(n)$. So why do we say adding to the end is $O(1)$?

- A. Java copies the items in the background.
- B. Growing happens so rarely that the **amortized** (average) cost per add is $O(1)$.
- C. The array never has to grow.
- D. Adding to the end is actually $O(n)$ every time.

<details>
<summary>Click here to view the answer</summary>

B. Growing happens so rarely that the **amortized** (average) cost per add is $O(1)$.

When the array doubles, the next many adds are fast, so the slow copy averages out.

</details>

## Question 10

This method removes the first node of a singly linked list and returns its value. Put the lines in order.

<drag-order>

```java
public E removeFirst() {
    if (head == null) {
        throw new NoSuchElementException();
    }
    E value = head.getValue();
    head = head.getNextNode();
    return value;
}
```

</drag-order>

<details>
<summary>Click here to view the answer</summary>

```java
public E removeFirst() {
    if (head == null) {
        throw new NoSuchElementException();
    }
    E value = head.getValue();
    head = head.getNextNode();
    return value;
}
```

Save the value **before** moving `head`, or you lose it. Checking for an empty list comes first.

</details>

## Question 11

Which JUnit assertion **fails**?

```java
ArrayList<Integer> list = new ArrayList<>();
list.add(3);
list.add(7);
```

- A. `assertEquals(2, list.size());`
- B. `assertTrue(list.get(1) == 7);`
- C. `assertTrue(list.contains(3));`
- D. `assertEquals(0, list.indexOf(7));`

<details>
<summary>Click here to view the answer</summary>

D. `assertEquals(0, list.indexOf(7));`

`7` is at index **1**, so `indexOf(7)` returns `1`, not `0`.

</details>

## Question 12

An `ArrayList` has 6 items. You call `add(2, x)`. How many items have to **shift** to make room?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type a number.">4</quiz-answer>

**4.** The items at indexes 2, 3, 4, and 5 each move over one spot. Adding near the front of a big list is slow.

</details>

## Question 13

This code tries to remove every even number. What does it print?

```java
ArrayList<Integer> nums = new ArrayList<>(List.of(2, 4, 4, 5, 6));
for (int i = 0; i < nums.size(); i++) {
    if (nums.get(i) % 2 == 0) {
        nums.remove(i);
    }
}
System.out.println(nums);
```

<details>
<summary>Click here to view the answer</summary>

```
[4, 5]
```

After a remove, the next item shifts into spot `i`, but then `i++` skips it. One fix: loop **backward**, from the end to index 0.

</details>

## Question 14

Which job needs a **doubly** linked list (with a tail) to be $O(1)$?

- A. Add to the front
- B. Get the first value
- C. Remove the last node
- D. Check if the list is empty

<details>
<summary>Click here to view the answer</summary>

C. Remove the last node

To remove the tail, you need the node *before* it. Only a doubly linked list can step backward with `getPrevNode()`. A singly linked list has to walk the whole list.

</details>

## Question 15

Write a method `reverseList` that reverses an `ArrayList<Integer>` **in place**, by swapping items. Don't make a new list.

For example, `[1, 2, 3, 4, 5]` becomes `[5, 4, 3, 2, 1]`.

<details>
<summary>Click here to view the answer</summary>

```java
public static void reverseList(ArrayList<Integer> list) {
    for (int i = 0; i < list.size() / 2; i++) {
        int j = list.size() - 1 - i;
        int temp = list.get(i);
        list.set(i, list.get(j));
        list.set(j, temp);
    }
}
```

Check yours: Does the loop stop halfway? (Going all the way swaps everything back.) Does it work for an even size, like `[1, 2, 3, 4]`?

</details>

## Question 16

You're testing `get(int index)` on your own list class. Sort each test.

<drag-sort buckets="Edge case, Normal case">
<drag-item bucket="Edge case"><code>get(0)</code></drag-item>
<drag-item bucket="Edge case"><code>get(size - 1)</code></drag-item>
<drag-item bucket="Edge case"><code>get(0)</code> on an empty list</drag-item>
<drag-item bucket="Edge case"><code>get(-1)</code></drag-item>
<drag-item bucket="Normal case"><code>get(3)</code> on a list of 8 items</drag-item>
<drag-item bucket="Normal case"><code>get(5)</code> on a list of 10 items</drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

- **Edge cases:** the first index, the last index, an empty list, and a negative index.
- **Normal cases:** indexes safely in the middle.

</details>

## Question 17

What does this print?

```java
LinkedList<String> ll = new LinkedList<>();
ll.add("b");
ll.addFirst("a");
ll.addLast("c");
ll.add(1, "z");
ll.removeLast();
System.out.println(ll);
System.out.println(ll.getFirst() + ll.get(1));
```

<details>
<summary>Click here to view the answer</summary>

```
[a, z, b]
az
```

Before `removeLast()`, the list is `[a, z, b, c]`.

</details>

## Question 18

Why would you write `List<String> names = new ArrayList<>();` instead of `ArrayList<String> names = new ArrayList<>();`?

- A. It runs faster.
- B. `List` is an interface, so you can switch to a `LinkedList` later by changing only that one line.
- C. `ArrayList` can't hold `String`s.
- D. It uses less memory.

<details>
<summary>Click here to view the answer</summary>

B. `List` is an interface, so you can switch to a `LinkedList` later by changing only that one line.

The rest of your code only uses `List` methods, so it works with any class that implements `List`.

</details>

## Question 19

Your tests run 45 of your program's 60 lines. What percent is your **code coverage**?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type a number.">75</quiz-answer>
<quiz-answer>75%</quiz-answer>

**75%**, because 45 ÷ 60 = 0.75. The lines your tests never run could hide bugs.

</details>

## Question 20

A singly linked list has `head` and `tail` fields. Write `addLast(E value)`, which adds a new node at the end. `Node` has a constructor `Node(E value)` and `setNextNode(Node<E> n)`. Don't forget the empty list.

<details>
<summary>Click here to view the answer</summary>

```java
public void addLast(E value) {
    Node<E> newNode = new Node<>(value);
    if (head == null) {
        head = newNode;
        tail = newNode;
    } else {
        tail.setNextNode(newNode);
        tail = newNode;
    }
}
```

Check yours: In an empty list, do both `head` and `tail` point to the new node? Otherwise, do you link the old tail to it **before** moving `tail`?

</details>

## Question 21

`list` is a `LinkedList` with $n$ items. What is the Big O of this loop?

```java
for (int i = 0; i < list.size(); i++) {
    System.out.println(list.get(i));
}
```

- A. $O(1)$
- B. $O(\log n)$
- C. $O(n)$
- D. $O(n^2)$

<details>
<summary>Click here to view the answer</summary>

D. $O(n^2)$

Each `get(i)` on a `LinkedList` walks from the start, which is $O(n)$, and it runs $n$ times. A for-each loop would be $O(n)$.

</details>

## Question 22

You want an `ArrayList` of whole numbers. What goes in the blank?

`ArrayList<______> scores = new ArrayList<>();`

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the type.">Integer</quiz-answer>

**`Integer`.** Generics need a class, not a primitive, so `int` won't work.

</details>
