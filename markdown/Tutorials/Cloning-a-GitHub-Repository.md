# Cloning a GitHub Repository

**Cloning** makes a copy of a GitHub repository on your computer, connected to GitHub so you can push your changes back.

## 1. Copy the Repository's URL

On the repository's GitHub page, click the green **Code** button and copy the **HTTPS** URL. It ends in `.git`.

## 2. Go to Where You Want It

In a terminal, move to the folder where you want your project to live. Cloning makes a new folder inside it.

```bash
cd path/to/your/projects
```

## 3. Clone It

Paste your URL after `git clone`:

```bash
git clone https://github.com/your-username/your-repo.git
```

## 4. Move Into It

```bash
cd your-repo
```

Do all your work inside this folder. Check that it worked with:

```bash
git status
```

It should say `On branch main`.

## If Git Asks for a Password

GitHub doesn't accept your account password in the terminal. Use a **personal access token** instead. Make one on GitHub under **Settings → Developer settings → Personal access tokens**, then paste it when Git asks for your password.

## Next Step

[Saving Your Work with Git](#Tutorials/Saving-Your-Work-with-Git) shows how to send your changes back to GitHub.
