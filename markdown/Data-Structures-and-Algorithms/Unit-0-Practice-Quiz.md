# Unit 0 Practice Quiz

<quiz-mode></quiz-mode>

## Question 1

What does this code print?

```java
int a = 7, b = 2;
System.out.println(a / b);
System.out.println(a % b);
System.out.println((double) a / b);
System.out.println((double) (a / b));
```

<details>
<summary>Click here to view the answer</summary>

```
3
1
3.5
3.0
```

`7 / 2` is int division, so it drops the decimal. In the last line the division happens *first*, so `3` turns into `3.0`.

</details>

## Question 2

A subclass writes a method with the **same name and parameters** as a method in its superclass, so the subclass's version runs instead. What is this called?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">override</quiz-answer>
<quiz-answer>overriding</quiz-answer>
<quiz-answer>overridden</quiz-answer>

**Override.** (Same name with *different* parameters is an overload.)

</details>

## Question 3

Sort each type into the right box.

<drag-sort buckets="Primitive, Reference">
<drag-item bucket="Primitive"><code>int</code></drag-item>
<drag-item bucket="Primitive"><code>double</code></drag-item>
<drag-item bucket="Primitive"><code>boolean</code></drag-item>
<drag-item bucket="Primitive"><code>char</code></drag-item>
<drag-item bucket="Primitive"><code>long</code></drag-item>
<drag-item bucket="Reference"><code>String</code></drag-item>
<drag-item bucket="Reference"><code>int[]</code></drag-item>
<drag-item bucket="Reference"><code>Scanner</code></drag-item>
<drag-item bucket="Reference"><code>Dog</code></drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

| Primitive | Reference |
| --- | --- |
| `int`, `double`, `boolean`, `char`, `long` | `String`, `int[]`, `Scanner`, `Dog` |

Primitives are lowercase and hold the value itself. Everything else holds a reference to an object. Arrays are objects, even `int[]`.

</details>

## Question 4

What does this print?

```java
byte b = 127;
b++;
System.out.println(b);
```

- A. `128`
- B. `-128`
- C. `0`
- D. It won't compile.

<details>
<summary>Click here to view the answer</summary>

B. `-128`

A `byte` only goes up to 127. Adding 1 **overflows** and wraps around to the smallest value.

</details>

## Question 5

Write a method `countEvens` that takes an array of `int`s and returns how many of them are even.

For example, `countEvens(new int[]{4, 7, 10, 3, 8})` returns `3`.

<details>
<summary>Click here to view the answer</summary>

```java
public static int countEvens(int[] nums) {
    int count = 0;
    for (int n : nums) {
        if (n % 2 == 0) {
            count++;
        }
    }
    return count;
}
```

Check yours: Does the header say it returns an `int`? Does an empty array return `0`?

</details>

## Question 6

What does this print?

```java
int[] x = {1, 2, 3};
int[] y = x;
y[0] = 10;
System.out.println(x[0] + " " + y.length);
```

<details>
<summary>Click here to view the answer</summary>

```
10 3
```

`y = x` copies the **reference**, not the array. `x` and `y` point to the same array, so changing `y[0]` changes `x[0]` too.

</details>

## Question 7

Which one best describes **encapsulation**?

- A. A class gets the fields and methods of another class.
- B. One method call acts differently depending on the object's type.
- C. Fields are kept `private` and only reached through methods.
- D. A class has more than one constructor.

<details>
<summary>Click here to view the answer</summary>

C. Fields are kept `private` and only reached through methods.

A is inheritance. B is polymorphism. D is overloading.

</details>

## Question 8

What does this print?

```java
static void show(int x)    { System.out.println("int " + x); }
static void show(double x) { System.out.println("double " + x); }
static void show(String x) { System.out.println("String " + x); }

// in main:
show(4);
show(4.0);
show("4");
show('A' + 1);
```

<details>
<summary>Click here to view the answer</summary>

```
int 4
double 4.0
String 4
int 66
```

Java picks the **overload** that matches the argument's type. `'A' + 1` is char math, which gives an `int`: 65 + 1 = 66.

</details>

## Question 9

Here is a method header:

```java
public static double average(int[] scores)
```

Which line uses it correctly?

