# Setting Up a Python Virtual Environment

A **virtual environment** is a folder that holds the Python packages for one project. Each project gets its own, so installing a package for one project can't break another.

## 1. Go to Your Project Folder

Open a terminal and move into your project's folder.

```bash
cd path/to/your/project
```

## 2. Create the Virtual Environment

This makes a folder called `venv` inside your project.

```bash
python3 -m venv venv
```

On Windows, use `python` instead of `python3`.

> **On a Raspberry Pi:** install the `venv` tool first with `sudo apt install python3-venv`. To use the libraries that come with Raspberry Pi OS (like the GPIO libraries), add `--system-site-packages`:
>
> ```bash
> python3 -m venv venv --system-site-packages
> ```

## 3. Activate It

You need to activate the environment **every time you open a new terminal**.

| Computer | Command |
| ----------- | ----------- |
| Mac, Linux, or Raspberry Pi | `source venv/bin/activate` |
| Windows (PowerShell) | `venv\Scripts\Activate.ps1` |
| Windows (Command Prompt) | `venv\Scripts\activate.bat` |

When it's on, you'll see `(venv)` at the start of your terminal's prompt.

## 4. Install Packages

With the environment active, packages install into your project's `venv` folder.

```bash
pip install requests
```

See [Installing Python Packages with pip](#Tutorials/Installing-Python-Packages-with-pip) for more.

## 5. Turn It Off

When you're done, type:

```bash
deactivate
```

## Tips

- **Don't upload the `venv` folder to GitHub.** It's big, and it only works on your computer. Add a line that says `venv/` to your `.gitignore` file.
- **Save your package list** so others can rebuild your environment: `pip freeze > requirements.txt`
- **Seeing `externally-managed-environment`?** You're trying to install a package without a virtual environment. Activate yours first.
