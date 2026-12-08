# Graph Exercises

<flash-cards title="Unit 5 Vocabulary">
<flash-card term="graph">A set of connected nodes</flash-card>
<flash-card term="vertex">A node of a graph. It's connected to other vertices by edges.</flash-card>
<flash-card term="edge">The connection between two vertices</flash-card>
<flash-card term="undirected graph">A graph where each edge goes both ways</flash-card>
<flash-card term="directed graph">A graph where each edge goes only one way</flash-card>
<flash-card term="weighted graph">A graph where each edge has a value, or weight</flash-card>
<flash-card term="unweighted graph">A graph where the edges don't have weights</flash-card>
<flash-card term="subgraph">Some of a graph's vertices and the edges between them</flash-card>
<flash-card term="degree">The number of edges involving a vertex</flash-card>
<flash-card term="in-degree">The number of edges pointing to the vertex in a directed graph</flash-card>
<flash-card term="out-degree">The number of edges pointing away from the vertex in a directed graph</flash-card>
<flash-card term="adjacent (neighbors)">Two vertices are adjacent if an edge connects them</flash-card>
<flash-card term="neighborhood">The set of all vertices adjacent to a particular vertex</flash-card>
<flash-card term="pendant">A vertex with degree 1</flash-card>
<flash-card term="isolated">A vertex with degree 0</flash-card>
<flash-card term="path">Ordered edges that connect two vertices in a graph</flash-card>
<flash-card term="depth-first traversal">Go as far away as you can before coming back to visit other vertices</flash-card>
<flash-card term="breadth-first traversal">Visit all the vertices next to the current one before moving farther away</flash-card>
<flash-card term="adjacency list">A list, for each vertex, of the vertices it's adjacent to</flash-card>
<flash-card term="adjacency matrix">An <i>n</i> × <i>n</i> table that shows whether there is an edge between each pair of vertices</flash-card>
</flash-cards>

## Exercise 1

Draw three graphs associated with this adjacency matrix.

<img src="/assets/dsa/graph-ex-1.png">


<details>
<summary>Click here to view the answer</summary>

<img src="/assets/dsa/graph-ex-2.png">

</details>

## Exercise 2

Use this undirected graph for Exercises 2 through 8.

<img src="/assets/dsa/graph-ex-3.png" alt="An undirected graph with vertices A to F. Edges: A–B, A–C, B–D, C–D, C–E, E–F.">

Find the **degree** of each vertex. Which vertex is a **pendant**? Then add up all the degrees. How does the total compare to the number of edges, and why?

<details>
<summary>Click here to view the answer</summary>

| Vertex | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| Degree | 2 | 2 | 3 | 2 | 2 | 1 |

F is the pendant (degree 1). The degrees add up to 12, which is twice the 6 edges. Every edge touches two vertices, so it's counted once for each end.

</details>

## Exercise 3

Write the **adjacency list** for the graph in Exercise 2. List each vertex's neighbors in alphabetical order.

<details>
<summary>Click here to view the answer</summary>

| Vertex | Edges |
| --- | --- |
| A | {B, C} |
| B | {A, D} |
| C | {A, D, E} |
| D | {B, C} |
| E | {C, F} |
| F | {E} |

</details>

## Exercise 4

Write the **adjacency matrix** for the graph in Exercise 2, with the rows and columns in the order A through F. What do you notice if you flip the matrix over its diagonal (from the top left to the bottom right)? Why?

<details>
<summary>Click here to view the answer</summary>

| | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| **A** | 0 | 1 | 1 | 0 | 0 | 0 |
| **B** | 1 | 0 | 0 | 1 | 0 | 0 |
| **C** | 1 | 0 | 0 | 1 | 1 | 0 |
| **D** | 0 | 1 | 1 | 0 | 0 | 0 |
| **E** | 0 | 0 | 1 | 0 | 0 | 1 |
| **F** | 0 | 0 | 0 | 0 | 1 | 0 |

It stays the same: the matrix is **symmetric**. The graph is undirected, so if A is connected to B, then B is connected to A, and both spots hold a 1.

</details>

## Exercise 5

Write the order a **breadth-first traversal** visits the vertices of the graph in Exercise 2, starting at A. When a vertex has more than one unvisited neighbor, visit them in alphabetical order. Show what's in the queue at each step.

<details>
<summary>Click here to view the answer</summary>

| Visit | Add to the queue | Queue after |
| --- | --- | --- |
| A | B, C | B, C |
| B | D | C, D |
| C | E (D is already in the queue) | D, E |
| D | nothing new | E |
| E | F | F |
| F | nothing new | empty |

The order is **A, B, C, D, E, F**.

</details>

## Exercise 6

Write the order a **depth-first traversal** visits the vertices of the graph in Exercise 2, starting at A, with neighbors in alphabetical order.

<details>
<summary>Click here to view the answer</summary>

**A, B, D, C, E, F**

From A, go to B. From B, go to D (A is visited). From D, go to C (B is visited). C's unvisited neighbor is E, and E's is F. Notice that DFS reaches C much later than BFS did, even though C is next to A.

</details>

## Exercise 7

What is the **shortest path** (fewest edges) from A to F in the graph in Exercise 2? Which traversal, BFS or DFS, is guaranteed to reach F along the shortest path? Why?

<details>
<summary>Click here to view the answer</summary>

**A, C, E, F**: 3 edges.

**BFS.** It visits every vertex 1 edge away, then every vertex 2 edges away, and so on, so the first time it reaches a vertex is always by a shortest path. DFS in Exercise 6 reached F by A, B, D, C, E, F: 5 edges.

