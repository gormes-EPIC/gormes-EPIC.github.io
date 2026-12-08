# Pygame Notes

**Pygame** is a Python library for making games and other programs that open a window, show images, and react to the keyboard and mouse. These notes walk you through building your first game, step by step. The **Reference** tab lists the functions you'll use most, for when you build your own.

## Vocabulary

| Vocabulary | Description |
| --- | --- |
| window | the screen your program draws on, also called the display |
| surface | anything you can draw on or draw with: the window, a loaded image, or rendered text |
| blit | copy one surface onto another at a position, like stamping an image onto the window |
| game loop | a `while` loop that runs many times per second: handle input, update, then draw |
| event | something that happened, like a key press, a mouse click, or closing the window |
| frame | one trip through the game loop, ending with one new picture on the screen |
| FPS | frames per second: how many times the game loop runs each second |
| `Rect` | a rectangle with a position and size, used to place things and check clicks and collisions |

<tabs>
<tab title="Build a Game">

## Build Star Catcher

You'll build **Star Catcher**: stars fall from the sky, and you slide a paddle left and right to catch them. Miss 3 and the game is over.

Each step adds a little code. **Run your game after every step** so you know each piece works before you add the next one.

### Step 1: Set Up Your Project

1. Make a folder called `star-catcher` and open it in VS Code.
2. Create and activate a virtual environment, then install pygame:

    ```
    pip install pygame
    ```

3. Create a file called `star_catcher.py`.

Pygame opens a window, so run your game on the Pi's desktop or over VNC, not in a plain SSH terminal.

### Step 2: Open a Window

Every pygame program starts the same way: start pygame, then open a window.

```python
import random
import pygame

# --- Set up ---
pygame.init()
WIDTH, HEIGHT = 480, 640
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Star Catcher")
clock = pygame.time.Clock()
```

Run it. A window flashes open and closes right away. That's because the program reaches the end and stops. To keep it open, you need a **game loop**.

### Step 3: Add the Game Loop

A game loop runs about 60 times a second. Each time through, it does three things, always in this order:

1. **Handle events:** check what the player did, like pressing a key or closing the window.
2. **Update:** move things and check the rules.
3. **Draw:** paint the new picture on the screen.

Add this under your setup code:

```python
# --- Game loop ---
running = True
while running:
    # 1. Handle events
    for event in pygame.event.get():
        if event.type == pygame.QUIT:      # the window's X button
            running = False

    # 2. Update (nothing yet)

    # 3. Draw
    screen.fill((15, 20, 45))              # dark blue background
    pygame.display.flip()                  # show the new picture
    clock.tick(60)                         # 60 frames per second

pygame.quit()
```

Run it. Now you get a dark blue window that stays open until you click its X.

- `screen.fill()` paints over the whole window. Colors are `(red, green, blue)`, each from 0 to 255.
- Nothing you draw shows up until `pygame.display.flip()`.

### Step 4: Draw the Paddle

A `Rect` is a rectangle with a position and a size: `pygame.Rect(x, y, width, height)`. Remember, **(0, 0) is the top left** of the window, and `y` grows **down**.

Add the paddle to your setup code, **above** the game loop:

```python
player = pygame.Rect(200, 580, 80, 20)
```

Then draw it in the **Draw** part, after `screen.fill()`:

```python
    pygame.draw.rect(screen, (70, 130, 220), player, border_radius=6)
```

Run it. You should see a blue paddle near the bottom.

**Order matters when drawing.** If you draw the paddle *before* `screen.fill()`, the fill paints right over it.

### Step 5: Move the Paddle

`pygame.key.get_pressed()` tells you which keys are being held down right now. Add this to the **Update** part:

```python
    keys = pygame.key.get_pressed()
    if keys[pygame.K_LEFT]:
        player.x -= 7
    if keys[pygame.K_RIGHT]:
        player.x += 7
    player.clamp_ip(screen.get_rect())     # keep the paddle on the screen
```

Run it and use the arrow keys. Try deleting the `clamp_ip` line to see what it does, then put it back.

**Why does it move smoothly?** The loop runs 60 times a second, so holding a key moves the paddle 7 pixels, 60 times every second.

### Step 6: Make a Star Fall

The star is a `Rect` too. It needs to start at a random spot above the screen, so write a function that does that. Add this to your setup code, under the paddle:

