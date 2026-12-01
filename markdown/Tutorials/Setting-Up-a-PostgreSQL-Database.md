# Setting Up a PostgreSQL Database

**PostgreSQL** is a database **server**: a program that runs in the background, stores your data, and answers SQL from other programs. Unlike SQLite, where the database is one file, you connect to PostgreSQL with a username and password, even on your own computer.

These steps are for a Raspberry Pi (or another Debian-based Linux computer). You can do them on the Pi or over [SSH](#Tutorials/Connecting-to-a-Raspberry-Pi-with-SSH).

## 1. Install PostgreSQL

```bash
sudo apt update
sudo apt install -y postgresql postgresql-client
```

Make it start every time the Pi turns on:

```bash
sudo systemctl enable postgresql
```

Check that it's running:

```bash
pg_lsclusters
```

You should see your PostgreSQL version and the status `online`.

## 2. Connect as the Administrator

PostgreSQL comes with an administrator account called `postgres`. Log in as it with `psql`, PostgreSQL's command-line tool:

```bash
sudo -u postgres psql
```

The prompt changes to `postgres=#`. Every SQL statement must end with a semicolon `;`.

## 3. Make Your Own Database and User

Your programs shouldn't log in as the administrator, so make a user (PostgreSQL calls it a **role**) and a database for your project. Change the names and password to your own:

```sql
CREATE ROLE project_user WITH LOGIN PASSWORD 'choose_a_password';
CREATE DATABASE project_db OWNER project_user;
```

Type `\q` to leave, then log back in as your new user:

```bash
psql -h localhost -U project_user -d project_db
```

## 4. Useful psql Commands

These start with a backslash and are **not** SQL, so they don't need a semicolon.

| Command | What it does |
| ----------- | ----------- |
| `\l` | List databases |
| `\c project_db` | Switch to a database |
| `\dt` | List the tables |
| `\d tablename` | Show a table's columns |
| `\i setup.sql` | Run a SQL file |
| `\q` | Quit |

## 5. Run a Setup Script

Keep your `CREATE TABLE` statements in a file like `sql/setup.sql` and upload it to GitHub. Run it with:

```bash
psql -h localhost -U project_user -d project_db -f sql/setup.sql
```

## 6. Connect from Python

In your project's [virtual environment](#Tutorials/Setting-Up-a-Python-Virtual-Environment), install the PostgreSQL library:

```bash
pip install "psycopg[binary]" python-dotenv
```

Put your connection details in a `.env` file, and add `.env` to your `.gitignore` so your password never goes to GitHub:

```
DATABASE_URL=postgresql://project_user:choose_a_password@localhost:5432/project_db
```

Then connect:

```python
import os
import psycopg
from dotenv import load_dotenv

load_dotenv()

with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
    with conn.cursor() as cur:
        cur.execute("SELECT version();")
        print(cur.fetchone())
```

Use `%s` for values in your SQL (not `?` like SQLite, and never f-strings):

```python
cur.execute("SELECT * FROM item WHERE id = %s", (5,))
```

## 7. Back Up Your Data

Your data lives on the Pi's SD card. Save a copy any time with:

```bash
pg_dump -h localhost -U project_user project_db > backup.sql
```

Shut the Pi down with `sudo shutdown now` instead of pulling the power.

## Connecting from Another Computer (Optional)

By default, PostgreSQL only accepts connections from the Pi itself. To connect from your laptop:

1. Find your version number with `pg_lsclusters`. In the paths below, replace `17` with it.
2. Open the main settings file:

    ```bash
    sudo nano /etc/postgresql/17/main/postgresql.conf
    ```

    Find `listen_addresses`, remove the `#` in front of it, and set it to:

    ```
    listen_addresses = '*'
    ```

3. Open the login rules file:

    ```bash
    sudo nano /etc/postgresql/17/main/pg_hba.conf
    ```

    Add this line at the very end. Replace `192.168.1.0/24` with your network's address range (ask your teacher):

    ```
    host    all    all    192.168.1.0/24    scram-sha-256
    ```

4. Let connections through the firewall, then restart PostgreSQL:

    ```bash
    sudo apt install ufw
    sudo ufw allow 5432/tcp
    sudo systemctl restart postgresql
    ```

    **Careful:** if you ever turn the firewall on with `sudo ufw enable`, run `sudo ufw allow ssh` first, or you'll lock yourself out of SSH.

5. From your laptop, connect using the Pi's IP address instead of `localhost`:

    ```bash
    psql -h 192.168.1.42 -U project_user -d project_db
    ```

## Troubleshooting

| Problem | Try this |
| ----------- | ----------- |
| `password authentication failed` | Check the username and password you made in step 3. |
| `database "project_db" does not exist` | Log in as `postgres` and run `\l` to see the database names. |
| `Connection refused` from another computer | Follow the optional steps above, and check the IP address. |
| The prompt changed to `postgres-#` | It's waiting for the end of your statement. Type `;` and press Enter. |
