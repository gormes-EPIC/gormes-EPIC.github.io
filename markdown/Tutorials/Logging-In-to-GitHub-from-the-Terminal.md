# Logging In to GitHub from the Terminal

Before you can push your work to GitHub from the terminal, you need to log in. You only have to do this once on each computer.

You'll log in with the **GitHub CLI** (the `gh` command) and a **personal access token**: a long password made just for the terminal. GitHub doesn't let you use your normal password there.

## 1. Install gh

On a Raspberry Pi or other Debian-based Linux computer, install the GitHub CLI:

```bash
sudo apt update
sudo apt install gh
```

Check that it installed:

```bash
gh --version
```

## 2. Make a Personal Access Token

1. On the GitHub website, click your profile picture in the top right, then **Settings**.
2. At the bottom of the left menu, click **Developer settings**.
3. Click **Personal access tokens**, then **Tokens (classic)**.
4. Click **Generate new token**, then **Generate new token (classic)**.
5. Give it a name, like `Raspberry Pi`, and pick an expiration date.
6. Check the box for **repo**.
7. Scroll down and click **Generate token**.
8. **Copy the token now.** GitHub only shows it once. It starts with `ghp_`.

## 3. Log In with gh

In your terminal, run:

```bash
gh auth login
```

Answer its questions with the arrow keys and Enter:

| Question | Choose |
| ----------- | ----------- |
| Where do you use GitHub? | **GitHub.com** |
| Preferred protocol for Git operations? | **HTTPS** |
| How would you like to authenticate? | **Paste an authentication token** |

Paste your token and press Enter. Paste with **Ctrl + Shift + V** in most Linux terminals.

> **If it asks to authenticate Git with your GitHub credentials, choose Yes.** That lets `git push` use your login.

## 4. Check That It Worked

```bash
gh auth status
```

It should say `Logged in to github.com` with your username.

## 5. Push Your Work

Now `git push` works without asking for a password. See [Saving Your Work with Git](#Tutorials/Saving-Your-Work-with-Git) for add, commit, and push.

## Troubleshooting

| Problem | Try this |
| ----------- | ----------- |
| `gh: command not found` | Install it (step 1). |
| `Authentication failed` or Git asks for a password | Run `gh auth login` again with a new token. |
| `Permission denied` or `403` when you push | Make a new token with the **repo** box checked. |
| You lost your token | Make a new one. You can't see an old token again. |
| Your token expired | Make a new one, then run `gh auth login` again. |

**Keep your token secret.** Anyone with it can change your repositories. Never put it in your code or upload it to GitHub.