```python
star = pygame.Rect(0, 0, 30, 30)


def reset_star():
    star.x = random.randint(0, WIDTH - star.width)
    star.y = -star.height                  # just above the top of the screen


reset_star()
star_speed = 4
```

In the **Update** part, move the star down each frame. If it falls off the bottom, send it back to the top:

```python
    star.y += star_speed

    if star.top > HEIGHT:
        reset_star()
```

In the **Draw** part, draw it as a yellow circle in the center of its `Rect`:

```python
    pygame.draw.circle(screen, (255, 210, 60), star.center, 15)
```

Run it. Stars should fall over and over, each at a new random spot.

### Step 7: Catch the Star

`colliderect()` is `True` when two rectangles overlap. That's how you know the paddle caught the star.

Add a score to your setup code:

```python
score = 0
```

In the **Update** part, change your `if` so it checks for a catch first:

```python
    if star.colliderect(player):
        score += 1
        reset_star()
    elif star.top > HEIGHT:
        reset_star()
```

Run it. Caught stars should vanish and start over at the top. But you can't see your score yet.

### Step 8: Show the Score

Showing text takes two steps: **render** the words into an image, then **blit** (draw) that image onto the screen.

Make a font in your setup code. Making a font is slow, so do it once, before the loop:

```python
font = pygame.font.SysFont("arial", 28)
```

In the **Draw** part, render and draw the score:

```python
    score_text = font.render(f"Score: {score}", True, (255, 255, 255))
    screen.blit(score_text, (10, 10))
```

Run it. The score sits in the top left and goes up with every catch.

### Step 9: Misses and Game Over

Now give the game an ending. Add two more variables to your setup code:

```python
misses = 0
game_over = False
```

In the **Update** part, count a miss when a star falls off the bottom. After 3, the game is over:

```python
    elif star.top > HEIGHT:
        misses += 1
        reset_star()
        if misses == 3:
            game_over = True
```

When the game is over, nothing should move. Put **all** of your Update code inside an `if`, and indent it one more level:

```python
    # 2. Update
    if not game_over:
        keys = pygame.key.get_pressed()
        # ... the rest of your update code, indented ...
```

Show the misses with the score, and a message when the game ends. In the **Draw** part:

```python
    score_text = font.render(f"Score: {score}   Misses: {misses}/3", True, (255, 255, 255))
    screen.blit(score_text, (10, 10))

    if game_over:
        message = font.render("Game Over! Press R to play again", True, (255, 255, 255))
        screen.blit(message, message.get_rect(center=(WIDTH // 2, HEIGHT // 2)))
```

`get_rect(center=...)` makes a rectangle the size of the text, centered on that point. It's an easy way to center anything.

### Step 10: Play Again

Pressing a key once is an **event**. In the **Handle events** part, add an `elif` that restarts the game when the player presses R:

```python
        elif event.type == pygame.KEYDOWN and event.key == pygame.K_r and game_over:
            score = 0
            misses = 0
            star_speed = 4
            reset_star()
            game_over = False
```

**Why use an event here, but `get_pressed()` for moving?** An event happens **once** per key press, which is right for "restart." `get_pressed()` is true the **whole time** a key is held, which is right for sliding the paddle.

### Step 11: Speed It Up

A game that never gets harder gets boring. Make the stars fall faster every 5 catches. In the **Update** part, inside your catch `if`:

```python
    if star.colliderect(player):
        score += 1
        if score % 5 == 0:
            star_speed += 1
        reset_star()
```

`score % 5 == 0` is true when the score is 5, 10, 15, and so on.

**You built a game!** Compare your code to the finished version below if something isn't working.

<details>
<summary>The finished Star Catcher</summary>