- A. `double d = average(90);`
- B. `int n = average(new int[]{90, 80});`
- C. `double d = average(new int[]{90, 80});`
- D. `average();`

<details>
<summary>Click here to view the answer</summary>

C. `double d = average(new int[]{90, 80});`

It needs one `int[]` argument, and it gives back a `double`. B won't compile because you can't store a `double` in an `int` without a cast.

</details>

## Question 10

Put the lines of this `Student` class in order. Declare and set `name` before `grade`.

<drag-order>

```java
public class Student {
    private String name;
    private int grade;
    public Student(String name, int grade) {
        this.name = name;
        this.grade = grade;
    }
    public String getName() {
        return name;
    }
}
```

</drag-order>

<details>
<summary>Click here to view the answer</summary>

```java
public class Student {
    private String name;
    private int grade;
    public Student(String name, int grade) {
        this.name = name;
        this.grade = grade;
    }
    public String getName() {
        return name;
    }
}
```

Fields first, then the constructor, then methods.

</details>

## Question 11

What do you call the special method that runs when you use `new`? It has the same name as the class and no return type.

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">constructor</quiz-answer>

A **constructor** sets up the new object's instance variables.

</details>

## Question 12

What does this print?

```java
class Animal {
    String sound() { return "..."; }
    String describe() { return "I say " + sound(); }
}
class Dog extends Animal {
    String sound() { return "Woof"; }
}
class Puppy extends Dog {
    String describe() { return "Tiny " + super.describe(); }
}

// in main:
Animal[] pets = { new Animal(), new Dog(), new Puppy() };
for (Animal p : pets) {
    System.out.println(p.describe());
}
```

<details>
<summary>Click here to view the answer</summary>

```
I say ...
I say Woof
Tiny I say Woof
```

This is **polymorphism**. Even inside `Animal`'s `describe()`, `sound()` runs the version for the object's real type. `Puppy` gets `Dog`'s `sound()` through inheritance.

</details>

## Question 13

`Shape` is an `abstract` class. Which statement is true?

- A. `Shape s = new Shape();` works fine.
- B. An abstract class can't have any regular methods.
- C. You can't make a `Shape` with `new`, but a subclass like `Circle` can extend it.
- D. Every method in a subclass must be abstract.

<details>
<summary>Click here to view the answer</summary>

C. You can't make a `Shape` with `new`, but a subclass like `Circle` can extend it.

An abstract class can have regular methods too. Subclasses must write any `abstract` methods it leaves empty.

</details>

## Question 14

Write a `Book` class with:

- private fields for the `title` (a `String`) and `pages` (an `int`),
- a constructor that sets both,
- a `getPages()` method,
- an `isLong()` method that returns `true` if the book has more than 300 pages.

<details>
<summary>Click here to view the answer</summary>

```java
public class Book {
    private String title;
    private int pages;

    public Book(String title, int pages) {
        this.title = title;
        this.pages = pages;
    }

    public int getPages() {
        return pages;
    }

    public boolean isLong() {
        return pages > 300;
    }
}
```

Check yours: Are both fields `private`? Does the constructor use `this.` (or different parameter names)? Does `isLong()` return a `boolean`?

</details>

## Question 15

Which keyword do you use to call the superclass's constructor or methods?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">super</quiz-answer>

**`super`**, like `super(side, side);` as the first line of a constructor, or `super.describe()`.

</details>

## Question 16

Sort each example under the OOP principle it shows.

<drag-sort buckets="Encapsulation, Abstraction, Inheritance, Polymorphism">
<drag-item bucket="Encapsulation">A <code>BankAccount</code> keeps <code>balance</code> private and only changes it through <code>deposit()</code></drag-item>
<drag-item bucket="Encapsulation">A setter refuses a negative age</drag-item>
<drag-item bucket="Abstraction">You call <code>Arrays.sort()</code> without knowing how it sorts</drag-item>
<drag-item bucket="Abstraction">An abstract <code>Vehicle</code> class says every vehicle can <code>move()</code></drag-item>
<drag-item bucket="Inheritance"><code>class Cat extends Animal</code></drag-item>
<drag-item bucket="Inheritance"><code>Truck</code> gets <code>Vehicle</code>'s <code>fuel</code> field for free</drag-item>
<drag-item bucket="Polymorphism">A loop calls <code>draw()</code> on every <code>Shape</code>, and circles and squares draw differently</drag-item>
<drag-item bucket="Polymorphism"><code>Animal a = new Dog();</code> then <code>a.speak()</code> barks</drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

