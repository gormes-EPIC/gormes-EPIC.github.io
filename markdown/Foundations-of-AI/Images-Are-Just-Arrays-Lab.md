# Images Are Just Arrays Lab

![A photo of a mallard duck next to three copies of it showing only the red, green, and blue color channels](assets/fai/ducks_rgb.png)

## Objectives
1. Explain how a digital image is stored as an array of pixel values with a height, width, and color channels.
2. Crop and flip an image using array slicing.
3. Convert an image to grayscale with a weighted sum of its color channels, and invert it with $255 - \text{pixel}$.
4. Blur an image with a 3×3 averaging kernel written as a loop, and explain why blurring loses detail.
5. Compare an image's array shape and value range before and after each change.

> **Why this matters:** Every AI that works with images, from face unlock to self-driving cars, sees a photo as an array of numbers. The kernel loop you write here is the same idea a convolutional neural network uses to find edges and shapes.

## Vocabulary

| Vocabulary| Description |
| ----------- | ----------- |
| pixel | the smallest unit of a digital image; a single point of color |
| array | a grid of values stored in rows and columns; images are stored as arrays of pixel values |
| color channel | one layer of an image that stores a single color (red, green, or blue) for every pixel |
| shape | the size of an array in each dimension, written as `(height, width, channels)` for a color image |
| slicing | selecting part of an array using `arr[start:stop:step]` |
| grayscale | an image with one brightness value per pixel instead of three color values |
| kernel | a small grid of numbers (like 3×3) that slides over an image to make each new pixel from its neighbors |

## Your Task

> **Start here:** Download the <a href="assets/fai/Images-Are-Just-Arrays-Lab-Template.ipynb" download>Images Are Just Arrays Lab notebook template</a>. It walks you through each step below.

### Research Question

1. At the top of your notebook, write your research question: *"Can I make a grayscale, inverted, and blurred version of a photo using only array math?"*

### Data

2. **Install the libraries.** In the terminal, activate your virtual environment, then run:

    ```
    pip install numpy matplotlib pillow
    ```

    `pillow` is the package that gives you `PIL`, and `matplotlib` includes `matplotlib.pyplot`.

3. Save 2–3 of your own photos in the same folder as your notebook.

4. Load each photo as a NumPy array with Pillow: `np.array(Image.open(file_name).convert("RGB"))`. **Show** each photo with `matplotlib`. Print each array's **shape**, **smallest value**, and **largest value**. In a markdown cell, explain what the numbers mean.

### Build

Use only array math (slicing and arithmetic), not built-in image filters.

5. **Crop** a 100×100 square from the top right corner.

6. **Flip** the photo left to right, then upside down.

7. **Grayscale:** make each pixel $0.299R + 0.587G + 0.114B$. *Tip: show it with `plt.imshow(gray, cmap="gray")`.*

8. **Invert:** make each pixel $255 - \text{pixel}$.

9. **Blur:** write a loop that sets each pixel of your grayscale image to the average of the 3×3 square around it. You'll use this loop again in the Is It a Cat? Lab.

### Interpret

10. Make a markdown table with the shape, smallest value, and largest value of the original and each new version.

11. Make a **before-and-after grid**: one figure that shows a photo next to each of its new versions. *Tip: try `plt.subplots()`.*

12. At the end of your notebook, answer your research question in 150–300 words. Explain why the blur loses detail, and include at least one limitation.

## Extension (Optional)

Find the edges in your photo with the Sobel kernel below. Use your blur loop, but multiply by these numbers instead of averaging.

```
-1  0  1
-2  0  2
-1  0  1
```

## Tips, Tricks, and Resources

- [NumPy and Images Notes](#Foundations-of-AI/NumPy-and-Images-Notes): everything you need for this lab, plus common traps.
- [NumPy Indexing and Slicing](https://numpy.org/doc/stable/user/basics.indexing.html)
- [Pillow: Opening an image](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.open)
- [matplotlib Image Tutorial](https://matplotlib.org/stable/tutorials/images.html)
- Negative indexes count from the end of an array, and a step of `-1` reverses it.
- The blur loop is slow on big photos. Crop or shrink your photo first if it takes too long.

## Reflection Questions
1. How is a color image stored differently than a grayscale image?
2. How did grayscale and inverting change your image's shape and values?
3. Why does the blur lose detail?
4. What can't you do with simple array math that a photo editing app can?

## How to Submit

Attach your GitHub repository to Google Classroom. Then, show your instructor your notebook and your before-and-after grid. You will also need to answer the reflection questions.

## Rubric
- **20 points** - All required items are present.
- **0 points** - Task was not attempted to completion or student should reattempt.