```python
import random
import pygame

# --- Set up ---
pygame.init()
WIDTH, HEIGHT = 480, 640
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Star Catcher")
clock = pygame.time.Clock()
font = pygame.font.SysFont("arial", 28)

player = pygame.Rect(200, 580, 80, 20)
star = pygame.Rect(0, 0, 30, 30)


def reset_star():
    star.x = random.randint(0, WIDTH - star.width)
    star.y = -star.height


reset_star()
star_speed = 4
score = 0
misses = 0
game_over = False

# --- Game loop ---
running = True
while running:
    # 1. Handle events
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        elif event.type == pygame.KEYDOWN and event.key == pygame.K_r and game_over:
            score = 0
            misses = 0
            star_speed = 4
            reset_star()
            game_over = False

    # 2. Update
    if not game_over:
        keys = pygame.key.get_pressed()
        if keys[pygame.K_LEFT]:
            player.x -= 7
        if keys[pygame.K_RIGHT]:
            player.x += 7
        player.clamp_ip(screen.get_rect())

        star.y += star_speed

        if star.colliderect(player):
            score += 1
            if score % 5 == 0:
                star_speed += 1
            reset_star()
        elif star.top > HEIGHT:
            misses += 1
            reset_star()
            if misses == 3:
                game_over = True

    # 3. Draw
    screen.fill((15, 20, 45))
    pygame.draw.rect(screen, (70, 130, 220), player, border_radius=6)
    pygame.draw.circle(screen, (255, 210, 60), star.center, 15)

    score_text = font.render(f"Score: {score}   Misses: {misses}/3", True, (255, 255, 255))
    screen.blit(score_text, (10, 10))

    if game_over:
        message = font.render("Game Over! Press R to play again", True, (255, 255, 255))
        screen.blit(message, message.get_rect(center=(WIDTH // 2, HEIGHT // 2)))

    pygame.display.flip()
    clock.tick(60)

pygame.quit()
```

</details>

### Step 12 (Optional): Use Images Instead of Shapes

