# Variables and Functions Exercises

<flash-cards title="Unit 1 Vocabulary">
<flash-card term="file extension">A short suffix at the end of a file name that tells your computer what kind of data is inside and which program should open it (ex. <code>.txt</code> or <code>.py</code>)</flash-card>
<flash-card term="Python interpreter">The program that reads Python files and executes them line-by-line</flash-card>
<flash-card term="function">A named block of code that runs when the function is called</flash-card>
<flash-card term="calling a function">Using a function. To call a function, you type its name followed by parentheses. Any arguments go inside the parentheses, separated by commas.</flash-card>
<flash-card term="argument">A value passed to a function</flash-card>
<flash-card term="parameter">A variable in a function's definition that holds the value passed in when the function is called</flash-card>
<flash-card term="return value">The value a function sends back to the code that called it</flash-card>
<flash-card term="`input()`">A built-in function that takes input from the terminal</flash-card>
<flash-card term="`print()`">A built-in function that prints information to the terminal</flash-card>
<flash-card term="string">A data type that holds text and is always surrounded by quotation marks</flash-card>
<flash-card term="variable">A named spot in memory that holds a value</flash-card>
<flash-card term="data type">Classifications of data that your interpreter uses (ex. string, integer, or float)</flash-card>
<flash-card term="integer (int)">A data type that holds whole numbers</flash-card>
<flash-card term="float">A data type that holds numbers with decimals</flash-card>
<flash-card term="type conversion">Changing a value from one data type to another, like turning the string <code>"15"</code> into the integer <code>15</code></flash-card>
<flash-card term="scope">The part of a program where a variable can be used</flash-card>
<flash-card term="GPIO pins">Controllable pins on the Raspberry Pi used to read and write data</flash-card>
<flash-card term="breadboard">A board used to create quick circuits without soldering</flash-card>
<flash-card term="rails">Rows on a breadboard that are connected inside</flash-card>
<flash-card term="resistor">Adds resistance to a circuit to limit the flow of electric current</flash-card>
<flash-card term="Ohm's Law">V = IR (voltage = current × resistance)</flash-card>
<flash-card term="voltage">The electrical pressure that pushes charges, like the water pressure in a pipe. Measured in volts.</flash-card>
<flash-card term="current">The rate of electron flow through a conductor, like the rate of water flow through a pipe. Measured in amps.</flash-card>
<flash-card term="resistance">The opposition to the flow of electric current in a circuit. Measured in ohms.</flash-card>
</flash-cards>

## Exercise 1

Use Ohm's law to calculate the necessary resistor for the following circuit. **V_supply** is  5V.  **V_forward** is 1.5V. The safe current is 50mA which means we can safely send 25mA across it. Solve for resistance.

<details>
<summary>Click here to view the answer</summary>

Ohm's law is **V = IR**. We can rearrange this is **R = V/I**. 

Voltage is **V_supply − V_forward** so our equation is **R = (V_supply − V_forward)/I**. 

Now before we plug everything in, we need to make sure our units match. So 25mA is 0.025A. When we plug everything in we get **R = (5V-1.5V)/0.025A**. Solving for R, we get **140 ohms**.

</details>

## Exercise 2

Identify the variables in this code snippet and their variable types.
```
name = input("What is your name?")
age = input("What is your age?")
secret = int(age) * 3
```

<details>
<summary>Click here to view the answer</summary>

`name` is a variable of type string. `age` is a variable of type string. Remember `input()` always returns a string! `secret` is an integer. 

</details>

## Exercise 3

What does it mean for a function to **return** something? How is it different than printing?

<details>
<summary>Click here to view the answer</summary>

Printing shows data in the terminal for a human user to read, while returning gives a value back to the program so the code can use it in later calculations. We often use return statements to set variables when the function is called.

</details>

## Exercise 4

If I want to display the following message in the terminal **with one line of Python**, what line would I use? 
```
It's a sunny day.
She said, "Python is awesome!"
```
<details>
<summary>Click here to view the answer</summary>

`print("It's a sunny day.\nShe said, \"Python is awesome!\"")`

</details>

## Exercise 5

Write a Python program to take in a first name and last name and create a username. For example if my name was John Smith, my username is `john-smith`. If my name is Jane Doe, my username is `jane-doe`.

<details>
<summary>Click here to view the answer</summary>

There are multiple correct solutions. Here is an example: 

```
fname = input("What is your first name?").strip().lower()
lname = input("What is your last name?").strip().lower()
print(fname + "-" + lname)
```

</details>

## Exercise 6

How do I create a comment in Python?

<details>
<summary>Click here to view the answer</summary>

You start the line with a hashtag(`#`).

</details>

## Exercise 7

Identify the **argument** of the following function.

```
def is_even(number):
    return number % 2 == 0
```

<details>
<summary>Click here to view the answer</summary>

`number` is the argument of the function. 

</details>

## Exercise 8

What does this program output? **Be precise!**

```
def process_data(x):
    y = float(x) * 2
    return y

a = "5"
b = process_data(a)

print(b) 
```

<details>
<summary>Click here to view the answer</summary>

`10.0`

</details>

## Exercise 9

What does this program output?

```
def process_data(x, y):
    z = (int(x) ** int(y)) + 5
    return z

a = "3"
b = "2"
c = process_data(a, b)

print(c)
```

<details>
<summary>Click here to view the answer</summary>

`14`

</details>

## Exercise 10
Re-organize this program so that it calculates and prints `c` using the function `calculate` with arguments `a` and `b`. 

```
print(c)
    z = (int(x) * int(y)) + 10
c = calculate(a, b)
def calculate(x, y):
a = "4"
b = "3"
    return z
```

<details>
<summary>Click here to view the answer</summary>

There are multiple correct solutions, but here is an example: 

```
def calculate(x, y):
    z = (int(x) * int(y)) + 10
    return z

a = "4"
b = "3"

c = calculate(a, b)
print(c)
```

</details>

## Exercise 11

Write a Python function that takes a float as an argument representing temperature in Fahrenheit and returns the temperature converted to Celsius.


<details>
<summary>Click here to view the answer</summary>

There are multiple correct solutions, but here is an example: 

```
def process_temperature(fahrenheit):
    celsius = (fahrenheit - 32) * (5 / 9)
    return round(celsius, 2)
```

</details>

## Exercise 12

Solve the following expressions for `result`.

```
result = 17 % 5
result = 3 % 8
result = 24 % 6
result = 136 % 60
result = 3847 % 10
result = -7 % 3
result = 0 % 5
```


<details>
<summary>Click here to view the answer</summary>

```
2
3
0
16
7
2
0
```

</details>


## Exercise 13

Define **voltage**, **current**, and **resistance**.


<details>
<summary>Click here to view the answer</summary>

- Voltage ($V$): The electrical pressure or potential difference that pushes charges through a conductor. Measured in Volts (V). (Water analogy: The water pressure provided by a pump).
- Current ($I$): The rate at which electric charge actually flows past a point per second. Measured in Amperes (A) or "amps". (Water analogy: The volume of water flowing through the pipe).
- Resistance ($R$): The opposition to the flow of electric current. Measured in Ohms ($\Omega$). (Water analogy: A narrow section or clog in the pipe slowing down the water).



</details>
