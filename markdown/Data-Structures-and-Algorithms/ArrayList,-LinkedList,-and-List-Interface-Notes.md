# ArrayList, LinkedList, and List Interface Notes

<pdf-viewer src="assets/presentations/List-Interface-and-LinkedList-Notes.pdf" title="List Interface and LinkedList Slides"></pdf-viewer>

Follow along with the <a href="assets/presentations/List-Interface-and-LinkedList-Handout.pdf" target="_blank">List Interface and LinkedList handout</a>.

- [ArrayList](#arraylist)
- [LinkedList](#linkedlist)
- [List Interface](#the-list-interface)
- [Testing with JUnit](#junit)

## <a id="arraylist"></a>ArrayList

An `ArrayList` is a like a resizeable array. It is type of `List` and part of the package `java.util`.

### Creating an ArrayList

To create an `ArrayList` first import the package, then create a new object of type `ArrayList`. Notice you have to specify which type of `ArrayList` you want in angle brackets(`<>`). In this example, we have chosen to make an `ArrayList` of type `String`. 

```java
import java.util.ArrayList; // Import the ArrayList class

ArrayList<String> cars = new ArrayList<String>(); // Create an ArrayList object
```

### Adding to an ArrayList

To add to an `ArrayList`, we use the method `add(E element)`.

```java
cars.add("Ferrari");
```

After adding a new thing to our `ArrayList`, the memory of our program looks something like: 

<img src="/assets/dsa/list-notes-figure-1.png">

Let's add three more cars.


```java
cars.add("Ferrari");
cars.add("BMW");
cars.add("Ford");
cars.add("Mazda");
```

<img src="/assets/dsa/list-notes-figure-2.png">

Alternatively, we could add numbers with `add(int index, E element)`. With this add method, you can add elements at any index. 

### Removing from an ArrayList

To remove from an `ArrayList`, we use the method `E remove(int index)`. This method returns the value of the element that was deleted from the `ArrayList`.


```java
cars.remove(0);
```

Our memory diagram from above would now look like:
<img src="/assets/dsa/list-notes-figure-3.png">


### Accessing an Element of an ArrayList

To access an element, we use the method `E get(int index)`.

```java
System.out.print(cars.get(0)); //BMW
```

### Setting an Element of an ArrayList

To set an element, we use the method `set(int index, E element)`.

```java
System.out.print(cars.set(0, "Toyota"));
```

Our list now looks like:

<img src="/assets/dsa/list-notes-figure-4.png">

### How ArrayList Works

`ArrayList` implements the `List` interface by manipulating arrays behind the scenes. The class creates larger and larger arrays as elements are added. 

A new `ArrayList` initializes an array with 10 slots.

<img src="/assets/dsa/list-notes-figure-5.png">

When you add the 11th item, the size of the array grows by 50%, so there will be 15 slots. As more items are added, the array will continue to grow by 50% as the capacity is exceeded. 

## <a id="linkedlist"></a>LinkedList

An `LinkedList` is a collection of linked nodes. Each node contains a value and a link to the next node in the list. It is a type of `List` and part of the package `java.util`.

<img src="/assets/dsa/list-notes-figure-6.png">

### Creating an LinkedList

To create an `LinkedList` first import the package, then create a new object of type `LinkedList`. Notice you have to specify which type of `LinkedList` you want in angle brackets(`<>`). In this example, we have chosen to make an `LinkedList` of type `Integer`. 

```java
import java.util.LinkedList; // Import the LinkedList class

LinkedList<Integer> numbers = new LinkedList<Integer>(); // Create an LinkedList object
```
### Adding to an LinkedList

To add to an `LinkedList`, we use the method `add(E element)`.

```java
numbers.add(10);
```

After adding a new thing to our `LinkedList`, the memory of our program looks something like: 

<img src="/assets/dsa/list-notes-figure-7.png">

Let's add three more numbers.


```java
numbers.add(20);
numbers.add(30);
numbers.add(40);
numbers.add(50);
```

<img src="/assets/dsa/list-notes-figure-8.png">

Alternatively, we could add numbers with `add(int index, E element)`. With this add method, you can add elements at any index. 

### Removing from an LinkedList

To remove from an `LinkedList`, we use the method `E remove(int index)`. This method returns the value of the element that was deleted from the `LinkedList`.


```java
numbers.remove(0);
```

Our memory diagram from above would now look like:

<img src="/assets/dsa/list-notes-figure-9.png">


### Accessing an Element of an LinkedList

To access an element, we use the method `E get(int index)`.

```java
System.out.print(numbers.get(0)); // 20
```


### Setting an Element of an LinkedList

To set an element, we use the method `set(int index, E element)`.

```java
System.out.print(cars.set(0, "15"));
```

Our list now looks like:

<img src="/assets/dsa/list-notes-figure-10.png"> 

## <a id="list-interface"></a>The List Interface

Both `ArrayList` and `LinkedList` both implement the `List` **interface**.

### Interfaces

An **interface** is a blueprint of a class that defines a contract for that class' behaviors, but not the implementation of those behaviors. It is a completely abstract class that is used to group related methods with empty bodies. Interfaces **define method headers for classes**. Any class that **implements the interface** must also implement all of the methods that are defined in the interface.

### Methods in the List Interface

There are many different methods in the list interface, by we will focus on these:

| Method | Description |
| --- | ----------- |
| `void add(E element)` | Add a new element to the end of the list |
| `void add(int index, E element)` | Add an element to the list at a specified index |
| `E remove()` | Remove and return the last element |
| `E remove(int index)` | Remove the element at the specified index |
| `E get(int index)` | Get the element at the specified index |
| `void set(int index, E element)` | Replace the element at the specified index with a new element |
| `int size()` | Returns the number of elements in the list |
| `boolean isEmpty()` | Returns true if the list is empty |

## <a id="junit"></a>Testing with JUnit

So far, you've tested your code by printing things and checking them with your eyes. **JUnit** is a framework that checks them for you. You write each test once, and then you can rerun every test with one click, any time you change your code.

### Vocabulary

| Word | Meaning |
| --- | --- |
| test case | One small check: call some code, then compare what happened with what you expected |
| test class | A class full of test cases, usually named after the class it tests, like `DoublyLinkedListTest` |
| assertion | A line that says what *should* be true. If it isn't, the test fails. |
| edge case | Unusual input at the edges, like an empty list, index `0`, the last index, or an invalid index |
| code coverage | The percentage of your program's lines that your tests run |

### Making a Test Class in IntelliJ

1. Click on your class header (like `public class DoublyLinkedList<E>`), press **Alt+Enter**, and pick **Create test**.
2. Pick **JUnit 5** as the testing library. If it says the library isn't found, click **Fix**.
3. Check the methods you want to test, and click **OK**. IntelliJ makes the test class for you.

### What a Test Looks Like

Here are some tests for Java's own `ArrayList`:

```java
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import java.util.ArrayList;

import static org.junit.jupiter.api.Assertions.*;

class ArrayListTest {

    private ArrayList<String> cars;

    // Runs before EVERY test, so each test starts with a fresh list
    @BeforeEach
    void setUp() {
        cars = new ArrayList<>();
        cars.add("Ferrari");
        cars.add("BMW");
    }

    @Test
    void addPutsItemAtTheEnd() {
        cars.add("Ford");
        assertEquals(3, cars.size());
        assertEquals("Ford", cars.get(2));
    }

    @Test
    void removeReturnsTheRemovedItem() {
        assertEquals("Ferrari", cars.remove(0));
        assertEquals("BMW", cars.get(0));
    }

    @Test
    void newListIsEmpty() {
        assertTrue(new ArrayList<String>().isEmpty());
        assertFalse(cars.isEmpty());
    }

    @Test
    void getWithBadIndexThrows() {
        assertThrows(IndexOutOfBoundsException.class, () -> cars.get(5));
        assertThrows(IndexOutOfBoundsException.class, () -> cars.get(-1));
    }
}
```

A few things to notice:
- Every test has `@Test` above it, returns `void`, and takes no parameters.
- **Name each test after what it checks**, like `getWithBadIndexThrows`. When a test fails, the name tells you what broke.
- `@BeforeEach` runs before every test. Each test gets its own fresh list, so one test can't mess up another.
- Each test checks **one idea**. It can have more than one assertion, but they should all be about that one idea.

### Assertions

| Assertion | Passes when |
| --- | --- |
| `assertEquals(expected, actual)` | The two values are equal (uses `.equals()` for objects) |
| `assertNotEquals(a, b)` | The two values are different |
| `assertTrue(condition)` | The condition is `true` |
| `assertFalse(condition)` | The condition is `false` |
| `assertNull(value)` | The value is `null` |
| `assertNotNull(value)` | The value isn't `null` |
| `assertThrows(Exception.class, () -> code)` | The code throws that kind of exception |

> **Watch the order:** in `assertEquals`, the **expected** value goes first and the **actual** value goes second. If you swap them, the test still works, but the failure message will say the wrong thing.

The `() -> cars.get(5)` in `assertThrows` is a **lambda**: a small piece of code you hand to JUnit, so JUnit can run it and catch the exception.

### Running Tests and Reading the Results

Click the green arrow next to the test class to run every test, or next to one test to run just that one. Green checks mean passed; a red X means failed.

When a test fails, JUnit tells you what it expected and what it got:

```
expected: <3> but was: <2>
```

That means your code gave `2` where the test expected `3`. Double-click the failed test to jump to its line. Before you change your code, check that the test itself is right.

### What to Test

The quality of your tests matters more than how many you write. For each method, ask:
- **Does it work?** Check the normal case, like adding to a list of a few items.
- **Does it work at the edges?** Try an empty list, a list of one item, the first index, and the last index. Most bugs hide here.
- **Does it break correctly?** Bad input, like an index of `-1` or `size()`, should throw the right exception.
- **Did it change everything it should?** After `add`, check `size()` too, not just `get()`.

### Code Coverage

Coverage shows which of your program's lines your tests actually ran. Right-click your test class and pick **Run with Coverage**. Lines with a **green** bar in the margin ran; **red** lines never ran, so nothing tested them.

High coverage doesn't prove your code is right (a test can run a line without checking its answer), but low coverage proves some code was never tested. The first 80% is usually easy. The last 20% is usually the edge cases and exceptions.

### Resources
- [Getting Started with JUnit 5](https://www.jetbrains.com/help/idea/junit.html)
- [Creating Tests](https://www.jetbrains.com/help/idea/create-tests.html)
- [Running Tests with Coverage](https://www.jetbrains.com/help/idea/running-test-with-coverage.html#run-config-with-coverage)
