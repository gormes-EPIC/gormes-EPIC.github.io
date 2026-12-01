# Git Branches and Merging

A **branch** is a separate line of work. You can build a new feature on its own branch without changing `main`, then **merge** it in when it's ready.

## Make a New Branch

This makes a branch called `add-menu` and switches to it:

```bash
git checkout -b add-menu
```

Now commit like normal. Your commits go on `add-menu`, not `main`.

## Switch Between Branches

```bash
git checkout main
```

Commit your changes before you switch, or Git may stop you. To see every branch (the current one has a `*`):

```bash
git branch
```

## Merge a Branch into main

Switch to `main`, then merge your branch in:

```bash
git checkout main
git merge add-menu
```

## Fixing a Merge Conflict

If both branches changed the same lines, Git can't decide which to keep. It marks the spot in the file:

```
<<<<<<< HEAD
print("Welcome!")
=======
print("Hello there!")
>>>>>>> add-menu
```

The top part is `main`'s version, and the bottom part is your branch's. To fix it:

1. Edit the file so it has the code you want, and delete the `<<<<<<<`, `=======`, and `>>>>>>>` lines.
2. Add and commit the fixed file:

```bash
git add .
git commit -m "Merge add-menu"
```

## Push a Branch to GitHub

```bash
git push -u origin add-menu
```

## Delete a Branch When You're Done

After it's merged:

```bash
git branch -d add-menu
```