Draw a paddle and a star in [Piskel](https://www.piskelapp.com/), and save them as `paddle.png` and `star.png` in an `images` folder next to your game.

Load them in your setup code, after `pygame.display.set_mode()`, and shrink them to the size of their rectangles:

```python
paddle_image = pygame.image.load("images/paddle.png").convert_alpha()
paddle_image = pygame.transform.scale(paddle_image, (player.width, player.height))
star_image = pygame.image.load("images/star.png").convert_alpha()
star_image = pygame.transform.scale(star_image, (star.width, star.height))
```

Then, in the **Draw** part, replace the two `pygame.draw` lines with:

```python
    screen.blit(paddle_image, player)
    screen.blit(star_image, star)
```

The `Rect`s still do all the moving and catching. The images just ride along on top.

## Challenges

Try these on your own. The **Reference** tab has the functions you'll need.

1. **Bad stars:** add a red star that ends the game if you catch it.
2. **High score:** keep the best score while the game is running, and show it on the screen.
3. **Lives:** draw 3 hearts in the corner, and remove one with each miss.
4. **Sound:** play a sound effect on every catch.
5. **More stars:** keep a list of star `Rect`s so several fall at once.

</tab>
<tab title="Reference">

## The Coordinate System

The window is a grid of pixels. **(0, 0) is the top left corner.** `x` grows to the right, and `y` grows **down**, not up.

Here's a window 400 pixels wide and 300 tall:

<img src="/assets/rpp/pygame-coordinates.svg" alt="A 400 by 300 window. The top left corner is (0, 0), the top right is (400, 0), the bottom left is (0, 300), the bottom right is (400, 300), and the center is (200, 150). x grows to the right and y grows down.">

Colors are `(red, green, blue)` tuples, each from 0 to 255. `(0, 0, 0)` is black, `(255, 255, 255)` is white, and `(255, 0, 0)` is red.

## A Complete Program

Every pygame program has the same shape: **set up**, then a **game loop** that handles events, updates, and draws. This one shows an image you can move with the arrow keys.

```python
import pygame

# --- Set up ---
pygame.init()
screen = pygame.display.set_mode((400, 300))     # width, height
pygame.display.set_caption("My First Window")
clock = pygame.time.Clock()

image = pygame.image.load("images/star.png").convert_alpha()
x, y = 180, 130

# --- Game loop ---
running = True
while running:
    # 1. Handle events
    for event in pygame.event.get():
        if event.type == pygame.QUIT:      # the window's X button
            running = False

    # 2. Update
    keys = pygame.key.get_pressed()
    if keys[pygame.K_LEFT]:
        x -= 3
    if keys[pygame.K_RIGHT]:
        x += 3

    # 3. Draw
    screen.fill((30, 30, 60))              # clear the screen first
    screen.blit(image, (x, y))
    pygame.display.flip()                  # show the new frame

    clock.tick(60)                         # at most 60 frames per second

pygame.quit()
```

**Order matters when drawing.** Fill the background first, then draw from back to front. Whatever you draw last ends up on top.

---

## Setting Up

| Function | What it does |
| --- | --- |
| `pygame.init()` | Starts pygame. Call it once, at the top |
| `pygame.display.set_mode((w, h))` | Opens a window `w` pixels wide and `h` tall, and returns it as a surface |
| `pygame.display.set_caption("Title")` | Sets the text in the window's title bar |
| `pygame.time.Clock()` | Makes a clock that controls the game's speed |
| `pygame.quit()` | Closes pygame. Call it once, after the loop ends |

## Images

| Function | What it does |
| --- | --- |
| `pygame.image.load("file.png")` | Loads an image file as a surface |
| `.convert_alpha()` | Makes the image draw faster and keeps its transparent parts. Add it to every `load` |
| `screen.blit(image, (x, y))` | Draws `image` with its **top left corner** at `(x, y)` |
| `pygame.transform.scale(image, (w, h))` | Returns a resized copy |
| `pygame.transform.scale_by(image, 2)` | Returns a copy twice as big |
| `pygame.transform.flip(image, True, False)` | Returns a copy flipped left to right (the second `True` flips it upside down) |
| `pygame.transform.rotate(image, 90)` | Returns a copy turned 90° counterclockwise |
| `image.get_width()`, `image.get_height()` | The image's size in pixels |

**Load images once, before the loop.** Loading inside the loop reads the file 60 times a second and slows everything down.

The `transform` functions return a **new** image and leave the original alone, so save the result:

```python
big_cat = pygame.transform.scale_by(cat, 3)
```

**Pixel art tip:** `scale` blurs small pixel art a little. For crisp pixels, make your art the size you want, or scale by a whole number with `scale_by`.

## Shapes and Colors

| Function | What it does |
| --- | --- |
| `screen.fill(color)` | Fills the whole window with one color |
| `pygame.draw.rect(screen, color, (x, y, w, h))` | Draws a filled rectangle |
| `pygame.draw.rect(screen, color, (x, y, w, h), 2)` | Draws only the outline, 2 pixels thick |
| `pygame.draw.rect(screen, color, rect, border_radius=8)` | Draws a rectangle with rounded corners |
| `pygame.draw.circle(screen, color, (x, y), radius)` | Draws a circle centered at `(x, y)` |
| `pygame.draw.line(screen, color, (x1, y1), (x2, y2), width)` | Draws a line |

**Example:** a bar that shows a number from 0 to 100, like a health bar:

```python
value = 70
pygame.draw.rect(screen, (80, 80, 80), (20, 20, 200, 20))           # gray background
pygame.draw.rect(screen, (0, 200, 0), (20, 20, value * 2, 20))      # green part: 70% of 200
```

## Text

Text is a two-step process: **render** the words into an image, then **blit** that image.

| Function | What it does |
| --- | --- |
| `pygame.font.SysFont("arial", 24)` | Makes a font, 24 pixels tall. Do this once, before the loop |
| `pygame.font.Font("myfont.ttf", 24)` | Uses a font file instead |
| `font.render("Hello", True, color)` | Turns text into an image. `True` smooths the edges |

```python
font = pygame.font.SysFont("arial", 24)

# inside the loop:
label = font.render(f"Score: {score}", True, (255, 255, 255))
screen.blit(label, (10, 10))
```

---

## Events: Keyboard, Mouse, and Quitting

`pygame.event.get()` returns a list of everything that happened since the last frame. Loop through it once per frame and check each event's `type`.

| Event type | When it happens | Useful attributes |
| --- | --- | --- |
| `pygame.QUIT` | The window's X button is clicked | |
| `pygame.KEYDOWN` | A key is pressed | `event.key`, like `pygame.K_SPACE` |
| `pygame.KEYUP` | A key is let go | `event.key` |
| `pygame.MOUSEBUTTONDOWN` | A mouse button is clicked | `event.pos` (x, y), `event.button` (1 = left, 3 = right) |
| `pygame.MOUSEMOTION` | The mouse moves | `event.pos` |

```python
for event in pygame.event.get():
    if event.type == pygame.QUIT:
        running = False
    elif event.type == pygame.KEYDOWN and event.key == pygame.K_SPACE:
        print("Space pressed")
    elif event.type == pygame.MOUSEBUTTONDOWN:
        print("Clicked at", event.pos)
```

Some key names: `pygame.K_a` to `pygame.K_z`, `pygame.K_1`, `pygame.K_SPACE`, `pygame.K_RETURN` (Enter), `pygame.K_ESCAPE`, and `pygame.K_UP`, `K_DOWN`, `K_LEFT`, `K_RIGHT`.

### Events vs. `get_pressed()`

| Use | When you want | Example |
| --- | --- | --- |
| `KEYDOWN` event | Something to happen **once** per press | Jump, feed the pet, open a menu |
| `pygame.key.get_pressed()` | Something to keep happening **while a key is held** | Walking, steering |

## Rects: Placing, Clicking, and Colliding

A `Rect` stores `x`, `y`, `width`, and `height`. It has handy positions built in, like `.center`, `.top`, `.bottom`, `.left`, and `.right`.

| Code | What it does |
| --- | --- |
| `pygame.Rect(x, y, w, h)` | Makes a rectangle |
| `image.get_rect(center=(200, 150))` | Makes a rectangle the size of the image, centered at (200, 150) |
| `rect.collidepoint(event.pos)` | `True` if a point (like a click) is inside the rectangle |
| `rect.colliderect(other_rect)` | `True` if two rectangles overlap |
| `rect.move_ip(dx, dy)` | Moves the rectangle by `dx`, `dy` |

**Centering an image:**

```python
cat_rect = cat.get_rect(center=(200, 150))
screen.blit(cat, cat_rect)          # blit accepts a Rect as the position
```

**Making a clickable button:**

```python
button = pygame.Rect(150, 230, 100, 40)

# in the event loop:
if event.type == pygame.MOUSEBUTTONDOWN and button.collidepoint(event.pos):
    print("Button clicked!")

# when drawing:
pygame.draw.rect(screen, (70, 130, 220), button, border_radius=8)
```

---

## Time

| Function | What it does |
| --- | --- |
| `clock.tick(60)` | Waits so the loop runs at most 60 times a second. Call it once per frame |
| `pygame.time.get_ticks()` | Milliseconds since `pygame.init()`. 1000 milliseconds = 1 second |
| `pygame.time.set_timer(event_type, 3000)` | Adds a custom event to the event list every 3 seconds |

**Doing something every few seconds**, without stopping the game:

```python
last_time = pygame.time.get_ticks()

# inside the loop:
now = pygame.time.get_ticks()
if now - last_time >= 3000:      # 3 seconds have passed
    print("Three seconds!")
    last_time = now
```

**Don't use `time.sleep()` in a game loop.** It freezes the whole window, so it can't redraw or notice clicks while it waits.

## Sound

| Function | What it does |
| --- | --- |
| `pygame.mixer.Sound("beep.wav")` | Loads a sound effect. Do this once, before the loop |
| `sound.play()` | Plays it |
| `pygame.mixer.music.load("song.mp3")` then `pygame.mixer.music.play(-1)` | Plays background music on repeat (`-1` = forever) |

`.wav` and `.ogg` files work best for sound effects.

---

## Common Errors

| Error | What it usually means |
| --- | --- |
| `ModuleNotFoundError: No module named 'pygame'` | Pygame isn't installed, or your virtual environment isn't active |
| `FileNotFoundError: No file 'images/cat.png' found` | The path is wrong, or you ran the program from a different folder. Run it from the folder with your `.py` file |
| `pygame.error: video system not initialized` | You called a pygame function before `pygame.init()` or after `pygame.quit()` |
| The window opens and closes right away | There's no game loop, or `running` starts as `False` |
| The window freezes or says "Not Responding" | The loop isn't calling `pygame.event.get()`, or something is calling `time.sleep()` |
| Your image leaves a trail as it moves | You forgot `screen.fill(...)` at the start of drawing |
| Nothing shows up | You forgot `pygame.display.flip()` at the end of drawing |

## Learn More

- [Pygame documentation](https://www.pygame.org/docs/): every function, with examples
- [Piskel](https://www.piskelapp.com/): a free website for drawing pixel art and saving it as a PNG

</tab>
</tabs>
