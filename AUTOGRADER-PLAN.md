# Autograder Plan: A Classroom Grading Server with Hidden Tests

An **Intel NUC** on the classroom network runs tests on students' code and gives them a **PDF score report**, which they turn in when they're done. Students run it **from the terminal**, inside their own repo. Some tests are **visible** (students can read them), and the rest are **hidden**. Student code never runs on AWS or on the course site.

## Decisions So Far

| Decision | Why |
| --- | --- |
| **An Intel NUC** runs the tests, reimaged just for this | Keeps untrusted student code away from the site, student accounts, and the AWS account. Reimaging makes it easy to start clean |
| **A server on the classroom network**, with a name in the teacher's local DNS | Students reach it from their own laptops. No kiosk |
| **Students run it from the terminal** with one command | They're already in the terminal to commit and push. Results show up right there |
| **Visible and hidden tests.** Students can read some tests' code, but not all | Visible tests show what's expected and help with debugging. Hidden tests check that the solution really works |
| **Data Structures and Algorithms first** | Functions and classes with clear inputs and outputs are the easiest to test |
| **Students turn in a PDF report** | Fits the "links only" rule of the AWS plan: the site never runs or stores code |

## 1. How Students Use It

The student commits and pushes, then runs one command in their repo folder:

```
$ epic-grade Stack-and-Queue-Exercises
Checking your repo... github.com/calmfalcon/stack-queue at a3f9c21 (pushed ✓)
Username: CalmFalcon07
Running 10 tests on grader.<your-domain>...

  ✅ push adds to the top                     (visible)
  ✅ pop returns the last item                (visible)
  ❌ queue keeps first-in, first-out order    (visible)
       q = Queue()
       q.enqueue(1); q.enqueue(2); q.enqueue(3)
       assert q.dequeue() == 1
     Expected 1, but got 3
  ✅ pop on an empty stack raises an error    (hidden)
  ❌ handles 10,000 items in under 1 second   (hidden)
  ...

Score: 8 / 10
Report saved: autograder-Stack-and-Queue-Exercises-a3f9c21.pdf
Turn in the PDF when you're done.
```

What the command does:

1. Reads the repo's GitHub link (`git remote get-url origin`) and the current commit (`git rev-parse HEAD`).
2. **Checks that the commit is pushed** to GitHub. If it isn't, it stops: "Push your work first, so the report matches what's on GitHub." That way the graded code is exactly the code that's turned in.
3. Asks for the course-site username the first time, then remembers it in `~/.epic-grade`.
4. Sends the link, commit, assignment, and username to the grading server, and shows the results as they come in.
5. Saves the PDF report in the repo folder. Students should add `autograder-*.pdf` to their `.gitignore`.

**`epic-grade list`** shows the assignments that are open for grading.

### Installing it

`epic-grade` is **one Python file with no extra packages** (only the standard library), so it runs on the Pis, Chromebooks with Linux, Macs, and Windows. Students get it with:

```
curl -o ~/.local/bin/epic-grade http://grader.<your-domain>/epic-grade && chmod +x ~/.local/bin/epic-grade
```

A short "Installing the Autograder" tutorial on the site (`js/tutorials.js`) walks them through it, including a Windows version.

**A web page as a backup:** `http://grader.<your-domain>` has the same form (paste link, pick assignment, type username) for anyone whose terminal setup isn't working yet.

## 2. Visible and Hidden Tests

Each test is marked **visible** or **hidden** by the teacher.

| | Visible test | Hidden test |
| --- | --- | --- |
| Test name in the results and PDF | ✅ | ✅ |
| Pass or fail | ✅ | ✅ |
| **The test's code** | ✅ shown when it fails (and listed in `epic-grade show <assignment>`) | ❌ never |
| **Expected vs. what you got** | ✅ when it fails | ❌ never |
| Error message (like a stack trace) | ✅ shortened, when it fails | ❌ only "error" or "timed out" |

