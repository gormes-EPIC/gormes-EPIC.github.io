# VS Code Basics

**Visual Studio Code** (VS Code) is the code editor we use in class. This tutorial shows you how to open a project, run your code, and use the shortcuts that save the most time.

## 1. Open a Folder, Not a File

Always open your whole **project folder**. Then VS Code can see all your files, and the terminal starts in the right place.

- Go to **File → Open Folder...** and pick your project folder.
- Or, from a terminal that's already in your project folder, type:

```bash
code .
```

The `.` means "this folder."

## 2. Know the Parts of the Window

| Part | Where | What it's for |
| --- | --- | --- |
| **Explorer** | Left side (top icon) | Your project's files and folders |
| **Editor** | Middle | Where you write code. Each file opens in a tab |
| **Terminal** | Bottom | Run commands like `python3`, `git`, and `javac` |
| **Status bar** | Very bottom | Shows your Python version, Git branch, and errors |

Open the terminal with **Terminal → New Terminal**, or press `` Ctrl+` `` (the key above Tab).

## 3. Install the Extension for Your Language

Click the **Extensions** icon on the left (four squares) and search for:

| Class | Extension |
| --- | --- |
| Python classes | **Python** (by Microsoft) |
| Data Structures (Java) | **Extension Pack for Java** (by Microsoft) |

These add colors, error underlines, autocomplete, a Run button, and the debugger.

> **Python: using a virtual environment?** Press `Ctrl+Shift+P`, type **Python: Select Interpreter**, and pick the one in your `venv` folder. See [Setting Up a Python Virtual Environment](#Tutorials/Setting-Up-a-Python-Virtual-Environment).

## 4. Run Your Code

- Click the **▷ Run** button in the top right of the editor, or
- Type the command in the terminal yourself:

```bash
python3 my_program.py
```

```bash
javac Main.java
java Main
```

## 5. Save Time with Shortcuts

On a Mac, use `Cmd` instead of `Ctrl` and `Option` instead of `Alt`.

| Shortcut | What it does |
| --- | --- |
| `Ctrl+S` | Save the file |
| `` Ctrl+` `` | Show or hide the terminal |
| `Ctrl+P` | Open a file by typing part of its name |
| `Ctrl+Shift+P` | **Command Palette**: search for any VS Code command |
| `Ctrl+/` | Comment or uncomment the selected lines |
| `Alt+↑` / `Alt+↓` | Move the current line up or down |
| `Shift+Alt+↓` | Copy the current line below itself |
| `Ctrl+D` | Select the next copy of the selected word (to edit them all at once) |
| `F2` | Rename a variable or function everywhere it's used |
| `Ctrl+F` | Find in this file |
| `Ctrl+Shift+F` | Find in every file in the project |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Undo / redo |

## 6. Read the Squiggly Lines

- **Red underline:** an error. Your code probably won't run.
- **Yellow underline:** a warning. It might still run, but check it.

Hover over the underline to see the message. The **Problems** panel (`Ctrl+Shift+M`) lists them all. See [Reading Error Messages](#Tutorials/Reading-Error-Messages) for help with what they mean.

## Tips

- **Turn on Auto Save** so you never run an old version by accident: **File → Auto Save**.
- **A dot on a tab** means that file isn't saved yet.
- **Format your code** neatly with **Format Document** from the Command Palette.
- **Lost a panel?** **View → Appearance** lets you show or hide each part of the window.
