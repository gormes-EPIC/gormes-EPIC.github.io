# NumPy and Images Notes

<tabs>
<tab title="Grade Level">

## What is NumPy?

**NumPy** is a Python library for grids of numbers, called **arrays**. A photo is just a big array: one number (or three) for every pixel. Two other libraries help: **Pillow** opens image files, and **matplotlib** draws arrays as pictures.

> Create a new `ipynb` file to follow along with these notes. If a library is missing, activate your virtual environment and run `pip install numpy pillow matplotlib`.

## Vocabulary

| Vocabulary | Description |
| ----------- | ----------- |
| array | a grid of numbers that all have the same type |
| shape | the size of an array in each direction, like `(rows, columns)` or `(height, width, channels)` |
| index | the position of a value; counting starts at 0 |
| slice | a piece of an array, chosen with `start:stop:step` |
| dtype | the type of number an array stores, like `uint8` or `float64` |
| `uint8` | whole numbers from 0 to 255; the type most photos use |

## Example Data

Most examples below use this tiny grayscale "image." Each number is one pixel's brightness.

```python
import numpy as np

tiny = np.array([[ 10,  20,  30,  40],
                 [ 50,  60,  70,  80],
                 [ 90, 100, 110, 120]], dtype=np.uint8)
```

## Loading a Photo

```python
from PIL import Image

photo = np.array(Image.open("dog.jpg").convert("RGB"))
```

`.convert("RGB")` makes sure every photo has exactly 3 color channels (red, green, blue), even if the file is a `.png` or black and white.

## Looking Around

| What you want | Code | Result for `tiny` |
| --- | --- | --- |
| Rows and columns | `tiny.shape` | `(3, 4)` |
| Number type | `tiny.dtype` | `uint8` |
| Smallest value | `tiny.min()` | `10` |
| Largest value | `tiny.max()` | `120` |
| Average value | `tiny.mean()` | `65.0` |

A color photo has a third number in its shape: `(height, width, 3)`. **Rows come first**, so height comes before width.

## Indexing and Slicing

Use `[row, column]`. Counting starts at 0, and negative numbers count from the end.

| What you want | Code | Result |
| --- | --- | --- |
| One pixel | `tiny[1, 2]` | `70` |
| Bottom-right pixel | `tiny[-1, -1]` | `120` |
| A whole row | `tiny[0]` | `[10 20 30 40]` |
| A whole column | `tiny[:, 1]` | `[20 60 100]` |
| A block (rows 0–1, columns 1–2) | `tiny[0:2, 1:3]` | `[[20 30] [60 70]]` |

In `start:stop`, the stop is **not included**. Leave out a number to go to the edge: `tiny[:2]` is the first 2 rows.

A third number is the **step**. A step of `-1` walks backward:

```python
tiny[:, ::-1]   # every row, columns in reverse order
```

```
[[ 40  30  20  10]
 [ 80  70  60  50]
 [120 110 100  90]]
```

For a color photo, add a third index for the channel. `photo[:, :, 0]` is the red channel: a 2-D array of every pixel's red value.

## Math on Whole Arrays

Math on an array happens to **every value at once**. No loop needed.

```python
tiny * 2
```

```
[[ 20  40  60  80]
 [100 120 140 160]
 [180 200 220 240]]
```

You can also do math between two arrays of the same shape, like `a + b`. Each value is paired with the value in the same spot.

## Looping Over Every Pixel

Sometimes you need a loop. Make an empty array first, then fill it in one pixel at a time.

```python
result = np.zeros_like(tiny, dtype=float)   # same shape as tiny, all zeros

rows, cols = tiny.shape
for r in range(rows):
    for c in range(cols):
        result[r, c] = tiny[r, c] / 10
```

`.mean()` also works on a slice. `tiny[0:2, 1:3].mean()` averages that 2×2 block: `45.0`.

## Showing Images

```python
import matplotlib.pyplot as plt

plt.imshow(photo)                                # a color photo
plt.imshow(tiny, cmap="gray", vmin=0, vmax=255)  # a grayscale array
plt.axis("off")
plt.show()
```

To show several images side by side in one figure:

```python
fig, axs = plt.subplots(1, 3, figsize=(12, 4))   # 1 row, 3 columns
axs[0].imshow(photo)
axs[0].set_title("Original")
axs[0].axis("off")
# ...fill in axs[1] and axs[2] the same way
plt.show()
```

## Watch Out

**`uint8` wraps around.** It can only hold 0 to 255. Go past 255 and it starts over at 0:

```python
tiny + 200
```

```
[[210 220 230 240]
 [250   4  14  24]
 [ 34  44  54  64]]
```

`60 + 200` should be 260, but you get **4**. Convert to decimals first with `.astype(float)`, then do your math.

