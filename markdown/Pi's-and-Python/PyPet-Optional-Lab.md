# PyPet Optional Lab

<img src="/assets/rpp/tamagotchi.png" alt="A virtual pet on a keychain">

## Objective
1. Design a class whose attributes and methods model a virtual pet.
2. Use pygame to display images and respond to keyboard and mouse input.
3. Use a game loop and timing to change an object's state over time.

## Vocabulary
| Vocabulary | Description |
| ----------- | ----------- |
| attribute | a variable that belongs to an object, like a pet's `hunger` |
| method | a function that belongs to an object, like `feed()` |
| state | the current values of an object's attributes, which decide how it looks and acts |
| game loop | a `while` loop that runs many times per second: handle input, update, then draw |
| event | something that happened, like a key press, a mouse click, or closing the window |
| sprite | a small image of a character or object in a game |

## Your Task

In the 1990s, kids carried tiny digital pets on their keychains called tamagotchi. You had to feed them, play with them, and put them to bed, or they would get sad, sick, or run away.

Create **PyPet**, your own virtual pet that lives in a pygame window. Your PyPet must:

1. **Be an object.** Write a `Pet` class in its own file, `pet.py`. Every stat and action belongs to the class.
2. **Have a name** that shows on the screen.
3. **Have at least 3 stats** (like hunger, happiness, and energy), each from 0 to 100, shown on the screen as bars or numbers.
4. **Change over time.** Every few seconds, the stats go down, even if you do nothing.
5. **Have at least 3 actions** (like feed, play, and sleep) that the player can do with on-screen buttons or keys. Each action changes the stats.
6. **Show its mood.** Use at least **4 different images** of your pet (like happy, hungry, tired, and sad), and pick which one to show based on its stats.
7. **Have an ending.** If a stat stays at 0 too long, your pet runs away (or something else happens). Show a message, and let the player start over.

Your project folder should look like this:

```
pypet/
├── main.py      # the window and game loop
├── pet.py       # your Pet class
└── images/      # your pet's images
```

## Getting Started

1. **Plan your class on paper first.** Fill in a table like this one before you write any code. Show your plan to your instructor.

    | Attributes (what it has) | Methods (what it does) |
    | --- | --- |
    | `name` | `feed()` |
    | `hunger` | ... |
    | ... | ... |

    Think about which method decides which image to show, and which method makes time pass.

2. **Make your images.** Draw your pet in at least 4 moods with [Piskel](https://www.piskelapp.com/) (or another drawing tool). Make them all the same size, use a transparent background, and export them as `.png` files into your `images` folder. Your pet must be your own design.
3. **Install pygame.** Activate your virtual environment, then run `pip install pygame`.
4. **Open a window and show one image.** Get one of your pet images on the screen before you do anything else. See the [Pygame Notes](#Pi's-and-Python/Pygame-Notes).
5. **Write your `Pet` class and test it without pygame.** In a small test file, make a `Pet`, call its methods, and print its stats. Make sure no stat ever goes below 0 or above 100.
6. **Connect your pet to the window.** Make a `Pet` object in `main.py`. Draw the image that matches its mood, and draw its name and stats.
7. **Add the actions.** Make buttons or keys call your pet's methods.
8. **Make time pass.** Every few seconds, call the method that lowers the stats. Don't use `time.sleep()`, because it freezes the window.
9. **Add the ending and a way to start over.**

## Tips, Tricks, and Resources
- [Pygame Notes](#Pi's-and-Python/Pygame-Notes): windows, images, text, buttons, and timing
- [Objects Notes](#Pi's-and-Python/Objects-Notes): writing classes, attributes, and methods
- [Piskel](https://www.piskelapp.com/): free pixel art in your browser
- Your `Pet` class should **not** import pygame. It only keeps track of numbers. `main.py` does all the drawing. This makes your class easier to test.
- To make testing faster, have time pass every second while you build, then slow it down when you're done.
- Run your program from inside the `pypet` folder, or pygame won't find your `images` folder.
- Pygame opens a window, so use the Pi's desktop or VNC, not a plain SSH terminal.

## Extensions
1. **Save your pet.** When the game closes, save the pet's stats to a file. Load them when it starts again (see [File Reading and Writing Notes](#Pi's-and-Python/File-Reading-and-Writing-Notes)).
2. **Growing up.** Add an `age` attribute. Your pet changes from a baby to a teen to an adult, with new images for each stage.
3. **Different species.** Make a few subclasses of `Pet`, like `Cat` and `Dragon`, where each one gets hungry or tired at a different speed. Let the player choose one at the start.
4. **Animation.** Switch between two images every half second so your pet looks like it's moving.
5. **Sound effects** for eating, playing, and running away.
6. **Physical buttons.** Wire buttons to your Pi with `gpiozero` (like the [Digital Slot Machine Lab](#Pi's-and-Python/Digital-Slot-Machine-Lab)) and use them to care for your pet.
7. **A mini-game.** The play action opens a short game, and the pet's happiness goes up more if you win.

## Reflection Questions
1. What attributes and methods does your `Pet` class have? Why did you choose them?
2. How does your program decide which image to show? Walk through what happens when your pet goes from happy to hungry.
3. Why is it helpful to keep your `Pet` class separate from the pygame code in `main.py`?
4. How does your program make time pass without freezing the window?
5. If you made 3 pets at once, what would they share, and what would be different for each one?

<details>
<summary>Need help getting started? See sentence starters.</summary>

1. "My `Pet` class has the attributes ___ and the methods ___. I chose them because ___."
2. "My program picks an image by ___. When my pet gets hungry, ___."
3. "Keeping the class separate is helpful because ___."
4. "Time passes because every ___ seconds, my program ___."
5. "All 3 pets would share ___, but each one would have its own ___."

</details>

## How to Submit

Attach your GitHub repository to Google Classroom. Then, show your instructor your PyPet running in class. You will also need to answer the reflection questions.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
