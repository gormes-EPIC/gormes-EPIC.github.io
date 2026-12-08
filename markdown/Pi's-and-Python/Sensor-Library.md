# Sensor Library

<!--
HOW TO ADD A PART: copy this under Inputs or Outputs and fill it in. Put images in assets/sensors/.

### Part Name

<img src="assets/sensors/placeholder.png" alt="Photo of the Part Name" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [library](https://___) | [library](https://___) | [___ Lab](#Pi's-and-Python/___) |

**Wiring:** ___ → ___, ___ → ___.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Part Name" width="300">
-->

> This page is currently under construction!

Most of these parts come from the [Keyestudio 37-in-1 Sensor Kit](https://www.keyestudio.com/products/keyestudio-37-in-1-sensor-kit-upgrade-v30-gift-box-for-arduino-starter-kit-w-37-projects-tutorial-stem-kids-programing) ([tutorial](https://docs.keyestudio.com/projects/KS0487/en/latest/)). The kit is made for Arduino, so the tutorial's code won't run on a Pi, but the wiring ideas still help.

**Pin labels:** **S** is signal, **V** is power, and **G** is ground. Older modules say **S**, **+**, and **−** instead.

**Power:** a Pi's GPIO pins use 3.3V. Power modules from **3.3V** unless the entry says 5V, so their signal can't damage the Pi.

## Basic Supplies

| Supply | Bin |
| --- | --- |
| Breadboard and T-Cobbler | ___ |
| Male-to-male jumper wires | ___ |
| Male-to-female jumper wires | ___ |
| Resistors | ___ |
| MCP3008 analog-to-digital converter (for analog sensors) | ___ |

## Inputs

### Push Button

<img src="assets/sensors/placeholder.png" alt="Photo of the Push Button" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | [Digital Slot Machine](#Pi's-and-Python/Digital-Slot-Machine-Lab) |

**Wiring:** S → any GPIO, V → 5V, G → GND.

<img src="assets/rpp/button-wiring.png" alt="Wiring diagram for the Push Button" width="300">

### Rotary Encoder

<img src="assets/sensors/placeholder.png" alt="Photo of the Rotary Encoder" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `RotaryEncoder`](https://gpiozero.readthedocs.io/en/stable/api_input.html#rotaryencoder) | [gpiozero `RotaryEncoder`](https://gpiozero.readthedocs.io/en/stable/api_input.html#rotaryencoder) | [Dim the LED](#Pi's-and-Python/Dim-the-LED-Lab) |

**Wiring:** CLK → GPIO 20, DT → GPIO 16, VCC → power, GND → GND. SW isn't used.

<img src="assets/rpp/dim-the-led-wiring.png" alt="Wiring diagram for the Rotary Encoder" width="300">

### DHT11 Temperature and Humidity Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the DHT11 Temperature and Humidity Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [adafruit-circuitpython-dht](https://pypi.org/project/adafruit-circuitpython-dht/) | ___ | [Temperature in Color](#Pi's-and-Python/Temperature-in-Color-Lab) |

**Wiring:** S → GPIO 16, VCC → 5V, G → GND. **The two types of DHT11 have their pins in different orders.**

<img src="assets/rpp/temperature-in-color-wiring.png" alt="Wiring diagram for the DHT11 Temperature and Humidity Sensor" width="300">

### Capacitive Touch Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Capacitive Touch Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `DigitalInputDevice`](https://gpiozero.readthedocs.io/en/stable/api_input.html#digitalinputdevice) | [gpiozero `DigitalInputDevice`](https://gpiozero.readthedocs.io/en/stable/api_input.html#digitalinputdevice) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND. It reads high while touched.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Capacitive Touch Sensor" width="300">

### Knock Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Knock Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Knock Sensor" width="300">

### Digital Tilt Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Digital Tilt Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Digital Tilt Sensor" width="300">

### Photo Interrupter

<img src="assets/sensors/placeholder.png" alt="Photo of the Photo Interrupter" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `DigitalInputDevice`](https://gpiozero.readthedocs.io/en/stable/api_input.html#digitalinputdevice) | [gpiozero `DigitalInputDevice`](https://gpiozero.readthedocs.io/en/stable/api_input.html#digitalinputdevice) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND. It changes when something blocks the slot.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Photo Interrupter" width="300">

### Reed Switch

<img src="assets/sensors/placeholder.png" alt="Photo of the Reed Switch" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND. A magnet closes the switch.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Reed Switch" width="300">

### Hall Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Hall Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `DigitalInputDevice`](https://gpiozero.readthedocs.io/en/stable/api_input.html#digitalinputdevice) | [gpiozero `DigitalInputDevice`](https://gpiozero.readthedocs.io/en/stable/api_input.html#digitalinputdevice) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND. It changes when a magnet is near.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Hall Sensor" width="300">

### Collision Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Collision Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Collision Sensor" width="300">

### Line Tracking Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Line Tracking Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `LineSensor`](https://gpiozero.readthedocs.io/en/stable/api_input.html#linesensor) | [gpiozero `LineSensor`](https://gpiozero.readthedocs.io/en/stable/api_input.html#linesensor) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Line Tracking Sensor" width="300">

### Infrared Obstacle Avoidance Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Infrared Obstacle Avoidance Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `DigitalInputDevice`](https://gpiozero.readthedocs.io/en/stable/api_input.html#digitalinputdevice) | [gpiozero `DigitalInputDevice`](https://gpiozero.readthedocs.io/en/stable/api_input.html#digitalinputdevice) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND. Turn the small screw on the board to change how far it sees.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Infrared Obstacle Avoidance Sensor" width="300">

### PIR Motion Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the PIR Motion Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MotionSensor`](https://gpiozero.readthedocs.io/en/stable/api_input.html#motionsensor) | [gpiozero `MotionSensor`](https://gpiozero.readthedocs.io/en/stable/api_input.html#motionsensor) | — |

**Wiring:** S → any GPIO, V → 5V, G → GND. Its signal is 3.3V, so it is safe for the Pi. Give it about a minute to warm up.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the PIR Motion Sensor" width="300">

### Ultrasonic Sensor (HC-SR04)

<img src="assets/sensors/placeholder.png" alt="Photo of the Ultrasonic Sensor (HC-SR04)" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `DistanceSensor`](https://gpiozero.readthedocs.io/en/stable/api_input.html#distancesensor) | [gpiozero `DistanceSensor`](https://gpiozero.readthedocs.io/en/stable/api_input.html#distancesensor) | — |

**Wiring:** Trig → any GPIO, Echo → any GPIO **through a voltage divider**, VCC → 5V, GND → GND. **Echo sends back 5V, which can damage the Pi without the divider.**

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Ultrasonic Sensor (HC-SR04)" width="300">

### Digital IR Receiver

<img src="assets/sensors/placeholder.png" alt="Photo of the Digital IR Receiver" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | `gpio-ir` overlay with `ir-keytable` | `gpio-ir` overlay with `ir-keytable` | — |

**Wiring:** S → GPIO 18, V → 3.3V, G → GND. Add `dtoverlay=gpio-ir,gpio_pin=18` to `/boot/firmware/config.txt`, then reboot.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Digital IR Receiver" width="300">

## Analog Inputs

These sensors send a number that changes smoothly, like how bright or wet something is. **A Pi can't read analog signals by itself**, so connect them to an MCP3008 chip, and wire the MCP3008 to the Pi's SPI pins. Turn on SPI in `sudo raspi-config` first.

Some of these modules also have a **D** (digital) pin that just reads on or off. You can wire that pin straight to a GPIO and read it with [gpiozero `DigitalInputDevice`](https://gpiozero.readthedocs.io/en/stable/api_input.html#digitalinputdevice), no MCP3008 needed.

### Photocell (Light Sensor)

<img src="assets/sensors/placeholder.png" alt="Photo of the Photocell (Light Sensor)" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Photocell (Light Sensor)" width="300">

### Analog Temperature Sensor (Thermistor)

<img src="assets/sensors/placeholder.png" alt="Photo of the Analog Temperature Sensor (Thermistor)" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Analog Temperature Sensor (Thermistor)" width="300">

### Linear Temperature Sensor (LM35)

<img src="assets/sensors/placeholder.png" alt="Photo of the Linear Temperature Sensor (LM35)" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 5V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Linear Temperature Sensor (LM35)" width="300">

### Analog Rotation Sensor (Potentiometer)

<img src="assets/sensors/placeholder.png" alt="Photo of the Analog Rotation Sensor (Potentiometer)" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Analog Rotation Sensor (Potentiometer)" width="300">

### Analog Sound Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Analog Sound Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Analog Sound Sensor" width="300">

### Flame Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Flame Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 3.3V, G → GND. **Test it with a lighter only with your instructor.**

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Flame Sensor" width="300">

### Water Level Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Water Level Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 3.3V, G → GND. Only the striped part goes in the water.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Water Level Sensor" width="300">

### Soil Moisture Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Soil Moisture Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Soil Moisture Sensor" width="300">

### Steam Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Steam Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Steam Sensor" width="300">

### Analog Ceramic Vibration Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Analog Ceramic Vibration Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Analog Ceramic Vibration Sensor" width="300">

### Voltage Detection Sensor

<img src="assets/sensors/placeholder.png" alt="Photo of the Voltage Detection Sensor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, − → GND. The battery or supply you are measuring goes to its screw terminals (25V max).

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Voltage Detection Sensor" width="300">

### Pulse Rate Monitor

<img src="assets/sensors/placeholder.png" alt="Photo of the Pulse Rate Monitor" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008) | — |

**Wiring:** S → an MCP3008 channel, V → 3.3V, G → GND. Hold a fingertip gently over the light.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Pulse Rate Monitor" width="300">

### Joystick

<img src="assets/sensors/placeholder.png" alt="Photo of the Joystick" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008), [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | [gpiozero `MCP3008`](https://gpiozero.readthedocs.io/en/stable/api_spi.html#mcp3008), [gpiozero `Button`](https://gpiozero.readthedocs.io/en/stable/api_input.html#button) | — |

**Wiring:** X and Y → two MCP3008 channels, B → any GPIO, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Joystick" width="300">

## Outputs

### 5mm LED

<img src="assets/sensors/placeholder.png" alt="Photo of the 5mm LED" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `LED`](https://gpiozero.readthedocs.io/en/stable/api_output.html#led), [gpiozero `PWMLED`](https://gpiozero.readthedocs.io/en/stable/api_output.html#pwmled) | [gpiozero `LED`](https://gpiozero.readthedocs.io/en/stable/api_output.html#led), [gpiozero `PWMLED`](https://gpiozero.readthedocs.io/en/stable/api_output.html#pwmled) | [Light the LED](#Pi's-and-Python/Light-the-LED-Lab) |

**Wiring:** Long leg → GPIO, short leg → resistor → GND. **Always use a resistor.**

<img src="assets/rpp/light-the-led-wiring.png" alt="Wiring diagram for the 5mm LED" width="300">

### RGB LED

<img src="assets/sensors/placeholder.png" alt="Photo of the RGB LED" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `RGBLED`](https://gpiozero.readthedocs.io/en/stable/api_output.html#rgbled) | [gpiozero `RGBLED`](https://gpiozero.readthedocs.io/en/stable/api_output.html#rgbled) | [Dim the LED](#Pi's-and-Python/Dim-the-LED-Lab) (extension) |

**Wiring:** Red, green, and blue legs → one GPIO each, through a resistor. Longest leg → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the RGB LED" width="300">

### 4-Digit 7-Segment Display (TM1637)

<img src="assets/sensors/placeholder.png" alt="Photo of the 4-Digit 7-Segment Display (TM1637)" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [raspberrypi-tm1637](https://pypi.org/project/raspberrypi-tm1637/) | ___ (raspberrypi-tm1637 needs `RPi.GPIO`, which a Pi 5 can't run) | [Digital Slot Machine](#Pi's-and-Python/Digital-Slot-Machine-Lab) |

**Wiring:** CLK → GPIO, DIO → GPIO, VCC → 3.3V, GND → GND. **Swapping VCC and GND makes it burn.**

<img src="assets/rpp/digital-slot-machine-wiring.png" alt="Wiring diagram for the 4-Digit 7-Segment Display (TM1637)" width="300">

### 16x2 I2C LCD Screen

<img src="assets/sensors/placeholder.png" alt="Photo of the 16x2 I2C LCD Screen" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [rpi-lcd](https://github.com/bogdal/rpi-lcd) or [RPLCD](https://rplcd.readthedocs.io/en/stable/) | ___ | [Digital Slot Machine](#Pi's-and-Python/Digital-Slot-Machine-Lab) (extension) |

**Wiring:** ___. Enable I2C in `sudo raspi-config` first.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the 16x2 I2C LCD Screen" width="300">

### White LED Module

<img src="assets/sensors/placeholder.png" alt="Photo of the White LED Module" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `LED`](https://gpiozero.readthedocs.io/en/stable/api_output.html#led), [gpiozero `PWMLED`](https://gpiozero.readthedocs.io/en/stable/api_output.html#pwmled) | [gpiozero `LED`](https://gpiozero.readthedocs.io/en/stable/api_output.html#led), [gpiozero `PWMLED`](https://gpiozero.readthedocs.io/en/stable/api_output.html#pwmled) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the White LED Module" width="300">

### Traffic Light Module

<img src="assets/sensors/placeholder.png" alt="Photo of the Traffic Light Module" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `TrafficLights`](https://gpiozero.readthedocs.io/en/stable/api_boards.html#trafficlights) | [gpiozero `TrafficLights`](https://gpiozero.readthedocs.io/en/stable/api_boards.html#trafficlights) | — |

**Wiring:** R, Y, and G → one GPIO each, GND → GND.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Traffic Light Module" width="300">

### Active Buzzer

<img src="assets/sensors/placeholder.png" alt="Photo of the Active Buzzer" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `Buzzer`](https://gpiozero.readthedocs.io/en/stable/api_output.html#buzzer) | [gpiozero `Buzzer`](https://gpiozero.readthedocs.io/en/stable/api_output.html#buzzer) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND. It makes one tone when it gets power.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Active Buzzer" width="300">

### Passive Buzzer

<img src="assets/sensors/placeholder.png" alt="Photo of the Passive Buzzer" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `TonalBuzzer`](https://gpiozero.readthedocs.io/en/stable/api_output.html#tonalbuzzer) | [gpiozero `TonalBuzzer`](https://gpiozero.readthedocs.io/en/stable/api_output.html#tonalbuzzer) | — |

**Wiring:** S → any GPIO, V → 3.3V, G → GND. It can play different notes.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Passive Buzzer" width="300">

### Motor Module (Fan)

<img src="assets/sensors/placeholder.png" alt="Photo of the Motor Module (Fan)" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `Motor`](https://gpiozero.readthedocs.io/en/stable/api_output.html#motor) | [gpiozero `Motor`](https://gpiozero.readthedocs.io/en/stable/api_output.html#motor) | — |

**Wiring:** INA → any GPIO, INB → any GPIO, VCC → 5V, GND → GND. **Keep fingers away from the fan blade.**

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Motor Module (Fan)" width="300">

### Single Relay Module

<img src="assets/sensors/placeholder.png" alt="Photo of the Single Relay Module" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | [gpiozero `OutputDevice`](https://gpiozero.readthedocs.io/en/stable/api_output.html#outputdevice) | [gpiozero `OutputDevice`](https://gpiozero.readthedocs.io/en/stable/api_output.html#outputdevice) | — |

**Wiring:** S → any GPIO, V → 5V, G → GND. **Never connect a relay to wall power.**

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Single Relay Module" width="300">

### Digital IR Transmitter

<img src="assets/sensors/placeholder.png" alt="Photo of the Digital IR Transmitter" width="160">

| Bin | Pi 4 library | Pi 5 library | Used in |
| --- | --- | --- | --- |
| ___ | `gpio-ir-tx` overlay with `ir-ctl` | `gpio-ir-tx` overlay with `ir-ctl` | — |

**Wiring:** S → GPIO 17, V → 3.3V, G → GND. Add `dtoverlay=gpio-ir-tx,gpio_pin=17` to `/boot/firmware/config.txt`, then reboot.

<img src="assets/sensors/wiring-placeholder.png" alt="Wiring diagram for the Digital IR Transmitter" width="300">