</details>

## Exercise 8

The graph in Exercise 2 is not a **tree**. Why not? Which edges could you remove (one at a time) to make it a tree?

<details>
<summary>Click here to view the answer</summary>

It has a **cycle**: A, B, D, C, and back to A. A tree has no cycles, so a tree with 6 vertices has exactly 5 edges, and this graph has 6.

Removing any one edge of the cycle makes a tree: **A–B, A–C, B–D, or C–D**. Removing C–E or E–F would cut the graph into two pieces instead.

</details>

## Exercise 9

Use this **directed** graph.

<img src="/assets/dsa/graph-ex-4.png" alt="A directed graph. Edges: A to B, B to C, C to A, C to D, D to E.">

1. Find the **in-degree** and **out-degree** of each vertex.
2. Can you get from A to E? From E to A?
3. Find a cycle.

<details>
<summary>Click here to view the answer</summary>

| Vertex | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| In-degree | 1 | 1 | 1 | 1 | 1 |
| Out-degree | 1 | 1 | 2 | 1 | 0 |

1. See the table. In a directed graph, the in-degrees and the out-degrees each add up to the number of edges (5).
2. **A to E:** yes, A → B → C → D → E. **E to A:** no. E has no edges going out.
3. **A → B → C → A.**

</details>

## Exercise 10

Here is an adjacency matrix. A 1 in row P, column Q means there's an edge from P to Q.

| | P | Q | R | S |
| --- | --- | --- | --- | --- |
| **P** | 0 | 1 | 0 | 1 |
| **Q** | 0 | 0 | 1 | 0 |
| **R** | 1 | 0 | 0 | 0 |
| **S** | 0 | 0 | 1 | 0 |

Is the graph directed or undirected? How can you tell? List its edges and draw it.

<details>
<summary>Click here to view the answer</summary>

**Directed.** The matrix isn't symmetric: row P, column Q is 1, but row Q, column P is 0. So there's an edge from P to Q but not from Q to P.

The edges are **P → Q, P → S, Q → R, R → P, S → R**.

</details>

## Exercise 11

Fill in the runtime of each operation for a graph with V vertices and E edges. "Degree" means the degree of the vertex you start from.

| Operation | Adjacency matrix | Adjacency list |
| --- | --- | --- |
| Memory used | | |
| Is there an edge from u to v? | | |
| List every neighbor of u | | |

A social network has 1 billion users, and each user has about 200 friends. Which representation should it use, and why?

<details>
<summary>Click here to view the answer</summary>

| Operation | Adjacency matrix | Adjacency list |
| --- | --- | --- |
| Memory used | $O(V^2)$ | $O(V + E)$ |
| Is there an edge from u to v? | $O(1)$ | $O(\text{degree})$ |
| List every neighbor of u | $O(V)$ | $O(\text{degree})$ |

**An adjacency list.** A matrix would need $10^9 \times 10^9 = 10^{18}$ spots, and almost all of them would be 0. The list stores only the real friendships, about $10^9 \times 200 = 2 \times 10^{11}$ entries. A graph with few edges compared to $V^2$ is called **sparse**, and lists are best for sparse graphs.

</details>

## Exercise 12

What is the **most edges** an undirected graph with 6 vertices can have, with no edges from a vertex to itself and no repeated edges? What about with n vertices?

<details>
<summary>Click here to view the answer</summary>

**15.** Each of the 6 vertices can connect to the 5 others, which is $6 \times 5 = 30$, but that counts every edge twice (once from each end), so divide by 2.

With n vertices: $\frac{n(n - 1)}{2}$. That's $O(n^2)$, which is why a graph with every edge is always as big as its adjacency matrix.

</details>

## Exercise 13

This graph is **weighted**: each number is the cost of using that edge.

<img src="/assets/dsa/graph-ex-5.png" alt="A weighted graph. Edges: A–B costs 4, A–C costs 1, C–B costs 2, B–D costs 1, C–D costs 5.">

1. What is the path from A to D with the **fewest edges**? What does it cost?
2. What is the **cheapest** path from A to D?
3. Would a breadth-first traversal find the cheapest path? Why or why not?

<details>
<summary>Click here to view the answer</summary>

1. **A, B, D**: 2 edges, costing 4 + 1 = **5**.
2. **A, C, B, D**: 1 + 2 + 1 = **4**. It uses more edges, but it's cheaper. (A, C, D costs 6.)
3. **No.** BFS counts edges, not weights, so it finds A, B, D. Weighted graphs need a different algorithm, like **Dijkstra's algorithm**, which always grows the cheapest path found so far.

</details>

## Exercise 14

You can **multiply** an adjacency matrix by itself. In $A^2$, the number in row u, column v counts the paths of exactly **2 edges** from u to v.

For the graph in Exercise 2, find row A of $A^2$ by listing every 2-edge path that starts at A. Check one entry by multiplying row A by a column of the matrix from Exercise 4.

<details>
<summary>Click here to view the answer</summary>

The 2-edge paths from A: A–B–A, A–C–A, A–B–D, A–C–D, and A–C–E.

| | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| **Row A of $A^2$** | 2 | 0 | 0 | 2 | 1 | 0 |

Checking column D: row A is (0, 1, 1, 0, 0, 0), and column D is (0, 1, 1, 0, 0, 0). Multiply matching entries and add them up: $0 + 1 + 1 + 0 + 0 + 0 = 2$. Each 1 + 1 match is a middle vertex (B and C) that's connected to both A and D.

</details>
