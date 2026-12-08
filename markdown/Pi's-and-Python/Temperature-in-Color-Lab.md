# Temperature in Color Lab

## Objective

1. Create a program to collect temperature data from a DHT11 sensor
2. Write to a file from inside a Python program
3. Make a graph with a line of best fit to illustrate temperature decay

## Vocabulary
| Vocabulary| Description |
| ----------- | ----------- |
| DHT11 | A humidity and temperature sensor |

## Your Task

Create a program that lights a red LED when the temperature sensor reads over 72 and lights a blue LED when the sensor reads under 72. 

## Materials

- 1 red and 1 blue 5mm LED (or optional use a [RGB LED](https://www.sparkfun.com/led-rgb-diffused-common-cathode.html))
- 2 130 Ω (Ohm) resistors
- 7 male-to-male jumper wires
- DHT11 Temperature Sensor (blue)

## Getting Started

1. Create a new script, `temperature.py`, for this lab.
2. Wire a red and a blue light on two GPIO pins. Don't forget your resistors! Write a short program to turn on the red light for one second, then turns on the blue light for one second. When the program is finished, both lights should be off.

<img src="/assets/rpp/temperature-in-color-wiring.png">

3. In this lab, you will learn how to wire the DHT11 temperature and humidity sensor using the diagram above. **Note: There are two different types of DHT11. Be careful about which one you have.** Attach the sensor to GPIO pin 16 or adjust the code accordingly.
4. **Activate your virtual environment** and install the necessary library with `python3 -m pip install adafruit-circuitpython-dht` in your terminal. 
5. Copy the following starter code into your program. Complete the method `to_fahrenheit(c)` before running.

```python
import time
import board
import adafruit_dht
from datetime import datetime

sensor = adafruit_dht.DHT11(board.D16) # Change the pin number to the data pin of your DHT11 

print("time,celsius,fahrenheit")

def to_fahrenheit(c):
    # TODO: Assign f where f represents the Fahrenheit equivalent to the input Celsius c
    f = ??
    return f 

while True:
    try:
        celsius = sensor.temperature # Get the temperature in Celsius from the sensor
        fahrenheit = to_fahrenheit(celsius)
        current_time = datetime.now()
        print("{0},{1:0.1f},{2:0.1f}".format(current_time.strftime("%H:%M:%S"), celsius, fahrenheit))

        # TODO: Light up the red light when the temperature is above 72, and blue when it is below 72.
        time.sleep(3.0)
    except RuntimeError as error:
        # Errors happen fairly often, DHT's are hard to read, just keep going
        print(error.args[0])
        time.sleep(2.0)
        continue
    except Exception as error:
        sensor.exit()
        raise error    
``` 
6. We are now going to use Python to model a piecewise function. When the temperature is over 72 degrees the red light will turn on and when the temperature is below 72 degrees the blue light will turn on. Once your program runs correctly and is outputting temperatures, combine the starter code with your LED program to turn on a red light when the temperature is above 72 degrees, and the blue light when the temperature is below 72 degrees.  

## Temperature Decay

1. Review [File Reading and Writing Notes](#Pi's-and-Python/File-Reading-and-Writing-Notes). Then, modify your program above to send your  output to a new file, `temperature.csv`, instead of printing to the terminal. "CSV" stands for comma separated values. Each line of your file should contain "time, temperature". Make sure your file is writing to new lines! It will not automatically add the line breaks for you! Otherwise you will have one really long line and need to split it apart. 
2. The next step is to record temperature decay of cold air. Place an ice pack on your sensor for a few minutes then remove the ice pack. The temperature should slowly rise until it returns to room temperature. 
3. Open `temperature.csv` in Google Sheets or a similar program. Using our data, we will make two different graphs.
4. First, plot **Celsius vs Fahrenheit** using a **scatter plot**. Then, add a line of best fit. For your trendline, try the different types of equation(linear, quadratic, etc.) and choose the model with the highest $R^2$ value. Make sure to add a title and axis labels! 
5. Second, plot **Celsius or Fahrenheit over time** using a **scatter plot**. **Select the heating portion only!** Then, add a line of best fit. For your trendline, try the different types of equation(linear, quadratic, etc.) and choose the model with the highest $R^2$ value. Make sure to add a title and axis labels!

## Tips, Tricks, and Resources
- [DHT11/DHT22 Tutorial](https://randomnerdtutorials.com/raspberry-pi-dht11-dht22-python/)
- [Alternate Library](https://pypi.org/project/dht11/)


## Extensions
1. Update the program to capture humidity (`sensor.humidity`). Then, write a new function to calculate the Heat Index (what the temperature actually feels like to the human body based on humidity). Then change your program to trigger the red or blue LEDs based on the Heat Index.

## Reflection Questions
1. Answer the following questions about your first graph
	- What is the equation of the line of best fit? How do you know it is the best option?
	- Why does that make sense based on what we know about Celsius and Fahrenheit? 
2. Answer the following questions about your second graph
    - What kind of model best represents our data(linear, quadratic, exponential)? How do you know it is the best option?
	- What is the equation of the line of best fit? 
	- Why does this make sense for representing temperature? *Hint: do a little bit of research into the formula for temperature decay according to Newton's Law of Cooling. Watch the first few minutes of [this video](https://www.youtube.com/watch?v=v1ikej73-CY&t=9s) to start.*

<details>
<summary>Need help getting started? See sentence starters.</summary>

1. First graph:
    - "The equation of my line of best fit is ___. I know it is the best option because ___."
    - "This makes sense because Celsius and Fahrenheit ___."
2. Second graph:
    - "A ___ model best represents our data. I know because ___."
    - "The equation of the line of best fit is ___."
    - "This makes sense for temperature because Newton's Law of Cooling says ___."

</details>

## How to Submit

Attach your GitHub repository to Google Classroom. Then, show your instructor your GitHub repository with your program and demonstrate your lights and temperature sensor in class. You will also need to answer the reflection questions.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.