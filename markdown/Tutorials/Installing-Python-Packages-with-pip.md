# Installing Python Packages with pip

**pip** is Python's package installer. It downloads code other people have written, like `requests` or `pandas`, so you can use it in your programs.

> **First, activate your virtual environment.** Otherwise packages install for your whole computer, or pip refuses with an `externally-managed-environment` error. See [Setting Up a Python Virtual Environment](#Tutorials/Setting-Up-a-Python-Virtual-Environment).

## Common Commands

| To... | Run |
| ----------- | ----------- |
| Install a package | `pip install requests` |
| Install a specific version | `pip install requests==2.31.0` |
| Update a package | `pip install --upgrade requests` |
| See what's installed | `pip list` |
| Remove a package | `pip uninstall requests` |

## Saving Your Packages in requirements.txt

A `requirements.txt` file lists every package your project needs. Make one with:

```bash
pip freeze > requirements.txt
```

Anyone can then install everything your project needs in one step:

```bash
pip install -r requirements.txt
```

Upload `requirements.txt` to GitHub with your code. It's much smaller than the `venv` folder.

## pip or pip3?

On some computers, `pip` belongs to an old version of Python. If `pip` doesn't work, try `pip3`. Inside an active virtual environment, `pip` always works.

## Using a Package

After installing, import it at the top of your Python file:

```python
import requests

response = requests.get("https://api.github.com")
print(response.status_code)
```
