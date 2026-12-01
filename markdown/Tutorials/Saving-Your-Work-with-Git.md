# Saving Your Work with Git

Saving your work to GitHub takes three steps: **add**, **commit**, and **push**. Run these from inside your project's folder.

## 1. See What Changed

```bash
git status
```

Red files have changes that haven't been added yet.

## 2. Add Your Changes

Pick which changes to save. A `.` adds every changed file.

```bash
git add .
```

To add just one file: `git add filename.py`

## 3. Commit Them

A **commit** is a saved snapshot of your project, with a message about what you did.

```bash
git commit -m "Add the score counter"
```

Write messages that say what changed, like `Fix the off-by-one error in the loop`, not `stuff`.

## 4. Push to GitHub

```bash
git push
```

The very first time you push a new repository, use:

```bash
git push -u origin main
```

After that, `git push` is enough.

## Getting Changes from GitHub

If you changed your code on another computer, or on GitHub itself, bring those changes down first:

```bash
git pull
```

## Quick Reference

| Command | What it does |
| ----------- | ----------- |
| `git status` | Shows what changed |
| `git add .` | Gets all your changes ready to commit |
| `git commit -m "message"` | Saves a snapshot with a message |
| `git push` | Sends your commits to GitHub |
| `git pull` | Gets new commits from GitHub |
| `git log --oneline` | Lists your past commits |
