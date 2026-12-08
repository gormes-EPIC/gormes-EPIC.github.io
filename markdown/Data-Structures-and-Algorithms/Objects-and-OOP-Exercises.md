# Objects and Object-oriented Programming Exercises

<quiz-mode></quiz-mode>

<flash-cards title="Unit 0 Vocabulary">
<flash-card term="compiler">A program that translates your whole program into a lower-level form before it runs</flash-card>
<flash-card term="`main` method">The method where every Java program starts running</flash-card>
<flash-card term="primitive type">One of Java's 8 built-in types that store a simple value directly, like a number or <code>true</code>/<code>false</code></flash-card>
<flash-card term="reference type">Any type that stores the address of an object instead, like <code>String</code> or <code>Rectangle</code></flash-card>
<flash-card term="bit">The smallest unit of data: a single 0 or 1</flash-card>
<flash-card term="byte">8 bits</flash-card>
<flash-card term="overflow">When a value gets too big for its type and wraps around to the other end of its range</flash-card>
<flash-card term="casting">Converting a value from one type to another</flash-card>
<flash-card term="array">A fixed-size list of values that all have the same type</flash-card>
<flash-card term="index">The position of an item in an array, starting at 0</flash-card>
<flash-card term="for-each loop">A loop that visits every item in an array, one at a time</flash-card>
<flash-card term="method header">The first line of a method: it gives the method's name, what it takes in, and what it gives back</flash-card>
<flash-card term="return type">The type of value a method gives back, or <code>void</code> if it gives back nothing</flash-card>
<flash-card term="parameter">A variable in a method header that holds a value passed in when the method is called</flash-card>
<flash-card term="class">The template for an object</flash-card>
<flash-card term="object">A variable of a custom type, as defined by the class</flash-card>
<flash-card term="instance variable">Variables that belong to each object instance</flash-card>
<flash-card term="constructor">A special method that instantiates instance variables when an object is created</flash-card>
<flash-card term="superclass">The parent class that other classes extend</flash-card>
<flash-card term="subclass">A child class that extends a superclass and inherits its methods</flash-card>
<flash-card term="override">Writing your own version of a method from the superclass</flash-card>
<flash-card term="overload">Writing several methods with the same name but different parameters</flash-card>
<flash-card term="abstract class">A class you can't make objects from; a starting point for subclasses</flash-card>
<flash-card term="encapsulation">Hides the internal state and functionality of an object, requiring all interaction to occur through a public interface, which protects data integrity.</flash-card>
<flash-card term="abstraction">Simplifies complex systems by exposing only essential features and hiding unnecessary implementation details, allowing users to focus on "what" an object does rather than "how".</flash-card>
<flash-card term="inheritance">Allows a child class to derive properties and methods from a parent class, promoting code reusability and establishing hierarchical relationships.</flash-card>
<flash-card term="polymorphism">Enables objects of different types to be treated as instances of a common superclass, allowing a single interface to represent different underlying forms (e.g., method overloading/overriding)</flash-card>
<flash-card term="enum">A special class with a fixed set of values, like the four suits. Each value is an object.</flash-card>
<flash-card term="`equals()`">A method that decides if two objects hold the same data. By default, it acts like <code>==</code>.</flash-card>
<flash-card term="`hashCode()`">A method that turns an object into a number. Objects that are <code>equals()</code> must have the same hash code.</flash-card>
<flash-card term="`Comparable`">An interface that lets objects be compared with <code>compareTo()</code>, so they can be sorted</flash-card>
<flash-card term="shuffle">Put the items of a list in a random order</flash-card>
</flash-cards>

## Exercise 1

Trace the following code and give the output of the program for the Car object.

```java
public class Car {
    public String color, brand;
    public Car(String c, String b) { 
        color = c; 
        brand = b; 
    }
    public void drive() { 
        System.out.println("Driving a " + color + " " + brand); 
    }
}

// Inside main method
Car myCar = new Car("Red", "Toyota");
myCar.drive();
```

<details>
<summary>Click here to view the answer</summary>

```
Driving a Red Toyota
```

</details>

## Exercise 2

Trace the following code and give the output of the program for the Car object.

```java
public class Car {
    public String color, brand;
    public Car(String c, String b) { 
        color = c; 
        brand = b; 
    }
    public void drive() { 
        System.out.println("Driving a " + color + " " + brand); 
    }
}

// Inside main method
Car myCar = new Car("Red", "Toyota");
myCar.drive();
```

<details>
<summary>Click here to view the answer</summary>

```
Driving a Red Toyota
```

</details>

## Exercise 3

Sort each card into **Class**, **Object**, or **Both**.

<drag-sort buckets="Class, Object, Both">
<drag-item bucket="Class">A blueprint, like the plans for a house</drag-item>
<drag-item bucket="Class">Written with the <code>class</code> keyword</drag-item>
<drag-item bucket="Class">Defines the constructor</drag-item>
<drag-item bucket="Class"><code>Car</code> in <code>Car myCar = new Car("Red", "Toyota");</code></drag-item>
<drag-item bucket="Object">Like the actual house that gets built</drag-item>
<drag-item bucket="Object">Made with the <code>new</code> keyword</drag-item>
<drag-item bucket="Object">Also called an instance</drag-item>
<drag-item bucket="Object">Holds its own values, like <code>color = "Red"</code></drag-item>
<drag-item bucket="Both">Has attributes and methods</drag-item>
<drag-item bucket="Both">Used in object-oriented programming</drag-item>
</drag-sort>