A good mix is **about half visible**: the basic cases visible, and edge cases, big inputs, and timing tests hidden.

**`epic-grade show Stack-and-Queue-Exercises`** prints every visible test's code, so students can read them before they start, and even copy them into their own test file.

## 3. Keeping Hidden Tests Hidden

Tests have to run next to the student's code, so the student's code could **open the test file and read the answers**, or even return them directly. Two separate users on the server prevent that:

| User | Owns | Can read the tests? |
| --- | --- | --- |
| **`grader`** | The tests, the secret key, the log | Yes |
| **`student`** | Nothing. It only runs the student's code | **No** (not even the visible ones; the grader shows those itself) |

How a test runs:

1. The **grader** reads the test, which calls the student's code, like `q.enqueue(1)`, then `q.dequeue()`.
2. A small **runner**, running as `student` inside the sandbox, loads the student's code and makes each call the grader asks for. It sends back only the result.
3. The **grader** compares the result with the expected answer. The expected answers never enter the sandbox.
4. **Each test runs in a fresh process**, so a hidden test's inputs can't leak into a visible test's output.
5. **Output from the student's code is capped** (about 2,000 characters) and shown only for visible tests.

**Python and Java:** the runner exists in both languages, so the grader can call Python functions and Java methods the same way. Python comes first. Java uses the same idea with a small Java runner.

## 4. Stopping Fake Reports

A PDF is easy to edit, or to copy from a friend. So every report has a **verification code**:

```
code = first 8 characters of HMAC-SHA256(secret, username | assignment | commit | score | time)
```

- The **secret** lives only on the server, readable only by `grader`.
- Every run is saved in a **log** on the server.
- **To check a report,** the teacher runs `verify_report.py K7QM-2XRP` over SSH, or uses a teacher page on the server (password protected). It shows the real username, assignment, commit, and score. An edited or copied PDF won't match.
- **To grade from the log,** export it as a CSV by username: each student's best score per assignment, and when they got it.

## 5. The Server: an Intel NUC

**Operating system:** Ubuntu Server 24.04 LTS, installed fresh. A setup script in a private repo (`autograder/setup.sh`) installs and configures everything, so the NUC can be **wiped and rebuilt in about 30 minutes**.

| Setting | Why |
| --- | --- |
| **Docker** for the sandbox | Each run gets a fresh container |
| **A firewall (`ufw`)** that allows only the grading port, and only from the classroom network | Nobody outside the room can reach it |
| **SSH with keys only**, no passwords, for the teacher | The only way in to manage it |
| **Automatic security updates** (`unattended-upgrades`) | Stays patched without anyone remembering |
| **No browser, no personal accounts, no school logins, no saved passwords** | If a student ever broke out of the sandbox, there's nothing worth taking |
| **Full-disk encryption is optional** | The data is only usernames and scores |

### The name on the network

Register it in your local DNS (like Pi-hole or the router), for example **`grader.<your-domain>`**, pointing to the NUC's fixed IP address. Give the NUC a fixed IP address (a DHCP reservation) so the name never breaks.

**HTTPS (optional, recommended):** if the name is under `gormes.dev` (like `grader.gormes.dev`), the NUC can get a real Let's Encrypt certificate with a **Cloudflare DNS challenge**, even though only your local DNS knows the address. Then the command and page use `https://`. Without it, plain `http://` on the classroom network is acceptable, since nothing secret is sent: only a username, a public repo link, and a commit.

**Ask district IT** whether a server on the classroom network is allowed, and whether classroom laptops can reach it (some school networks block device-to-device traffic).

## 6. The Sandbox

Student code is treated as hostile: infinite loops, fork bombs, deleting files, or trying to reach the network. Each run happens in a fresh **Docker container**:

| Protection | Setting |
| --- | --- |
| No network while tests run | Clone first (as `grader`, outside the container), then run with `--network none` |
| Time limit | Each test about 5 seconds, the whole run about 60 seconds |
| Memory and CPU limits | About 512 MB and 1 CPU per run |
| Process limit | `--pids-limit 64`, so fork bombs fail |
| Not root | Runs as `student`, with `--cap-drop ALL` and `no-new-privileges` |
| Read-only files | Only a small scratch folder can be written |
| Nothing kept | The container is deleted after each run |
| Repo size limit | Refuse repos over about 50 MB |
| One run at a time per student, a few at once overall | A queue keeps 30 students running at once from overloading the NUC |

**Only clone from GitHub:** the server accepts only `https://github.com/<owner>/<repo>` links, the same check the course site uses. **Repos must be public**, or the student invites a read-only bot account.

## 7. Writing Tests for an Assignment

Each assignment gets a folder in the **private** autograder repo (never the public course site):

```
autograder/assignments/Stack-and-Queue-Exercises/
├── config.json     # language, time limits, which file and class to load, open/close dates
└── tests.py        # the tests, each marked visible or hidden
```

```python
@visible("queue keeps first-in, first-out order")
def test_queue_order(student):
    q = student.Queue()
    q.enqueue(1); q.enqueue(2); q.enqueue(3)
    assert q.dequeue() == 1

@hidden("handles 10,000 items in under 1 second", time_limit=1)
def test_big_queue(student):
    q = student.Queue()
    for i in range(10_000):
        q.enqueue(i)
    assert [q.dequeue() for _ in range(10_000)] == list(range(10_000))
```

- `student` is the student's code, reached through the runner. Tests are written as if calling it directly.
- **Run the tests on your own solution first** (`grade_local.py <assignment> <path to your solution>`), to make sure a correct answer passes and the time limits are fair. Also try a wrong solution to make sure it fails.
- **Deploying new tests:** push to the private repo, then run `update.sh` on the NUC over SSH (or have it pull every few minutes).

## 8. Which Assignments Fit

| Class | Fit |
| --- | --- |
| **Data Structures and Algorithms** (first) | Great. Stacks, queues, linked lists, sorting, recursion, Big O timing checks |
| **Pi's and Python** | Exercises with clear inputs and outputs. **Not** GPIO, sensor, or pygame labs |
| **Software Engineering, Foundations of AI** | Individual functions only. Open-ended projects still need a person |

**Starting plan for Data Structures:** pick one Python assignment, write about 10 tests (half visible), and try it with one section before using it everywhere.

## 9. Other Options Considered

| Option | Why not (for now) |
| --- | --- |
| **GitHub Classroom autograding** | Free and needs no building, but the tests live in the student's repo, so students can see them all |
| **A sandbox on AWS** (Fargate or CodeBuild) | Works with hidden tests, but adds 2–3 weeks of work, about $1–5 a month, and runs student code in the same AWS world as the site |
| **A kiosk** with its own keyboard | Not needed, since the NUC can be on the network |

## 10. Effort and Cost

| | |
| --- | --- |
| **Building it** (with Claude) | About 2 days of sessions: the `epic-grade` command, the server and backup web page, the Docker sandbox, the two-user runner (Python first), visible/hidden test results, PDF reports, verification codes, the log, the verify and CSV scripts, and the NUC setup script |
| **Java runner** | About half a day more, when needed |
| **Ongoing** | Writing tests for each assignment (about an hour each once there's a template) |
| **Hardware** | $0: the Intel NUC you already have |

## 11. District Approval

- **What it stores:** the username, assignment, repo link, commit, score, and time for each run, only on the NUC. No names.
- **What's new:** it **runs student code**, inside a sandbox, on a school-network computer that holds nothing else.
- **Ask IT:** whether a server on the classroom network is allowed, and whether student laptops can reach it.

## 12. Open Questions

1. **Python or Java first** for Data Structures?
2. **Which assignment first?** Stack and Queue Exercises is a good candidate.
3. **What should the server's name be?** `grader.gormes.dev` (allows a real HTTPS certificate) or a name under your local domain.
4. **Grade by best score or latest score?** The log keeps every run, so either works.