**`imshow` stretches grayscale images.** With `cmap="gray"`, it makes each image's own smallest value black and largest value white. Two images with different brightness can look the same. Add `vmin=0, vmax=255` so every image uses the same scale.

**Color decimals must be 0 to 1.** `imshow` expects a color image made of decimals to be between 0 and 1. If your values are 0 to 255, convert back with `.astype(np.uint8)` before showing it.

**A slice is not a copy.** Changing a slice changes the original array too. Use `.copy()` to get a separate array:

```python
part = tiny[0:2, 0:2]
part[0, 0] = 0      # tiny[0, 0] is now 0 too!

safe = tiny[0:2, 0:2].copy()   # changing safe leaves tiny alone
```

</tab>
<tab title="Explain It Like I'm 10">

## What is NumPy?

A photo is really a giant grid of numbers. Each little square, called a **pixel**, has a number for how bright it is. Color pixels have three numbers: red, green, and blue. **NumPy** lets Python work with those grids.

## Opening a Photo

```python
import numpy as np
from PIL import Image

photo = np.array(Image.open("dog.jpg").convert("RGB"))
photo.shape   # (height, width, 3)
```

## Finding a Pixel

Think of the grid like seats in a movie theater: row first, then seat number. Counting starts at 0.

| I want… | Code |
| --- | --- |
| the pixel in row 1, seat 2 | `tiny[1, 2]` |
| the last pixel | `tiny[-1, -1]` |
| a whole row | `tiny[0]` |
| a rectangle of pixels | `tiny[0:2, 1:3]` |
| the row backward | `tiny[0, ::-1]` |

## Changing Every Pixel

`tiny * 2` doubles **every** number in the grid at once. No loop needed!

## Watch Out

Photo numbers only go from 0 to 255, like a car's odometer that rolls back to 0. `250 + 10` becomes **4**, not 260. Use `.astype(float)` first so the numbers can get bigger.

</tab>
<tab title="Just the Highlights">

## Key Ideas

- A photo is an array with shape `(height, width, 3)`. Rows come first.
- Load it with `np.array(Image.open("file.jpg").convert("RGB"))`.
- Math on an array changes every value at once.
- Photos use `uint8` (0 to 255), which wraps around past 255.

## Cheat Sheet

| Task | Code |
| --- | --- |
| Shape, type | `a.shape`, `a.dtype` |
| Smallest, largest, average | `a.min()`, `a.max()`, `a.mean()` |
| One value | `a[row, col]` or `a[row, col, channel]` |
| A block | `a[r1:r2, c1:c2]` |
| Last row or column | `a[-1]`, `a[:, -1]` |
| Reverse rows or columns | `a[::-1]`, `a[:, ::-1]` |
| One color channel | `a[:, :, 0]` (red), `1` (green), `2` (blue) |
| Empty array, same shape | `np.zeros_like(a, dtype=float)` |
| Change type | `a.astype(float)`, `a.astype(np.uint8)` |
| Separate copy | `a.copy()` |
| Show color | `plt.imshow(a)` |
| Show grayscale | `plt.imshow(a, cmap="gray", vmin=0, vmax=255)` |
| Grid of images | `fig, axs = plt.subplots(rows, cols)` |

## Watch Out

- `uint8` wraps: `250 + 10` is `4`. Use `.astype(float)` before math.
- Add `vmin=0, vmax=255` to grayscale `imshow`, or it stretches each image.
- Color decimals must be 0 to 1 to show correctly.
- A slice changes the original. Use `.copy()`.

</tab>
</tabs>

## Practice

Use this array to answer the questions.

```python
p = np.array([[5, 3, 8],
              [1, 9, 2],
              [7, 4, 6]], dtype=np.uint8)
```

### Exercise 1

What are `p.shape`, `p.min()`, and `p.max()`?

<details>
<summary>Click here to view the answer</summary>

`(3, 3)`, `1`, and `9`. It has 3 rows and 3 columns.

</details>

### Exercise 2

Get the bottom-right 2×2 block of `p`, with its columns in reverse order.

<details>
<summary>Click here to view the answer</summary>

```python
p[1:, 1:][:, ::-1]
```

```
[[2 9]
 [6 4]]
```

`p[1:, 1:]` keeps rows 1–2 and columns 1–2: `[[9 2] [4 6]]`. Then `[:, ::-1]` reverses the columns.

</details>

### Exercise 3

What does `np.array([200, 100], dtype=np.uint8) + 100` give? How do you get `[300 200]` instead?

<details>
<summary>Click here to view the answer</summary>

It gives `[44 200]`. `200 + 100 = 300` is past 255, so it wraps around to `300 - 256 = 44`.

To get `[300 200]`, convert first:

```python
np.array([200, 100], dtype=np.uint8).astype(int) + 100
```

</details>