- **Encapsulation:** private `balance` with `deposit()`; the setter that refuses a negative age.
- **Abstraction:** `Arrays.sort()`; the abstract `Vehicle` with `move()`.
- **Inheritance:** `Cat extends Animal`; `Truck` getting `fuel`.
- **Polymorphism:** `draw()` on every `Shape`; `a.speak()` barking.

</details>

## Question 17

What does `new Pet("Rex").getName()` return?

```java
public class Pet {
    private String name;

    public Pet(String name) {
        name = name;
    }

    public String getName() {
        return name;
    }
}
```

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type the value it returns.">null</quiz-answer>

**`null`.** Inside the constructor, `name` means the parameter, so `name = name;` does nothing. The fix is `this.name = name;`.

</details>

## Question 18

What does this print?

```java
class Player implements Comparable<Player> {
    String name;
    int score;

    Player(String name, int score) {
        this.name = name;
        this.score = score;
    }

    public int compareTo(Player other) {
        return other.score - score;
    }
}

// in main:
Player[] team = { new Player("Ava", 50), new Player("Ben", 80), new Player("Cy", 65) };
Arrays.sort(team);
for (Player p : team) {
    System.out.println(p.name);
}
```

<details>
<summary>Click here to view the answer</summary>

```
Ben
Cy
Ava
```

`other.score - score` is backwards from the usual `score - other.score`, so the highest score comes first.

</details>

## Question 19

What do you call a special type that is a fixed list of named constants, like `Suit.HEARTS` or `Day.MONDAY`?

<details>
<summary>Click here to view the answer</summary>

<quiz-answer hint="Type one word.">enum</quiz-answer>
<quiz-answer>enumeration</quiz-answer>

An **enum**.

</details>

## Question 20

What does this print?

```java
enum Size { SMALL, MEDIUM, LARGE }

// in main:
Size s = Size.MEDIUM;
System.out.println(s);
System.out.println(s.ordinal());
System.out.println(Size.values().length);
```

<details>
<summary>Click here to view the answer</summary>

```
MEDIUM
1
3
```

`ordinal()` is the position, starting at 0. `values()` gives an array of every constant.

</details>

## Question 21

You wrote an `equals()` method for your class. If `a.equals(b)` is `true`, what else must be true?

- A. `a == b`
- B. `a.hashCode() == b.hashCode()`
- C. `a.compareTo(b) > 0`
- D. `a.toString()` is `"true"`

<details>
<summary>Click here to view the answer</summary>

B. `a.hashCode() == b.hashCode()`

Equal objects must have equal hash codes. That's why you override `hashCode()` whenever you override `equals()`. (`a == b` asks if they are the *same* object, which they don't have to be.)

</details>

## Question 22

What does this print?

```java
int[] nums = {1, 2, 3};
for (int n : nums) {
    n = n * 2;
}
System.out.println(nums[0] + nums[1] + nums[2]);
```

- A. `12`
- B. `6`
- C. `246`
- D. `123`

<details>
<summary>Click here to view the answer</summary>

B. `6`

`n` is a **copy** of each value, so changing it doesn't change the array. And `int + int + int` adds, so you get 1 + 2 + 3 = 6 (not `"123"`).

</details>

## Question 23

Here is a `Rectangle` class:

```java
public class Rectangle {
    protected int width, height;

    public Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    public int area() {
        return width * height;
    }
}
```

Write a `Square` class that **extends** `Rectangle`. Its constructor takes one `side`. Override `toString()` so it returns something like `"Square with side 5"`.

<details>
<summary>Click here to view the answer</summary>

```java
public class Square extends Rectangle {
    public Square(int side) {
        super(side, side);
    }

    @Override
    public String toString() {
        return "Square with side " + width;
    }
}
```

Check yours: Does the constructor call `super(side, side)` on its first line? You don't need to write `area()` again: `Square` inherits it.

</details>
