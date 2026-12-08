# Graphs Lab

## Objective

1. Practice graphs by implementing them in Java
2. Traverse graphs with depth-first and breadth-first search

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| undirected graph | a set of connected vertices where you can traverse each edge both ways |
| vertex | an element of a graph that is connected to other vertices via an edge |
| edge | the connection between two verticies |

## Your Task

In this lab, you will write a `Graph` class that represents a simple, undirected graph. 

## Getting Started

A graph object carries a set of vertices. To your project, you will need to add two classes: 

## `Vertex` 

- Each vertex will carry a label/name, an indicator of whether or not this vertex has been visited, and an adjacency list (what other vertices is it connected to?) 
- To make an instance of this class, the client must provide a label/name 
- Contains appropriate mutators/accessors for the fields
- toString method for the vertex (gives the name of the vertex followed by a list of its neighbors in this format: `A [C, D, F, G]` //A is the vertex; it is connected to C, D, F, and G) 

## `Graph` 

-  Each graph has a HashMap of vertices (label is the key, vertex object is the value). 
- Contains a default constructor that creates an empty set of vertices
- The following methods: 
	- `void addEdge(String startLabel, String endLabel)` 
		- Adds an edge between the vertices by the given names (updates their adjacency lists)
		- If a vertex does not exist in the graph, then it will be added to the graph before the adjacency lists are updated
	- `void addEdgesFromFile(String fileName)` 
		- Reads from the file of the specified name and adds the edges listed in the file
		- The file will contain several lines of text. Each line will contain two vertex labels (separated by a space) between which an edge exists. 
	- `ArrayList<Vertex> depthFirstTraversal(String label)`
		- Generates a list of vertices in the order of visitation that is a valid depth first traversal of all vertices starting at the vertex with the given label
		- If the vertex does not exist, an empty list will be returned
	- `ArrayList<Vertex> breadthFirstTraversal(String label)`  
		- Generates a list of vertices in the order of visitation that is a valid breadth first traversal of all vertices starting at the vertex with the given label
		- If the vertex does not exist, an empty list will be returned
	- `String toString()`
		- Returns information about each of the vertices contained in the Graph (the values() method in HashMap will be useful to you) 

## Timing

Depth-first and breadth-first traversals visit every vertex and check every edge once, so they're $O(V + E)$: V is the number of vertices, and E is the number of edges.

In a `GraphTimer` class, build graphs in code (no file needed) for n = 1,000, 10,000, and 100,000:
- **A line:** connect `"0"` to `"1"`, `"1"` to `"2"`, and so on, up to `n - 1`. That's n vertices and about n edges.
- **A random graph:** n vertices, plus 5n edges between random pairs of vertices.

Time `breadthFirstTraversal("0")` and `depthFirstTraversal("0")` on each graph:

| n | Line: BFS | Line: DFS | Random: BFS | Random: DFS |
| --- | --- | --- | --- | --- |
| 1,000 | | | | |
| 10,000 | | | | |
| 100,000 | | | | |

- Did the times grow about 10 times when n grew 10 times? Why does that match $O(V + E)$?
- Remember to reset every vertex's "visited" flag before each traversal.

*Note: if your depth-first traversal is recursive, the line of 100,000 might crash with a `StackOverflowError`. If it does, write that in your table, and think about reflection question 3.*

## Testing and Javadoc

Make sure your code has a Javadoc file and a tester with 85% coverage. 

## Tips, Tricks, and Resources
- [JUnit notes](#Data-Structures-and-Algorithms/ArrayList,-LinkedList,-and-List-Interface-Notes)
- [Geeks for Geeks](https://www.geeksforgeeks.org/dsa/graph-data-structure-and-algorithms/)
- [W3 Schools](https://www.w3schools.com/dsa/dsa_theory_graphs.php)

## Extensions
1. Add a method `ArrayList<Vertex> shortestPath(String start, String end)` that finds the shortest path(by number of verticies) between two verticies. You will want to start by modifying breadth-first search.
2. Add a `boolean hasCycle()` method to detect if there is a cycle(a way to get from one vertex back to itself) within a graph. You will want to start by modifying your depth-first search.
3. Add a `boolean isConnected()` method that returns true if all the nodes in the graph are connected. 
4. Add an `int distance(String start, String end)` that returns the number of edges between two vertices.

## Reflection Questions
1. The Graph class uses a `HashMap` to store its vertices. What is the Big O time complexity of finding a specific vertex by its label? How would this performance change if we stored the vertices in a standard `ArrayList` instead?
2. Explain the fundamental difference in how Depth-First Search (DFS) and Breadth-First Search (BFS) explore a graph.
3. Which data structure (Stack or Queue) is naturally associated with DFS, and which is associated with BFS? If you implemented DFS recursively, where is the stack hiding?

## How to Submit

Attach your GitHub repository, with your tests, your Javadoc, and your timing table, to Google Classroom. Then, show your instructor your GitHub repository and demonstrate your working program and your tests' code coverage in class. You will also need to answer the reflection questions, either written or in person.

## Rubric
- **30 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