<details>
<summary>Click here to view the answer</summary>

| Class | Object | Both |
| --- | --- | --- |
| A blueprint, like the plans for a house | Like the actual house that gets built | Has attributes and methods |
| Written with the `class` keyword | Made with the `new` keyword | Used in object-oriented programming |
| Defines the constructor | Also called an instance | |
| `Car` in `Car myCar = new Car("Red", "Toyota");` | Holds its own values, like `color = "Red"` | |

A **class** is a piece of code that defines a new variable type. An **object** or **instance** is the thing created based on the class. Think of the class as a blueprint and an object as the actual house.

</details>

## Exercise 4

Consider the following Java code snippet:
```java
public class Robot {
    public void powerOn() {
        System.out.println("Powered on!");
    }
}

public class Main {
    public static void main(String[] args) {
        Robot[] fleet = new Robot[5];
        fleet[0].powerOn();
    }
}
```
- A. Prints "Powered on!" five times.
- B. Prints "Powered on!" one time.
- C. Compilation Error: The `Robot` class is missing a constructor.
- D. `NullPointerException` is thrown at runtime.

<details>
<summary>Click here to view the answer</summary>

D. `NullPointerException` is thrown at runtime.

When you create a new array of type `Robot`, each `Robot` has a value of null. In order to create a new `Robot` you must use the `new` keyword. For example: `fleet[0] = new Robot();`

</details>

## Exercise 5

Trace the code and predict the console output:

```java
public class Box {
    public int value = 10;
}

public class Main {
    public static void modifyBox(Box b1, Box b2) {
        b1.value = 50;
        b2 = new Box();
        b2.value = 100;
    }

    public static void main(String[] args) {
        Box myBox1 = new Box();
        Box myBox2 = new Box();
        
        modifyBox(myBox1, myBox2);
        
        System.out.println(myBox1.value + ", " + myBox2.value);
    }
}
```


<details>
<summary>Click here to view the answer</summary>

```
50, 10
```

</details>

## Exercise 6

Consider the class defined below:

``` java
public class Item {

    private String name;
    private int weight;

    public Item(String n, int w){
        name = n;
        weight = w;
    }

    public String getName() {
        return name;
    }

    public int getWeight() {
        return weight;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setWeight(int weight) {
        this.weight = weight;
    }

    @Override
    public boolean equals(Object obj) {
        if(obj.getClass() == this.getClass()){
            if(((Item) obj).getName().equals(name)){
                return true;
            }
            return false;
        }
        return false;
    }

}
```

What does this main method print?

```java
public class Main {
    public static void main(String[] args) {
        Item item1 = new Item("Apple", 1);
        Item item2 = new Item("Bottle", 3);
        Item item3 = new Item("Crab", 10);
        Item item4 = new Item("Crab", 5);

        Item[] inventory = new Item[6];

        inventory[0] = item1;
        inventory[1] = item2;
        inventory[2] = item3;
        inventory[3] = inventory[1];
        inventory[4] = null;
        inventory[5] = item3;

        System.out.println("item3 equals item4? " + item3.equals(item4));
        System.out.println("item3 == item4? " + (item3 == item4));

        System.out.println("inventory[4]: " + inventory[4]);
        inventory[4] = item4;
        System.out.println("inventory[4]: " + inventory[4]);

        inventory[3].setWeight(27);
        inventory[1] = new Item("Bottle", 99);
        inventory[5].setWeight(inventory[5].getWeight() + 5);

        int sum = 0;
        for (int i = 0; i < inventory.length; i++) {
            if (inventory[i] != null) {
                sum += inventory[i].getWeight();
            }
        }

        System.out.println("Sum: " + sum);

        item3 = item4;
        item3.setWeight(100);

        System.out.println("item4 weight: " + item4.getWeight());
        System.out.println("inventory[2] weight: " + inventory[2].getWeight());
    }

}

```
<details>
<summary>Click here to view the answer</summary>

```
item3 equals item4? true
item3 == item4? false
inventory[4]: null
inventory[4]: Item@27716f4
Sum: 162
item4 weight: 100
inventory[2] weight: 15
```

</details>

## Exercise 7

Name the **4 principles** of object-oriented programming. For each one, explain it in one sentence and give an example.

<details>
<summary>Click here to view the answer</summary>

| Principle | What it means | Example |
| --- | --- | --- |
| **Encapsulation** | Keep an object's data `private`, and only change it through `public` methods. | `BankAccount` has a `private double balance`. The only way to change it is `deposit()`, which ignores negative amounts. |
| **Abstraction** | Show *what* an object does and hide *how* it does it. | A `public abstract class Shape` has a `public abstract double area()` method. You can call `area()` on any shape without knowing its formula. |
| **Inheritance** | A subclass reuses the code of its superclass. | `public class Circle extends Shape` gets `getName()` from `Shape` without writing it again. |
| **Polymorphism** | One method call does different things depending on the real object. | In a `Shape[]` array holding a `Circle` and a `Square`, calling `area()` runs each shape's own version. |

Your examples can be different, as long as they show the idea. See the [Object-oriented Programming Principles Notes](#Data-Structures-and-Algorithms/Object-Oriented-Programming-Principles-Notes) for more.

</details>
