# Unit 5 Practice Quiz

<quiz-mode></quiz-mode>

## Question 1

What do you call a vertex with degree 1?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">pendant</quiz-answer>

A **pendant.** A vertex with degree 0 is **isolated**.

</details>

## Question 2

What makes a graph **directed**?

- A. Every edge has a weight.
- B. Every edge goes only one way.
- C. Every vertex is connected to every other vertex.
- D. It has no cycles.

<details>
<summary>Click here to view the answer</summary>

B. Every edge goes only one way.

In an undirected graph, every edge goes both ways. A describes a weighted graph.

</details>

## Question 3

An undirected graph has these edges:

`P–Q`, `P–R`, `Q–S`, `R–S`, `S–T`

What is the **degree** of `S`?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type a number.">3</quiz-answer>

**3.** `S` touches `Q`, `R`, and `T`.

</details>

## Question 4

Sort each real-world network by the kind of graph that fits it best.

<drag-sort buckets="Directed, Undirected">
<drag-item bucket="Directed">Who follows whom on a social media app</drag-item>
<drag-item bucket="Directed">One-way streets downtown</drag-item>
<drag-item bucket="Directed">Links between web pages</drag-item>
<drag-item bucket="Directed">Which classes you have to take before others</drag-item>
<drag-item bucket="Undirected">Friendships, where both people have to agree</drag-item>
<drag-item bucket="Undirected">Two-way highways between cities</drag-item>
<drag-item bucket="Undirected">Handshakes at a party</drag-item>
<drag-item bucket="Undirected">Cables connecting computers in a network</drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

- **Directed:** following, one-way streets, web links, class prerequisites. One side can point to the other without it pointing back.
- **Undirected:** friendships, two-way highways, handshakes, cables. The connection always goes both ways.

</details>

## Question 5

What does this print?

```java
HashMap<String, ArrayList<String>> adj = new HashMap<>();
String[][] edges = { {"A", "B"}, {"A", "C"}, {"B", "C"}, {"C", "D"} };
for (String[] e : edges) {
    adj.putIfAbsent(e[0], new ArrayList<>());
    adj.putIfAbsent(e[1], new ArrayList<>());
    adj.get(e[0]).add(e[1]);
    adj.get(e[1]).add(e[0]);
}
System.out.println(adj.get("C"));
System.out.println(adj.get("D").size());
```

<details>
<summary>Click here to view the answer</summary>

```
[A, B, D]
1
```

This is an **adjacency list**. Each edge is added both ways, so the graph is undirected. `D` only touches `C`, so it's a pendant.

</details>

## Question 6

Two vertices connected by an edge are called ______.

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">adjacent</quiz-answer>
<quiz-answer>neighbors</quiz-answer>
<quiz-answer>neighbours</quiz-answer>

**Adjacent** (or **neighbors**). All of a vertex's neighbors together are its **neighborhood**.

</details>

## Question 7

Use the graph from Question 3: `P–Q`, `P–R`, `Q–S`, `R–S`, `S–T`.

Starting at `P`, in what order does a **depth-first** traversal visit the vertices? Visit neighbors in alphabetical order.

- A. P, Q, R, S, T
- B. P, Q, S, R, T
- C. P, R, S, T, Q
- D. P, Q, S, T, R

<details>
<summary>Click here to view the answer</summary>

B. P, Q, S, R, T

From `P`, go to `Q`, then as deep as you can: `S`. `S`'s first unvisited neighbor is `R`. `R` has nowhere new to go, so back up to `S` and visit `T`. (A is breadth-first.)

</details>

## Question 8

Write a method `countEdges` that returns how many edges an **undirected** graph has. The graph is stored as an adjacency list, `HashMap<String, ArrayList<String>> adj`, like in Question 5.

<details>
<summary>Click here to view the answer</summary>

