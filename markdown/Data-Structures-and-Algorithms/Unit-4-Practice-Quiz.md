# Unit 4 Practice Quiz

<quiz-mode></quiz-mode>

## Question 1

What do you call a tree where every node can have 0, 1, or 2 children?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the term (two words).">binary tree</quiz-answer>

A **binary tree.** A binary *search* tree adds a rule about where values go.

</details>

## Question 2

You insert `8, 3, 10, 1, 6, 14, 4, 7`, in that order, into an empty binary search tree. What is the **parent** of `4`?

- A. `3`
- B. `6`
- C. `1`
- D. `8`

<details>
<summary>Click here to view the answer</summary>

B. `6`

```
        8
      /   \
     3     10
    / \      \
   1   6      14
      / \
     4   7
```

`4` is less than 8 (go left), more than 3 (go right), and less than 6 (go left).

</details>

## Question 3

Which traversal of a binary search tree always visits the values in **sorted** order?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the traversal's name.">in-order</quiz-answer>
<quiz-answer>inorder</quiz-answer>
<quiz-answer>in order</quiz-answer>
<quiz-answer>in-order traversal</quiz-answer>

**In-order:** left, root, right. Everything smaller is on the left, so it comes out smallest to largest.

</details>

## Question 4

Sort each statement by the structure it describes.

<drag-sort buckets="Binary search tree, Min heap">
<drag-item bucket="Binary search tree">An in-order traversal gives sorted order</drag-item>
<drag-item bucket="Binary search tree">Smaller values go left, larger values go right</drag-item>
<drag-item bucket="Binary search tree">Finding any value is O(log n) when it's balanced</drag-item>
<drag-item bucket="Binary search tree">Turns into a straight line if you insert values in order</drag-item>
<drag-item bucket="Min heap">The smallest value is always at the root</drag-item>
<drag-item bucket="Min heap">Every parent is smaller than or equal to its children</drag-item>
<drag-item bucket="Min heap">It's always a complete tree</drag-item>
<drag-item bucket="Min heap">Easy to store in an array with no gaps</drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

- **Binary search tree:** in-order is sorted, smaller left and larger right, fast search when balanced, can become a line.
- **Min heap:** smallest at the root, parents ≤ children, always complete, stored in an array.

A heap is only sorted from top to bottom, not left to right, so you can't search it quickly.

</details>

## Question 5

`root` is the top of this tree. `TreeNode` has `getValue()`, `getLeftChild()`, and `getRightChild()`.

```
        8
      /   \
     3     10
    / \      \
   1   6      14
```

What does `System.out.println(mystery(root));` print?

```java
static int mystery(TreeNode<Integer> node) {
    if (node == null) return 0;
    return node.getValue() + mystery(node.getLeftChild());
}
```

<details>
<summary>Click here to view the answer</summary>

```
12
```

It only follows **left** children: 8 + 3 + 1 + 0 = 12.

</details>

## Question 6

What is a node's **balance factor** in an AVL tree?

- A. How many children it has
- B. The height of its left subtree minus the height of its right subtree
- C. Its depth in the tree
- D. The number of nodes below it

<details>
<summary>Click here to view the answer</summary>

B. The height of its left subtree minus the height of its right subtree

In an AVL tree, every node's balance factor must be -1, 0, or 1. Otherwise, the tree rotates.

</details>

## Question 7

A binary tree has height 3 (count the edges), and every level is completely full. How many nodes does it have?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type a number.">15</quiz-answer>

**15.** The levels have 1, 2, 4, and 8 nodes. That's why a balanced tree with $n$ nodes is only about $\log n$ tall.

</details>

## Question 8

Write a method `findMax` that returns the largest value in a binary search tree. Don't use recursion. You can assume `root` isn't `null`.

<details>
<summary>Click here to view the answer</summary>

```java
public static int findMax(TreeNode<Integer> root) {
    TreeNode<Integer> current = root;
    while (current.getRightChild() != null) {
        current = current.getRightChild();
    }
    return current.getValue();
}
```

Check yours: Larger values are always on the right, so you never need to look left. Do you stop on the last node, not on `null`?

</details>

## Question 9

In a **max** heap, where can the second-largest value be?

- A. Always at the last index of the array
- B. At one of the root's two children (index 1 or 2)
- C. Always at index 1
- D. Anywhere in the heap

<details>
<summary>Click here to view the answer</summary>

B. At one of the root's two children (index 1 or 2)

Every node is bigger than everything below it, so the second largest has to be right under the root. It could be on either side.

</details>

## Question 10

What do you call a queue where the item with the highest priority is always at the front?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the term (two words).">priority queue</quiz-answer>

A **priority queue.** It's usually built with a heap.

</details>

## Question 11

This recursive method checks whether a binary search tree holds `target`. Put the lines in order. Check for `==` before `<`.

<drag-order>

```java
public boolean contains(TreeNode<Integer> node, int target) {
    if (node == null) {
        return false;
    }
    if (target == node.getValue()) {
        return true;
    } else if (target < node.getValue()) {
        return contains(node.getLeftChild(), target);
    } else {
        return contains(node.getRightChild(), target);
    }
}
```

</drag-order>

<details>
<summary>Click here to view the answer</summary>

```java
public boolean contains(TreeNode<Integer> node, int target) {
    if (node == null) {
        return false;
    }
    if (target == node.getValue()) {
        return true;
    } else if (target < node.getValue()) {
        return contains(node.getLeftChild(), target);
    } else {
        return contains(node.getRightChild(), target);
    }
}
```

The `null` check is the base case: you fell off the tree, so it isn't there. Each call goes to only **one** side, so it's $O(\log n)$ when balanced.

</details>

## Question 12

What does this print?

