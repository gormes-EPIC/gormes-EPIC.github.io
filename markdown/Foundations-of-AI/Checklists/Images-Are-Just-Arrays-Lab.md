# Images Are Just Arrays: Checklist

> **The goal:** make a grayscale, inverted, and blurred version of your own photo using only array math, then show what changed.

## Step 1: Get Set Up

- [ ] Download the <a href="assets/fai/Images-Are-Just-Arrays-Lab-Template.ipynb" download>Images Are Just Arrays Lab notebook template</a>
- [ ] Save 2–3 of your own photos in the same folder as the notebook
- [ ] Activate your virtual environment
- [ ] Install the libraries in the terminal: `pip install numpy matplotlib pillow`
- [ ] Write your research question at the top of your notebook

## Step 2: Load Your Photos

- [ ] Load each photo as a NumPy array with Pillow
- [ ] Show each photo with `matplotlib`
- [ ] Print each array's shape, smallest value, and largest value
- [ ] In a markdown cell, explain what those numbers mean

<details>
<summary>Stuck? I get "No module named PIL" or "No module named matplotlib".</summary>

- Check that your virtual environment is active, then run the `pip install` line again.
- Install `pillow`, not `PIL`. Pillow is the package you install, and `PIL` is the name you import.
- Make sure VS Code is using your virtual environment as the notebook's kernel (top right of the notebook).

</details>

<details>
<summary>Stuck? My photo won't load.</summary>

- Check that the photo is in the same folder as your notebook.
- Check the spelling of the file name, including `.jpg` or `.png`.
- Use `.convert("RGB")` so every photo has exactly 3 color channels.

</details>

## Step 3: Crop and Flip

- [ ] Crop a 100×100 square from the top right corner
- [ ] Flip the photo left to right
- [ ] Flip the photo upside down

*Use only slicing and arithmetic in Steps 3–5, not built-in image filters.*

<details>
<summary>Stuck? Slicing hints.</summary>

- The shape is `(height, width, channels)`, so rows come first.
- Negative indexes count from the end of an array.
- A step of `-1` reverses an array.

</details>

## Step 4: Grayscale and Invert

- [ ] Make a grayscale version where each pixel is $0.299R + 0.587G + 0.114B$
- [ ] Display it in gray, not in color
- [ ] Make an inverted version where each pixel is $255 - \text{pixel}$

<details>
<summary>Stuck? My grayscale image looks green or purple.</summary>

`plt.imshow()` colors a one-channel image with its own color map. Tell it to use gray.

</details>

## Step 5: Blur ✋

- [ ] Write a loop that sets each pixel of your grayscale image to the average of the 3×3 square around it
- [ ] Decide what to do with the pixels on the edges
- [ ] Display your blurred image
- [ ] Show your instructor your blur loop

<details>
<summary>Stuck? My loop takes forever.</summary>

The loop visits every pixel, so big photos are slow. Crop or shrink your photo first, then try again.

</details>

## Step 6: Compare the Numbers

- [ ] Fill in the table with the shape, smallest value, and largest value of the original and each new version
- [ ] Make a before-and-after grid: one figure with a photo next to each of its new versions

## Step 7: Answer Your Research Question

- [ ] Answer your research question in 150–300 words
- [ ] Explain why the blur loses detail
- [ ] Include at least one limitation
- [ ] Answer the reflection questions:
    - [ ] How is a color image stored differently than a grayscale image?
    - [ ] How did grayscale and inverting change your image's shape and values?
    - [ ] Why does the blur lose detail?
    - [ ] What can't you do with simple array math that a photo editing app can?

## Step 8: Submit

- [ ] Push your notebook to a GitHub repository
- [ ] Attach the repository to Google Classroom
- [ ] Show your instructor your notebook and your before-and-after grid

## Extensions (Optional)

- [ ] Find the edges in your photo with the Sobel kernel from the lab