```java
public static int countEdges(HashMap<String, ArrayList<String>> adj) {
    int total = 0;
    for (ArrayList<String> neighbors : adj.values()) {
        total += neighbors.size();
    }
    return total / 2;
}
```

Check yours: Did you divide by 2? Each edge shows up in **both** vertices' lists.

</details>

## Question 9

An undirected graph has 7 edges. What do all the vertices' degrees add up to?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type a number.">14</quiz-answer>

**14.** Each edge touches 2 vertices, so it adds 1 to two degrees. The total is always twice the number of edges.

</details>

## Question 10

A map app's graph has 1,000,000 vertices, but each one only has about 4 edges. Which is the better way to store it?

- A. An adjacency matrix, because it's faster to build
- B. An adjacency list, because a matrix would be a million by a million, and almost all zeros
- C. An adjacency matrix, because it uses less memory
- D. Either one: they use the same memory.

<details>
<summary>Click here to view the answer</summary>

B. An adjacency list, because a matrix would be a million by a million, and almost all zeros

A list only stores the edges that exist. A matrix is best for small graphs, or when almost every pair is connected.

</details>

## Question 11

This recursive method does a depth-first traversal. `adj` is an adjacency list like the one in Question 5. Put the lines in order.

<drag-order>

```java
public void depthFirst(String current, ArrayList<String> visited) {
    visited.add(current);
    for (String neighbor : adj.get(current)) {
        if (!visited.contains(neighbor)) {
            depthFirst(neighbor, visited);
        }
    }
}
```

</drag-order>

<details>
<summary>Click here to view the answer</summary>

```java
public void depthFirst(String current, ArrayList<String> visited) {
    visited.add(current);
    for (String neighbor : adj.get(current)) {
        if (!visited.contains(neighbor)) {
            depthFirst(neighbor, visited);
        }
    }
}
```

Mark the vertex visited **first**, or a cycle would send it around forever. The recursion (the call stack) is what lets it back up.

</details>

## Question 12

What is a **path** in a graph?

- A. A vertex with no edges
- B. Ordered edges that connect two vertices
- C. The number of edges touching a vertex
- D. A list of every vertex in the graph

<details>
<summary>Click here to view the answer</summary>

B. Ordered edges that connect two vertices

A is an isolated vertex, and C is a degree.

</details>

## Question 13

In a **directed** graph, `M` has edges pointing to `N`, `O`, and `P`. Only `Q` has an edge pointing to `M`. What is `M`'s **in-degree**?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type a number.">1</quiz-answer>

**1.** In-degree counts the edges coming **in**, which is just the one from `Q`. `M`'s out-degree is 3.

</details>

## Question 14

You want the route with the **fewest edges** between two vertices in an unweighted graph. Which traversal should you use?

- A. Depth-first, because it goes as far as it can
- B. Breadth-first, because it visits everything 1 edge away, then 2 edges away, and so on
- C. In-order
- D. Either one always finds it.

<details>
<summary>Click here to view the answer</summary>

B. Breadth-first, because it visits everything 1 edge away, then 2 edges away, and so on

The first time breadth-first reaches a vertex, it took the fewest edges. Depth-first might wander the long way around.

</details>

## Question 15

Write a method `isolatedVertices` that returns an `ArrayList<String>` of every vertex with degree 0. The graph is an adjacency list, `HashMap<String, ArrayList<String>> adj`, like in Question 5.

<details>
<summary>Click here to view the answer</summary>

```java
public static ArrayList<String> isolatedVertices(HashMap<String, ArrayList<String>> adj) {
    ArrayList<String> result = new ArrayList<>();
    for (String vertex : adj.keySet()) {
        if (adj.get(vertex).isEmpty()) {
            result.add(vertex);
        }
    }
    return result;
}
```

Check yours: Do you loop over the **keys** (the vertices)? A vertex's degree is the size of its neighbor list.

</details>

## Question 16

Sort each word by what it describes.