```java
PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.add(42);
pq.add(7);
pq.add(19);
pq.add(3);
System.out.println(pq.remove());
System.out.println(pq.remove());
System.out.println(pq.peek());
```

<details>
<summary>Click here to view the answer</summary>

```
3
7
19
```

Java's `PriorityQueue` is a min heap, so the smallest value always comes out first.

</details>

## Question 13

You insert `30, 20, 10`, in that order, into an empty **AVL tree**. What fixes it?

- A. A left rotation at 10
- B. A right rotation at 30
- C. A left-right rotation at 30
- D. Nothing: it's already balanced.

<details>
<summary>Click here to view the answer</summary>

B. A right rotation at 30

After inserting 10, the tree leans left (30 → 20 → 10), so 30's balance factor is 2. A right rotation makes 20 the root, with 10 and 30 as its children.

</details>

## Question 14

What do you call the sort that adds every item to a heap, then removes them one at a time in order?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">heapsort</quiz-answer>
<quiz-answer>heap sort</quiz-answer>

**Heapsort.** $n$ adds and $n$ removes, each $O(\log n)$, make it $O(n \log n)$.

</details>

## Question 15

What is the Big O of removing the smallest value from a min heap with $n$ items?

- A. $O(1)$
- B. $O(\log n)$
- C. $O(n)$
- D. $O(n \log n)$

<details>
<summary>Click here to view the answer</summary>

B. $O(\log n)$

The last item moves to the root and swaps its way down. A complete tree is only $\log n$ levels tall. (Just *looking* at the smallest is $O(1)$.)

</details>

## Question 16

`root` is the top of this tree:

```
      A
     / \
    B   C
   / \
  D   E
```

What does `visit(root);` print?

```java
static void visit(TreeNode<String> node) {
    if (node == null) return;
    visit(node.getLeftChild());
    visit(node.getRightChild());
    System.out.print(node.getValue());
}
```

<details>
<summary>Click here to view the answer</summary>

```
DEBCA
```

It visits both children *before* printing the node, so this is a **post-order** traversal. The root comes last.

</details>

## Question 17

Each array is a heap stored level by level. Sort them.

<drag-sort buckets="Valid min heap, Not a min heap">
<drag-item bucket="Valid min heap"><code>[1, 3, 2, 7, 4]</code></drag-item>
<drag-item bucket="Valid min heap"><code>[2, 4, 3, 5]</code></drag-item>
<drag-item bucket="Valid min heap"><code>[1, 1, 1]</code></drag-item>
<drag-item bucket="Not a min heap"><code>[3, 1, 2]</code></drag-item>
<drag-item bucket="Not a min heap"><code>[1, 5, 2, 4, 3]</code></drag-item>
<drag-item bucket="Not a min heap"><code>[1, 2, 3, 4, 5, 6, 0]</code></drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

- **Valid:** `[1, 3, 2, 7, 4]`, `[2, 4, 3, 5]`, `[1, 1, 1]` (equal values are fine).
- **Not valid:** `[3, 1, 2]` (3 is bigger than its children), `[1, 5, 2, 4, 3]` (5 is bigger than 4 and 3), `[1, 2, 3, 4, 5, 6, 0]` (0 is smaller than its parent, 3).

The children of index $i$ are at $2i + 1$ and $2i + 2$.

</details>

## Question 18

Write a **recursive** method `height` that returns the height of a tree, counting edges. An empty tree (`null`) has height `-1`, and a single node has height `0`.

<details>
<summary>Click here to view the answer</summary>

```java
public static int height(TreeNode<Integer> node) {
    if (node == null) {
        return -1;
    }
    int left = height(node.getLeftChild());
    int right = height(node.getRightChild());
    return 1 + Math.max(left, right);
}
```

Check yours: Do you take the **taller** side, not the sum? A single node should give 1 + max(-1, -1) = 0.

</details>

## Question 19

Which traversal uses a **queue** to go level by level?

- A. Pre-order
- B. In-order
- C. Breadth-first
- D. Post-order

<details>
<summary>Click here to view the answer</summary>

C. Breadth-first

Add the root to a queue. Then remove a node, visit it, and add its children to the back. The other three are depth-first.

</details>

## Question 20

Write a method `isMinHeap` that returns `true` if an `int` array is a valid min heap, and `false` if it isn't.

For example, `isMinHeap(new int[]{1, 3, 2, 7, 4})` is `true` and `isMinHeap(new int[]{3, 1, 2})` is `false`.

<details>
<summary>Click here to view the answer</summary>

```java
public static boolean isMinHeap(int[] heap) {
    for (int i = 1; i < heap.length; i++) {
        int parent = (i - 1) / 2;
        if (heap[i] < heap[parent]) {
            return false;
        }
    }
    return true;
}
```

Check yours: Every node except the root has a parent at `(i - 1) / 2`. Comparing each node with its parent checks the whole heap. (Checking children works too: just stay inside the array.)

</details>

## Question 21

Insert `10` into this **max** heap. What is the array afterward?

`[9, 7, 8, 3, 6]`

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the numbers in order, separated by commas.">10, 7, 9, 3, 6, 8</quiz-answer>

**`[10, 7, 9, 3, 6, 8]`.** 10 goes at the end (index 5). It swaps with its parent 8, then with 9, and stops at the root.

</details>

## Question 22

Why does a heap fit so nicely in an array?

- A. Heaps are always sorted.
- B. A heap is a complete tree, so there are no gaps, and you can find any parent or child with math.
- C. Arrays can grow on their own.
- D. Heaps never have more than 10 items.

<details>
<summary>Click here to view the answer</summary>

B. A heap is a complete tree, so there are no gaps, and you can find any parent or child with math.

Every level is full except maybe the last, which fills from the left. So there are no gaps, and you don't need child pointers.

</details>