<drag-sort buckets="A vertex, An edge, A whole graph">
<drag-item bucket="A vertex">Pendant</drag-item>
<drag-item bucket="A vertex">Isolated</drag-item>
<drag-item bucket="A vertex">Degree</drag-item>
<drag-item bucket="An edge">Weight</drag-item>
<drag-item bucket="An edge">One-way (directed)</drag-item>
<drag-item bucket="A whole graph">Has a cycle</drag-item>
<drag-item bucket="A whole graph">Subgraph</drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

- **A vertex:** pendant, isolated, degree.
- **An edge:** weight, one-way.
- **A whole graph:** has a cycle, subgraph.

</details>

## Question 17

What does this print? It's a breadth-first traversal of the graph from Question 3 (`P–Q`, `P–R`, `Q–S`, `R–S`, `S–T`), with neighbors in alphabetical order.

```java
ArrayList<String> visited = new ArrayList<>();
Queue<String> queue = new LinkedList<>();
queue.add("P");
visited.add("P");
while (!queue.isEmpty()) {
    String current = queue.remove();
    for (String neighbor : adj.get(current)) {
        if (!visited.contains(neighbor)) {
            visited.add(neighbor);
            queue.add(neighbor);
        }
    }
}
System.out.println(visited);
```

<details>
<summary>Click here to view the answer</summary>

```
[P, Q, R, S, T]
```

First `P`, then everything 1 edge away (`Q`, `R`), then 2 edges away (`S`), then 3 (`T`).

</details>

## Question 18

What do you call a graph where every edge has a value, like a distance or a cost?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the term (two words).">weighted graph</quiz-answer>
<quiz-answer>weighted</quiz-answer>

A **weighted graph.** A map app uses the weights (like miles or minutes) to find the fastest route, not just the fewest edges.

</details>

## Question 19

Every tree is a graph. Which of these makes a graph **not** a tree?

- A. It has a vertex with degree 1.
- B. It has a cycle.
- C. It has exactly one more vertex than edges.
- D. It's connected.

<details>
<summary>Click here to view the answer</summary>

B. It has a cycle.

A tree is connected with **no cycles**. A tree with $n$ vertices always has $n - 1$ edges, and its leaves are pendants.

</details>

## Question 20

This adjacency matrix is for an **undirected** graph with vertices 0, 1, 2, and 3. A `1` means there's an edge. What number goes where the **?** is?

| | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| **0** | 0 | 1 | 1 | 0 |
| **1** | 1 | 0 | 0 | 1 |
| **2** | 1 | 0 | 0 | **?** |
| **3** | 0 | 1 | 1 | 0 |

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type 0 or 1.">1</quiz-answer>

**1.** Row 3, column 2 is `1`, so there's an edge between 3 and 2. An undirected graph's matrix is symmetric: row 2, column 3 must match.

</details>

## Question 21

A `Graph` stores its vertices in a `HashMap<String, Vertex>`, with each label as the key. What is the Big O of finding a vertex by its label?

- A. $O(1)$
- B. $O(\log n)$
- C. $O(n)$
- D. $O(n^2)$

<details>
<summary>Click here to view the answer</summary>

A. $O(1)$

A `HashMap` jumps straight to the key (on average). If the vertices were in an `ArrayList`, you'd have to search, which is $O(n)$.

</details>

## Question 22

Write a method `addDirectedEdge` for a **directed** graph stored as an adjacency list, `HashMap<String, ArrayList<String>> adj`. It adds an edge from `from` to `to`. If either vertex isn't in the map yet, add it with an empty list.

<details>
<summary>Click here to view the answer</summary>

```java
public static void addDirectedEdge(HashMap<String, ArrayList<String>> adj, String from, String to) {
    adj.putIfAbsent(from, new ArrayList<>());
    adj.putIfAbsent(to, new ArrayList<>());
    adj.get(from).add(to);
}
```

Check yours: The edge only goes **one** way, so only `from`'s list changes. Did you still add `to` to the map, so it counts as a vertex?

</details>
