# Migration Plan 2: Course Site on AWS with a Login (Nothing Else)

A smaller alternative to `AWS-MIGRATION-PLAN.md`. The site moves to **`https://epic.gormes.dev`** on AWS, and **the only new feature is a login wall** for students and teachers. There are no submissions, no grading queue, no progress sync, and no database of student work. The site itself works exactly as it does today.

## Decisions So Far

| Decision | Where |
| --- | --- |
| The course repo becomes **private** at cutover | Section 11 |
| DNS stays on **Cloudflare** | Section 11 |
| Two roles: **students** and **teachers**. No visitor login | Section 3 |
| **A few public pages** (like the hub and syllabi) open with no login, from a list the teacher keeps | Section 9 |
| **No recovery codes.** The teacher keeps a name ↔ username list and confirms who's asking before a reset | Section 10 |
| **Links only is a hard rule for now:** no typed answers stored, no LLM grading | Section 18 |
| **Accommodations** (sentence starters, extra time) are settings students turn on in their own browser. Nothing about them is stored in AWS | Section 20 |
| Students can see **every class**, like today | Section 9 |
| **Each section has its own class code.** A section is a group of students who take several classes together during the year, so one account lasts the whole year | Section 4 |
| **At most 30 students per section** | Section 4 |
| **Five sections:** Even AM, Even PM, Odd AM, Odd PM, and Independent Study, each with its own class code | Section 4 |
| **The signed-in tag shows only the username**, with no icon, in the top right | Section 8 |
| **Students see everything the site shows today.** Nothing extra is hidden from them for now | Section 9 |
| **Teacher dashboards come next:** first a list of students per section with password resets, then submissions | Sections 17–18 |
| **Teachers can remove students and switch their section** at the semester break, at the end of the year, or anytime | Section 4 |
| **A database comes later, for submitted links only.** Students turn in links (GitHub, Google Docs, Google Drive), never code, files, or typed answers | Section 18 |
| **Students see only this school year's agendas and warm-ups.** Teachers keep every past year, plus a "this time last year" view and the curriculum listed by year | Section 19 |
| **Only the newest link is kept**, and an assignment can ask for **more than one link** (like a GitHub repo and a Google Drive file) | Section 18 |
| **`TODO.md` features are checked against this plan** (public version, typed writing, LLM grading, running student code, accommodations, progress tracking) | Section 20 |
| **The Submissions dashboard only shows the links for now.** Grading lists and other extras come later | Section 18 |
| **More than one teacher account** is allowed | Section 3 |
| Sessions last **12 hours**, renewed for **30 days** | Section 6 |
| District approval is **in progress** | Section 15 |

## 1. Goals

| Goal | How this plan meets it |
| --- | --- |
| You must sign in to see the site | Every file is checked at CloudFront before it's served. Without a valid login, you get the login page |
| Two roles: student and teacher | Students see the whole course site. Teachers also see teacher-only files (Section 3) |
| Usernames are generated automatically | When a student creates an account, the server picks a random username like `CalmFalcon07`. Students can't choose or change it |
| A class code is required, and tags the student by section | Each section has its own code. The account joins that section's group, and its section travels with every request (Section 4) |
| Passwords are sent hashed and salted | The browser hashes the password with a salt **before** it leaves the computer. The server never sees the real password (Section 5) |
| Forgotten passwords are reset on the back end | A teacher resets it from the Students dashboard or a script, after checking the student against their name list (Section 10) |
| Show who's signed in | A tag with the username in the top left of every page (Section 8) |
| Host at `epic.gormes.dev`, with DNS on Cloudflare | CloudFront serves the site (Section 11) |
| Push new changes to AWS | Pushing to `main` deploys automatically, and `deploy.sh` does the same by hand (Section 12) |

**What stays the same:** the markdown content, the authoring workflow (edit, push to `main`, live), the whole front end, and every feature. Checklists, settings, scratchpad, and pets still save in each browser's `localStorage`.

**What's left out on purpose (compared to Plan 1):** submissions, a grading queue, DynamoDB, and progress sync. This plan is built so Plan 1's features can be added on top later.

---

## 2. Architecture

```mermaid
flowchart LR
    B[Browser] -->|HTTPS| DNS[Cloudflare DNS<br/>epic.gormes.dev]
    DNS --> CF[CloudFront<br/>+ security headers]
    CF --> FN{CloudFront Function<br/>cleans the path, checks the<br/>session cookie and the rules}
    FN -->|allowed| S3[(S3: the site)]
    FN -->|not signed in| LOGIN[(S3: /login/ page)]
    CF -->|/api/* + secret header| API[API Gateway<br/>HTTP API]
    API --> L[Lambda functions<br/>Python]
    L --> COG[Cognito user pool<br/>students + teachers]
    B -->|sign in with SRP| COG
    L --> SSM[SSM Parameter Store<br/>sections and codes, keys]
    KVS[(CloudFront KeyValueStore<br/>signing keys, rules,<br/>revocations)] -.-> FN
    GHA[GitHub Actions] -->|sync site| S3
    GHA -->|new rules| RW[Rule-writer Lambda]
    RW --> KVS
```

| Layer | Service | Job |
| --- | --- | --- |
| DNS | **Cloudflare** (where `gormes.dev` already is) | One CNAME record points `epic` at CloudFront |
| Files | **S3** (private bucket, CloudFront access only) | Holds the same files GitHub Pages serves now |
| Delivery | **CloudFront** + **ACM** certificate | Serves the site over HTTPS |
| Security headers | **CloudFront response headers policy** | Adds a Content Security Policy and other headers to every response (Section 6) |
| The login wall | **CloudFront Function** + **KeyValueStore** | Runs on every request. Cleans the path, checks the session cookie's signature, expiry, and revocations, then checks the rules |
| Accounts | **Cognito user pool** | Student and teacher accounts. Salts and hashes passwords (again) and runs the sign-in |
| Sign-up and sessions | **API Gateway (HTTP API) + Lambda (Python)** | Makes usernames, creates accounts, and hands out and renews session cookies |
| Rule updates | **Rule-writer Lambda** | The only thing that writes access rules to KeyValueStore. GitHub Actions calls it |
| Secrets and settings | **SSM Parameter Store** (SecureString) | The list of sections and their codes, sign-up windows and caps, and the keys |
| Infrastructure as code | **AWS CDK (Python)** in `infra/` | Rebuild everything from scratch with one command |
| Deploys | **GitHub Actions** (OIDC, no stored AWS keys) | On push to `main`, and every morning: sync to S3, update the rules, clear the CloudFront cache |
| Monitoring | **CloudWatch** alarms, **AWS Budgets** | Email on errors or spending over a set amount |

No database, no servers, no load balancer, and no Route 53.

---

## 3. The Two Roles

| | Student | Teacher |
| --- | --- | --- |
| **Who** | Each student | You, and any co-teachers or substitutes you add |
| **How many accounts** | One per student | As many as you need |
| **How it's made** | The student signs up with their section's class code | `create_teacher.py`, run by an existing teacher |
| **Username** | Random, like `CalmFalcon07` | Chosen when it's made, like `gormes` or `mr-lee` |
| **Sees** | Every class, except hidden and future pages and `Teacher` folders (Section 9) | Everything, including `Teacher` folders |
| **Tagged with** | A section, from the class code | The `teacher` group |
| **Extra security** | Resets only in person, checked against the teacher's name list | **MFA** (an authenticator app code at sign-in), required |
| **Session length** | 12 hours, renewed for 30 days with "Keep me signed in" | 12 hours, renewed for 30 days with "Keep me signed in." MFA at each full sign-in |

### Teacher accounts

- **Any number.** `create_teacher.py mr-lee` makes a teacher account, puts it in the `teacher` group, and prints a one-time temporary password. At first sign-in, the new teacher picks a password and sets up their authenticator app.
- **Removing one:** `remove_teacher.py mr-lee` deletes the account and ends its sessions right away. Use it when a substitute's time is over.
- **All teachers have the same powers.** Every teacher sees everything and can run the teacher scripts (Section 10), as long as they also have an AWS sign-in. A substitute who only needs to *see* the site needs a teacher account, not AWS access.
- **There's always at least one.** `remove_teacher.py` refuses to remove the last teacher.

### Teacher-only files

Any file with a `Teacher` folder **anywhere in its path** is served only to teachers:

- `markdown/Pi's-and-Python/Teacher/Answer-Key.md`
- `assets/Teacher/dot_answers.png`

Answer keys, answer images, and teaching notes can live next to the course without students seeing them.

### Teacher dashboards

Teacher dashboards come after the login wall: first a **Students** dashboard (Section 17), then **Submissions** (Section 18). They're protected in two layers:

- **The dashboard code** lives in `Teacher/dashboard.js`, a `Teacher` path the CloudFront Function blocks for students. The site loads it only for teachers, at `#Teacher/Students` and `#Teacher/Submissions`. (The `#...` part of an address never reaches CloudFront, so the protection is on the script file and the data, not the address.)
- **The data** comes from `/api/teacher/*` routes. Each one checks that the signed session cookie says `teacher` **and** that the account is still in Cognito's `teacher` group, and refuses anyone else.
- **The front end** shows a "Dashboards" link in the signed-in tag's menu only for teachers. That's only for looks. The real protection is the two layers above.

---

## 4. Creating a Student Account

### Sections and class codes

Each **section** has its own class code. A section is a group of up to **30 students** who take several classes together during the year (for example, Pi's and Python in the fall and Data Structures in the spring). Students sign up **once, with their section's code**, and keep that one account for the whole year, whichever classes the section takes. The code does two jobs: it keeps strangers out, and it **tags the student with their section**.

The sections live in one SSM parameter, `/epic/sections`, edited with `set_sections.py`:

```json
[
  { "id": "even-am-2026", "name": "Even AM",           "code": "EA-7Q4M-K2RW", "openUntil": "2026-09-04", "cap": 30 },
  { "id": "even-pm-2026", "name": "Even PM",           "code": "EP-W4MT-7RXK", "openUntil": "2026-09-04", "cap": 30 },
  { "id": "odd-am-2026",  "name": "Odd AM",            "code": "OA-9TBX-3HNV", "openUntil": "2026-09-04", "cap": 30 },
  { "id": "odd-pm-2026",  "name": "Odd PM",            "code": "OP-6JZC-P8QD", "openUntil": "2026-09-04", "cap": 30 },
  { "id": "indep-2026",   "name": "Independent Study", "code": "IS-H3VN-T5KY", "openUntil": "2026-09-04", "cap": 30 }
]
```

| Field | Meaning |
| --- | --- |
| `id` | A short name for the section, with the school year. It's also the section's **Cognito group** |
| `name` | What the sign-up page and `list_accounts.py` show, like "Even AM" |
| `code` | The class code. `set_sections.py` makes it: 8 random characters after the section's prefix, from an alphabet with no look-alike letters (no 0/O or 1/I/L), about 40 bits, far too many to guess |
| `openUntil` | Sign-up closes after this date, automatically. To let a late joiner in, run `set_sections.py open even-am-2026 2026-10-15` |
| `cap` | The most accounts this section can have: **30**, the largest a section gets. A student who makes a second account by mistake uses up a spot, so `delete_account.py` frees one |

- **New school year:** run `set_sections.py new-year`. It makes a fresh list of sections with new codes, and you edit it for this year's sections. Last year's accounts are deleted in the summer cleanup.
- **The section is saved on the account** as the section's Cognito group, plus a `custom:section` attribute the app client can't write. The session cookie carries it too.
- **Students can see every class**, no matter which section they're in. The section is only a label, not a limit.
- **In Cognito, public self sign-up is off** (`AllowAdminCreateUserOnly`). The only way to make an account is through the sign-up Lambda, so nobody can skip the class code by calling Cognito directly.

### The flow

```mermaid
sequenceDiagram
    participant S as Student's browser
    participant A as /api (Lambda)
    participant C as Cognito
    S->>A: POST /api/username {classCode}
    A->>A: Find the section. Check its window and cap.<br/>Pick an unused username
    A-->>S: {username, section, token}
    Note over S: Shows the username big:<br/>"Write this down!"<br/>Student picks a password
    S->>S: key = PBKDF2(password, salt from username)
    S->>A: POST /api/account {username, token, key}
    A->>C: AdminCreateUser + AdminSetUserPassword(key)<br/>+ section group + custom attributes
    A-->>S: Account created
    S->>C: Sign in with SRP (username, key)
    C-->>S: Login tokens (kept in memory only)
    S->>A: POST /api/session {ID token, refresh token}
    A-->>S: Set the session cookie (and the refresh cookie)
    Note over S: Redirect to the hub
```

1. **Class code:** the student types it. The Lambda finds the section and checks its `openUntil` date and `cap`.
2. **Username:** the Lambda makes:
    - a random **username**: adjective + animal + two digits (`CalmFalcon07`), from a word list checked for anything embarrassing, that no account already has;
    - a **reservation token**: an HMAC signature over the username, section, and a 15-minute expiry. The next step only works with what the server handed out. No database is needed.
3. **Write it down and show the teacher:** the page shows the username in large type: "Write this down! Show it to your teacher so they can add it to the class list." The teacher writes it next to the student's name on their name ↔ username list (Section 4). The browser also remembers the username in `localStorage` to fill in the sign-in box next time.
4. **Password:** the student picks a password. A strength meter runs in the browser, and the page refuses passwords on its common-passwords list (Section 7).
5. **Hash and salt in the browser:** the browser turns the password into a key (Section 5) and sends only the key, with the username and token.
6. **Create:** the Lambda checks the token, then calls:
    - `AdminCreateUser` (no email, no invitation message);
    - `AdminSetUserPassword` with `Permanent: true`;
    - `AdminAddUserToGroup` for the section.

    It sets `custom:section`, which the app client can't read or write.
7. **Sign in:** the browser signs in right away and goes to the hub.

### Switching sections and removing students

**Switching a student's section** (anytime): the **Move** button on the Students dashboard, or `move_student.py CalmFalcon07 odd-pm-2026`. It moves the account to the new section's group, updates `custom:section`, and signs the student out (`revoked:CalmFalcon07`) so their next sign-in carries the new section. It refuses if the new section already has 30 students, unless you add `--force`.

**Removing a student** (anytime): the **Remove** button on the Students dashboard, or `delete_account.py CalmFalcon07`. It deletes the account and signs it out everywhere right away, and frees a spot in the section.

**Knowing who is who:** the teacher keeps a **name ↔ username list** (on paper, or in a private sheet in the district Google Drive). **That list is never uploaded to AWS.** When a student signs up, they show the teacher their username, and the teacher writes it next to their name. Then any student can be removed or moved by username at any time, from the Students dashboard (Section 17) or a script.

**End of the year:** `delete_section.py` removes all of a section's accounts in the summer cleanup, and `set_sections.py new-year` starts fresh in the fall. Returning students make new accounts.

**New codes mid-year (optional):** `set_sections.py new-codes` gives every section a fresh class code, for example at the semester break or if a code gets shared outside class. Existing accounts aren't affected. Only new sign-ups need the new code.

---

## 5. Hashing and Salting Passwords

### What happens

**In the browser, before anything is sent:**

```
salt = SITE + "|" + lowercase(username)   # SITE is "epic.gormes.dev" or "staging.epic.gormes.dev"
key  = PBKDF2-HMAC-SHA256(password, salt, 600,000 iterations, 32 bytes)
send = base64url(key)
```

- **PBKDF2** is built into every browser (`crypto.subtle.deriveBits`), so there's no library to load. 600,000 iterations follows OWASP's current advice for PBKDF2-SHA256 and takes about half a second on a school Chromebook.
- **The salt is the username, lowercased.** Autogenerated usernames are unique, so every account gets a different salt. It's lowercased because the user pool ignores capitals in usernames (set the pool to case-insensitive), so `calmfalcon07` and `CalmFalcon07` must make the same key. This is why the server picks the username *before* the student picks a password.
- **The prefix is different for staging and production** (`epic.gormes.dev|` vs. `staging.epic.gormes.dev|`), so the same password makes a different key on each. A key captured on staging is useless on production. The login page reads `SITE` from its own address, and the reset script and dashboard use the prefix for the environment they're running against.

**On AWS:**

- **Signing in sends no password at all.** Cognito's **SRP** sign-in (`USER_SRP_AUTH`) proves you know the key without sending it. Only a one-time math proof crosses the network.
- **The key crosses the network only when it's set:** at sign-up, when someone picks a new password after a reset, and when a student changes their password. All go over HTTPS.
- **Cognito salts and hashes the key again** before storing it. The real password never leaves the browser, and what Cognito stores is a salted hash of a salted hash.

### Settings that keep it that way

- On the Cognito app client, allow **only** `ALLOW_USER_SRP_AUTH` and `ALLOW_REFRESH_TOKEN_AUTH`. Turn **off** `ALLOW_USER_PASSWORD_AUTH`, which would send the key in plain form.
- **Don't use Cognito's hosted login pages.** They'd send the raw password. The login page is our own (`/login/`), using `amazon-cognito-identity-js` for SRP.
- **The Cognito library keeps tokens in memory only.** The login page gives `CognitoUserPool` an in-memory `Storage` object, so nothing is written to `localStorage`. Tokens go to `/api/session` right after sign-in and are dropped (Section 6).
- **Never log request bodies** in API Gateway or Lambda. Some requests carry the key.

### What to know about this design

| Point | Why it matters |
| --- | --- |
| **The key is what logs you in.** | Anyone who steals the key can sign in as that student without knowing the password. Browser hashing protects the **real password**, which students often reuse on other sites. It doesn't replace HTTPS (which `.dev` forces anyway). |
| **The server can't check password strength.** | It only ever sees the key, which always looks random. So the login page checks in the browser: at least 10 characters, not the username, and **not one of the 10,000 most common passwords**. A student who edits the page could skip that. Cognito locks an account for a while after repeated wrong passwords, and teacher accounts also have MFA. |
| **The salt scheme is permanent.** | Changing the iteration count or salt later means everyone resets their password. Pick the settings once. |
| **Cognito's password policy applies to the key.** | Set the pool's policy to minimum length 8 with no required symbols or capitals. The key is base64, which may have no symbol, so stricter rules would reject it. |

---

## 6. The Login Wall

### The cookies

| Cookie | Holds | Flags | Lifetime |
| --- | --- | --- | --- |
| `__Host-epic_session` | The signed session (below) | `Secure`, `HttpOnly`, `SameSite=Lax`, `Path=/` | 12 hours. With "Keep me signed in" off, it has no `Max-Age`, so it also ends when the browser closes |
| `__Host-epic_refresh` | Cognito's refresh token | `Secure`, `HttpOnly`, `SameSite=Strict`, `Path=/` | 30 days. Only set when "Keep me signed in" is checked |
| `__Host-epic_role` | Role and username, for display only | `Secure`, `SameSite=Lax`, `Path=/` (readable by the page) | Same as the session |

The **`__Host-` prefix** makes browsers require `Secure` and `Path=/`, and **forbids a `Domain`**, so a staging cookie can never be sent to production. Staging and production also use separate signing keys.

```
__Host-epic_session = <payload>.<signature>
payload   = { "role": "student", "section": "even-am-2026", "user": "CalmFalcon07",
              "iat": 1767268800, "exp": 1767312000 }
signature = HMAC-SHA256(payload, signing key)
```

### Getting and renewing a session

1. **After signing in,** the login page sends the ID token (and the refresh token, if "Keep me signed in" is checked) to `POST /api/session`.
2. **`/api/session` checks the ID token** with PyJWT against Cognito's public keys:
    - the signature (RS256);
    - `iss` is the user pool's address;
    - `aud` is the app client ID;
    - `token_use` is `id`;
    - `exp` hasn't passed.

    It takes the role from `cognito:groups` and the section from `custom:section`, **never from the request body**. Then it sets the cookies.
3. **When the 12-hour session runs out,** the page calls `POST /api/refresh`. That Lambda reads the `HttpOnly` refresh cookie, calls Cognito's `InitiateAuth` with `REFRESH_TOKEN_AUTH` on the server, and sets a new session cookie. This works for **30 days**, so students on their own computers sign in about once a month. **Page scripts never see the refresh token**, so even a malicious script could only use a login while the page is open, not steal it for later.
4. **"Keep me signed in" is unchecked by default**, with "Only check this on your own computer" next to it. Unchecked, there's no refresh cookie, and the session ends when the browser closes or after 12 hours, whichever comes first. This keeps the next student on a shared classroom computer from landing in someone else's account.
5. **Sign out** (`POST /api/logout`) revokes the refresh token with Cognito and clears all three cookies.

### The CloudFront Function

A **CloudFront Function** runs on every request (viewer request, before the cache), so every file is checked every time, even cached ones. It runs in under a millisecond.

1. **Clean the path.** Decode the address once, reject anything odd, and send exactly the checked path on to S3. Otherwise `/markdown/Pi's-and-Python/%54eacher/Key.md` would pass a check for `Teacher` while S3 serves `Teacher/Key.md`.

    ```js
    function cleanPath(uri) {
        let path;
        try { path = decodeURIComponent(uri); } catch (e) { return null; }       // bad encoding
        if (/%|\\|\/\/|(^|\/)\.\.?(\/|$)|[\x00-\x1f]/.test(path)) return null;  // double-encoding, .., //, control chars
        return path;
    }
    // in the handler:
    const path = cleanPath(request.uri);
    if (path === null) return deny(400);
    request.uri = encodeURI(path);   // S3 gets exactly what was checked
    ```

2. **Public paths go straight through:** `/login/*`, `/api/*`, and anything on the public allow-list (`rule:public:<path>`, Section 9), unless it has a `Teacher` folder.
3. **Check the session cookie.** Verify the HMAC signature with `key:current` (or `key:previous`, during a key change) from KeyValueStore, then check:
    - `exp` hasn't passed;
    - `iat` is newer than `revoked:all` (the kill switch);
    - `iat` is newer than `revoked:<username>`, if that key exists.

    If any check fails, send pages to `/login/?next=<path>`, and return **401** for files the app fetches, like markdown.
4. **Check the rules:**
    - **Teacher:** everything.
    - **Student:** everything except paths with a `Teacher` folder, and the student deny list (Section 9). A denied file returns **404**, the same as a missing one, so students can't tell a hidden file exists.
5. **Allowed:** the request continues to S3.
6. **Fail closed.** The whole function is wrapped in `try/catch`, and any error (a failed KeyValueStore lookup, a bad cookie) goes to the deny path.

**Why a function and not CloudFront signed cookies?** Signed cookies can only say "this person may see everything" (or one path pattern). They can't hide `Teacher` folders and future agendas from students while showing them to teachers. The function can check any rule, and it still costs almost nothing.

### Ending sessions

| Script | What it does | Takes effect |
| --- | --- | --- |
| `reset_password.py` | Writes `revoked:<username>`, signing that student out everywhere | Immediately |
| `remove_teacher.py` | Deletes the teacher and writes `revoked:<username>` | Immediately |
| `end_all_sessions.py` | Writes `revoked:all`: everyone, teachers included, must sign in again. The "something leaked" button | Immediately |
| `rotate_keys.py` | Moves `key:current` to `key:previous` and makes a new key. Run it each semester | Old cookies keep working until they expire |

### Protecting the API

- **Only through CloudFront.** CloudFront adds a secret `X-Origin-Verify` header (value in SSM, changed by `rotate_keys.py`) to every `/api` request, and every Lambda rejects requests without it. Calling API Gateway's own `execute-api` address directly gets nothing.
- **No cross-site requests.** Every `/api` POST checks that `Origin` is `https://epic.gormes.dev` (or staging's address) and that `Content-Type` is `application/json`. This blocks other sites from signing a student out, or signing them in to someone else's account.
- **Separate throttles per route** (for example, 5 requests per second, burst 10, on `/api/username` and `/api/account`), so a flood on sign-up can't block sign-in.
- **No CORS headers at all.** The site and the API share one address, so none are needed.

### Security headers and outside libraries

**Today the site loads marked and Mermaid from a CDN with no pinned version.** On a public site that was a small risk. Once the site holds logins, a compromised library could act as any signed-in student or teacher. So:

1. **Serve the libraries yourself.** Copy marked, KaTeX, highlight.js, Mermaid, and PDF.js into `/vendor/` at pinned versions, and load them from there. Mermaid and PDF.js load more files at runtime, which is why self-hosting is simpler than adding SRI hashes to each one. They update only when you copy in a new version.
2. **Move `index.html`'s inline JavaScript** (about 2,900 lines) into `js/app.js`, so the policy below can forbid inline scripts.
3. **Add a CloudFront response headers policy:**

    ```
    Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
        img-src 'self' data: https:; media-src 'self'; font-src 'self';
        connect-src 'self' https://cognito-idp.us-east-1.amazonaws.com;
        frame-src https://www.youtube-nocookie.com https://docs.google.com;
        worker-src 'self' blob:;
        object-src 'none'; base-uri 'none'; frame-ancestors 'none'
    Strict-Transport-Security: max-age=63072000; includeSubDomains
    X-Content-Type-Options: nosniff
    Referrer-Policy: strict-origin-when-cross-origin
    ```

    `worker-src 'self' blob:` lets the self-hosted PDF.js run its worker, which the PDF viewer needs. Adjust `img-src` and `frame-src` to the outside images and embeds the markdown actually uses. Section 20 lists TODO features that need further changes here. Run the policy in **report-only mode** in staging first to find them.

### Front-end changes

1. **New `/login/index.html`:** the login screen (Section 7).
2. **`index.html` and the new `js/app.js`:**
    - Load libraries from `/vendor/`, not CDNs.
    - When a markdown `fetch` gets **401** (the session ran out mid-visit), call `/api/refresh` and retry. If that fails, go to `/login/?next=<current #address>`.
    - Add the signed-in tag (Section 8), and a Sign out button in Settings.
3. **`404.html`:** no change. Only signed-in people ever reach it.

---

## 7. The Login Screen

A standalone page at **`/login/`**. It can't use the protected site's files, so it brings its own small CSS, the EPIC logo, and Liberation Sans and Uni Sans Heavy from `/login/assets/`. It matches the site's default Dark theme.

### Layout

One centered card on the dark background, about 380 px wide (full width on phones):

```
┌──────────────────────────────────────┐
│        EPIC SOFTWARE DEVELOPMENT     │  ← Uni Sans Heavy, like the hub banner
│                                      │
│      [ Sign in ][ Create account ]   │  ← tabs
│  ──────────────────────────────────  │
│   Username                           │
│   [ CalmFalcon07                 ]   │  ← filled in from last time
│   Password                           │
│   [ ••••••••••               👁 ]   │
│   ☐ Keep me signed in                │
│     Only check this on your own      │
│     computer.                        │
│                                      │
│   [            Sign in           ]   │
│                                      │
│   Forgot your password? Ask your     │
│   teacher.                           │
│                                      │
└──────────────────────────────────────┘
```

### The screens

| Screen | What's on it | What happens |
| --- | --- | --- |
| **Sign in** (opens first) | Username, password, show-password eye, "Keep me signed in" (unchecked by default), Sign in button, "Forgot your password? Ask your teacher." | Hashes the password, signs in with SRP, gets the session cookie, goes to the `next` address (or the hub). Wrong username or password shows one message for both: "That username and password don't match." |
| **Create account, step 1** | Class code box, Next button | Sends the code. A wrong code: "That class code doesn't work. Check with your teacher." A closed window: "Sign-up is closed for this class. Ask your teacher." A full section: "This section is full. Ask your teacher." |
| **Create account, step 2** | "You're in **Even AM**!" The username in big type, a Copy button, "Show this to your teacher," and a checkbox: "I wrote down my username." | The Next button stays off until the box is checked |
| **Create account, step 3** | Password and Confirm password boxes, a strength meter, the rules (at least 10 characters, not the username, not a common password), "Keep me signed in," Create account button | Hashes the password in the browser, creates the account, signs in, and goes to the hub |
| **Pick a new password** | Appears after signing in with a temporary password (after a reset, or a new teacher's first sign-in): "Pick a new password." Same boxes as step 3 | Hashes the new password and finishes the sign-in |
| **Change password** | Opened from the signed-in tag's menu or Settings (`/login/?change`). Current password, then the new password boxes from step 3 | See "Changing a password" below |
| **Set up your authenticator** | A new teacher's first sign-in only: a QR code to scan, and a box for the first 6-digit code | Turns on MFA for that teacher |
| **Authenticator code** | Teachers, every full sign-in: a 6-digit code box | Finishes the MFA sign-in |

### Small touches

- **Signed out by time:** if the browser was sent here because a session ran out, a note at the top says "You were signed out. Sign in again to keep going," and it returns them to the same page afterward.
- **Only safe `next` addresses.** The page only follows `next` if it's a path on this site, so a link can't send students to another site after they sign in:

    ```js
    const next = new URLSearchParams(location.search).get('next') || '/';
    const safe = /^\/(?!\/)[^\\]*$/.test(next) ? next : '/';   // "/..." but not "//evil" or "/\evil"
    location.replace(safe);
    ```

- **Common passwords:** `/login/common-passwords.sha256.txt` holds **fingerprints** of the 10,000 most common passwords (SecLists' `10k-most-common.txt`) plus a few students are likely to try: the first 16 hex characters of SHA-256 of each one, lowercased and sorted. The words themselves are never published, because the public list has explicit words and `/login/` is open to anyone. The page fingerprints the typed password the same way and refuses any match, ignoring capitals: "That password is too common. Try a short sentence, like `purple-tacos-on-tuesday`." It's checked only in the browser, and nothing is sent anywhere. `infra/scripts/hash_common_passwords.py` downloads the list and rebuilds the file, so the readable list is never in the repo. (The fingerprints hide the words from anyone who opens the file, but someone with their own copy of the public list could hash it and compare. That's fine: the list isn't a secret, it just shouldn't be on display.)
- **While hashing:** the button says "Signing in…" and is disabled for the half second PBKDF2 takes, so nobody clicks twice.
- **Keyboard:** Enter submits, the first box gets focus, and every box has a real `<label>`.
- **Password managers** work: the boxes use `autocomplete="username"`, `current-password`, `new-password`, and `one-time-code`.
- **No outside scripts.** `amazon-cognito-identity-js` and a small QR code library are saved in `/login/vendor/`, and the same Content Security Policy applies.

### Changing a password

Students (and teachers) can change their own password without a reset:

1. On the **Change password** screen, they type their current password and a new one. The new one gets the same checks as sign-up.
2. The page hashes the **current** password and signs in with SRP again, which proves who they are and gets fresh Cognito tokens (in memory only).
3. It hashes the **new** password and calls Cognito's `ChangePassword` with the old key, the new key, and the fresh access token.
4. It calls `POST /api/password-changed` with the new ID token. That Lambda checks the token, signs the account out everywhere else (`AdminUserGlobalSignOut` and `revoked:<username>`), and sets a fresh session cookie for this browser. Anyone who knew the old password is now signed out.

---

## 8. The Signed-In Tag

Every page shows **who is signed in**, as a small pill-shaped tag in the **top right** with **only the username** (no icon):

```
CalmFalcon07
```

Teachers' tags look the same (`gormes`), with a gold left border so a teacher can tell at a glance they're signed in as a teacher.

- **Where:** the top right corner of every page's banner (hub, class, and file pages). The What's New box moves down to sit just under it. It scrolls away with the banner.
- **Clicking it** opens a small menu with **Change password** and **Sign out**, plus **Students dashboard** for teachers. (Change password and Sign out are also in Settings, on an Account tab.)
- **Where the name comes from:** the readable `__Host-epic_role` cookie. It's only for display, and it's put on the page with `textContent`, never as HTML. The real check is always the signed session cookie (Section 6).
- **Looks:** a white outline on a dark backing, like the banner's other buttons. Hidden when printing.

---

## 9. What Students See

**Students see everything the site shows today**, in every class. Their section is only a label. The only files kept from them are ones the site already doesn't show, plus teacher-only files:

| Kept from students | How |
| --- | --- |
| Any path with a `Teacher` folder | Always, in the CloudFront Function itself |
| Files commented out of `curriculum.js` (hidden, so not released yet) | The student deny list |
| Agendas and warm-ups dated in the future | The student deny list |
| Agendas and warm-ups from **past school years** | The student deny list (Section 19) |
| Past years' curriculum archives | Always: they live under `Teacher/archive/` (Section 19) |

Teachers see all of it.

### Public pages (no login)

A few pages open for anyone, with no login, so the site can still be shared with families and visitors. The teacher lists them in a new data file, **`js/public.js`**:

```js
// Pages anyone can open without signing in. Everything else needs a login.
const publicPages = [
  "Pi's-and-Python/Pi's-and-Python-Syllabus",
  "Data-Structures-and-Algorithms/Data-Structures-and-Algorithms-Syllabus",
  "About-Me",
];
```

- **What a visitor sees:** a public hub with the class banner tiles and a "Sign in" button. Clicking a class shows only its public pages (like the syllabus and course outline), with "Sign in to see more." The banner photos, fonts, CSS, and the libraries load for everyone.
- **How it's enforced:** on every deploy, the deploy script turns `publicPages` into a **public allow-list** and sends it to the rule-writer Lambda (`rule:public:<path>`). The list holds each listed markdown file, the files every page needs (`index.html`, `css/`, `vendor/`, fonts, `js/app.js`, `js/public.js`, the class banner images and icons), and **every `/assets/` file the listed pages link to**, found by scanning their markdown. The CloudFront Function lets those paths through without a session. Everything else still goes to the login page.
- **The other data files stay private.** `curriculum.js`, `agendas.js`, `warmups.js`, and `duedates.js` hold the names of every page and assignment, so visitors don't get them. The public hub is built from `js/public.js` and `classImages` alone (`classImages` moves into its own small file, `js/class-images.js`, so it can be public without the rest of `curriculum.js`).
- **Teacher-only paths can never be public.** The deploy refuses to publish a `publicPages` entry with a `Teacher` folder, and the CloudFront Function checks the `Teacher` rule **before** the public list.
- **Signed-in people** see the full site as usual. The public list only matters when there's no session.

### How the deny list is built

On every deploy (Section 12), the deploy script reads `curriculum.js`, `agendas.js`, and `warmups.js` and builds the **student deny list**. It sends the list to the **rule-writer Lambda**, which writes it to KeyValueStore. The script also runs **every morning** on a schedule, so each day's agenda and warm-up unlock on their date, just like the class pages show them.

The rule-writer Lambda refuses any key that doesn't start with `rule:`, so the deploy can change rules but **never the signing keys or revocations**. Changes are live within a minute or two, with no redeploy.

### Things to know

- **The data files stay readable** to everyone signed in (`js/curriculum.js`, `js/agendas.js`, and so on), because every page needs them. They hold file names and dates, not content. Don't put anything secret in them, including in comments.
- **Anything truly secret goes in a `Teacher` folder.** The deny list covers hidden and future files, but a `Teacher` folder is the one rule that never depends on a date or a comment.

---

## 10. Forgotten Passwords and Teacher Scripts

### Resetting a student's password

A teacher resets passwords from the back end with `infra/scripts/reset_password.py`.

1. **The student asks in person.** The teacher finds the student's name on their name ↔ username list. That's how the teacher knows the account is really theirs, so nobody can get a reset on someone else's username. **Resets are never done by email or message.**
2. **The teacher clicks Reset password** on the Students dashboard (Section 17), or runs `reset_password.py CalmFalcon07`. Either one:
    1. makes a random temporary password of 4 words from the EFF word list, using Python's `secrets` module (like `orbit-velvet-tulip-anchor`);
    2. hashes it the same way the browser would, and sets it with `AdminSetUserPassword` and `Permanent: false`;
    3. revokes the account's refresh tokens (`AdminUserGlobalSignOut`) and writes `revoked:CalmFalcon07`, so every current session ends right away.
3. **The teacher tells the student the temporary password in person.**
4. **The student signs in with it.** Cognito asks for a new password, and the login page shows "Pick a new password." The new password is hashed in the browser before it's sent, like at sign-up. The temporary password works for that one sign-in only.

**A student who'd rather start over** can make a new account with their section's class code. Accounts hold no data (progress is in the browser), so nothing is lost. Update the name list, and remove the old account so it doesn't use up one of the section's 30 spots.

**Forgot the username?** The sign-in box remembers it on the student's own computer. Otherwise, it's on the teacher's name list.

**A teacher who forgets their password** is reset the same way by another teacher, with `reset_password.py --teacher gormes`. The teacher also sets up their authenticator app again.

### All the teacher scripts

They run on a teacher's computer, signed in with `aws sso login`:

| Script | Job |
| --- | --- |
| `create_teacher.py` | Makes a teacher account (any number) |
| `remove_teacher.py` | Deletes a teacher account and ends its sessions. Refuses to remove the last one |
| `reset_password.py` | Resets a student's password, or a teacher's (`--teacher`). Students can also be reset from the dashboard |
| `list_accounts.py` | Lists accounts by section and sign-up date |
| `set_sections.py` | Adds, edits, or removes sections. Gives every section a fresh code (`new-codes`). Makes a new year's sections and codes (`new-year`). Opens sign-up for a late joiner (`open`) |
| `delete_account.py` | Deletes one student account and ends its sessions (frees a spot in the section). Also a button on the Students dashboard |
| `move_student.py` | Moves a student to another section and signs them out so the change takes effect. Also a button on the Students dashboard |
| `end_all_sessions.py` | Signs everyone out right away |
| `rotate_keys.py` | Changes the signing key and the `X-Origin-Verify` secret |
| `delete_section.py` | Summer cleanup: deletes a section's student accounts |
| `archive_year.sh` | End of the year: tags the repo so that year's curriculum and pages are saved under `Teacher/archive/` (Section 19) |

*The Students dashboard (Section 17) does resets with a button, so most teachers won't need the script for them.*

---

## 11. Hosting at epic.gormes.dev (DNS on Cloudflare)

`gormes.dev`'s DNS stays on **Cloudflare**. No Route 53 zone is needed. You add a few records in the Cloudflare dashboard once.

### Records to add in Cloudflare

| Type | Name | Target | Proxy status |
| --- | --- | --- | --- |
| CNAME | `epic` | The CloudFront address, like `d1234abcd.cloudfront.net` | **DNS only** (gray cloud) |
| CNAME | `staging.epic` | The staging CloudFront address | **DNS only** (gray cloud) |
| CNAME | The name ACM gives you, like `_a1b2c3.epic` | The value ACM gives you | **DNS only** (gray cloud) |

- **Set every record to DNS only (gray cloud), not proxied (orange).** Proxying would put Cloudflare's network in front of CloudFront: two caches, two sets of HTTPS settings, and cookies passing through both. CloudFront already does that job.
- **Keep the ACM validation record forever.** ACM uses it to renew the certificate automatically every year.
- **Turn on MFA for the Cloudflare account.** Whoever controls the DNS controls where `epic.gormes.dev` points.
- **If you ever shut down the AWS site,** delete the `epic` and `staging.epic` CNAMEs at the same time, so the names don't point at nothing.
- Everything else on `gormes.dev` stays exactly as it is.

### Staging lives only at staging.epic.gormes.dev

Staging is a **complete second copy** of the site, used only for testing, and reachable **only** at `https://staging.epic.gormes.dev`:

- **Its own CDK stack** (`EpicStaging`, beside `EpicProduction`): its own S3 bucket, CloudFront distribution, Cognito user pool, API, Lambdas, KeyValueStore, and signing keys. Nothing is shared with production, so a staging account can't sign in to production, and the reverse.
- **No other address works.** Each distribution also has a default `d1234abcd.cloudfront.net` address, and the API has an `execute-api` address. The CloudFront Function refuses any request whose `Host` isn't the distribution's own name (`staging.epic.gormes.dev` or `epic.gormes.dev`), and the API is already blocked without the `X-Origin-Verify` header.
- **The origin checks are exact:** staging's API accepts only `Origin: https://staging.epic.gormes.dev`, and production's accepts only `https://epic.gormes.dev`.
- **Search engines stay out:** staging sends `X-Robots-Tag: noindex`. It's behind the login anyway.
- **Test accounts only:** staging has its own sections and class codes, used only by the teacher for testing. Real students never get a staging code.
- **The certificate:** the `*.epic.gormes.dev` name below covers `staging.epic.gormes.dev`.

### The certificate

Request one **ACM** certificate for `epic.gormes.dev` and `*.epic.gormes.dev` (which covers staging), in **us-east-1**, because CloudFront only uses certificates from there. ACM shows one validation CNAME. Add it in Cloudflare, and the certificate is issued in a few minutes. `.dev` is HTTPS-only in every browser, which CloudFront and ACM handle.

*CDK can't add Cloudflare records by itself, so these are done by hand. If you'd rather automate everything, hand the `epic` subdomain to a Route 53 zone with NS records in Cloudflare instead (adds $0.50 a month).*

### The GitHub side

**A login wall means nothing while the same files are public elsewhere.** Today, anyone can read the whole site at `gormes-EPIC.github.io` and every markdown file in the public repo. The repo becomes private, but **do it at cutover, not before:** on GitHub's free plan, a private repo can't use GitHub Pages, so the current site goes down the moment the repo turns private.

At cutover:

1. **Make the repo private.** Private repos get 2,000 free Actions minutes a month, far more than deploys need (about 150 a month).
2. **Turn off GitHub Pages** if it's still on. A redirect page would have to stay public, so just turn it off.
3. **Update old links** in Google Classroom from `gormes-epic.github.io/#...` to `epic.gormes.dev/#...`. The `#` part of each address stays the same. (No page on the site links to the `github.io` address itself.)
4. **The Spotify example repo** and any other public repos stay public. Only the course site moves. Update the Spotify README's link to the lab.

**Branch protection:** GitHub's free plan doesn't offer branch protection on private repos. That's fine **as long as you're the only one who can push**, because the deploy role only trusts `main` (Section 12). Co-teachers can have teacher accounts on the site without push access to the repo. If you ever give someone push access, get branch protection through GitHub Pro ($4 a month) or GitHub Education's teacher benefits.

### Things students will notice

- **Saved progress resets once.** `localStorage` belongs to each web address, so checklists, themes, pets, and "What's New" seen status from `github.io` don't carry over. Switch at the start of a semester.
- **One more step on the first day:** class code, write down the username and show it to the teacher, pick a password.

---

## 12. Publishing Updates

Pushing to `main` still publishes the site, just to AWS instead of GitHub Pages. There's also **one script that does the same thing by hand**: `infra/scripts/deploy.sh`.

### What the script does

```
infra/scripts/deploy.sh             # publish main to production
infra/scripts/deploy.sh --staging   # publish to staging.epic.gormes.dev
infra/scripts/deploy.sh --infra     # also apply changes to the AWS setup (cdk deploy)
infra/scripts/deploy.sh --rules     # only rebuild the student deny list (the daily run)
infra/scripts/deploy.sh --dry-run   # list what would change, change nothing
```

1. **Takes only committed files.** It exports the last commit with `git archive`, so **only files git tracks** are uploaded. Everything in `.gitignore` (`CLAUDE.md`, these AWS plans, `TODO.md`, `teacher_notes`, `assets/spotify_data`) and anything not yet committed **can never be uploaded by accident**. It refuses to run if you're not on `main` (unless `--staging`).
2. **Leaves out files the site doesn't need:** `infra/`, `.github/`, `assignments.csv`, and `README.md`.
3. **Syncs to S3** with `aws s3 sync --delete`, so renamed or deleted files disappear from the site too.
4. **Sets cache times:** pages, markdown, `js/`, and `css/` get a short cache (1 minute) so changes show up fast. Images, videos, PDFs, fonts, and `vendor/` get a long one (1 day).
5. **Builds the student deny list and the public allow-list** (Section 9) and sends them to the rule-writer Lambda. It has no direct access to KeyValueStore.
6. **Clears the CloudFront cache** for `/*` (one invalidation; the first 1,000 a month are free).
7. **With `--infra`,** runs `cdk deploy` for changes to Cognito, the Lambdas, the CloudFront Function, the headers policy, or anything else in `infra/`.
8. **Prints a summary:** files added, changed, and deleted, and the address to check.

### Automatic deploys

A GitHub Action (`.github/workflows/deploy.yml`) runs the **same script**:

- **On every push to `main`:** `deploy.sh`, or `deploy.sh --infra` when the push changes `infra/`.
- **Every morning at 5 a.m.:** `deploy.sh --rules`, so the day's agendas and warm-ups unlock.
- A failed deploy emails you (GitHub's normal Actions emails).

It signs in to AWS with **OIDC**, so no AWS keys are stored in GitHub. **The AWS role trusts only the `main` branch of this one repo**, so no other branch or workflow can deploy:

```json
"Condition": {
  "StringEquals": {
    "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
    "token.actions.githubusercontent.com:sub": "repo:gormes-EPIC/gormes-EPIC.github.io:ref:refs/heads/main"
  }
}
```

The role can only do four things: sync this one bucket, invoke the rule-writer Lambda, clear this one distribution's cache, and (for `--infra`) run CDK. Staging gets **its own role** that trusts only a `staging` branch and can only touch staging.

So the everyday workflow doesn't change: **edit markdown, commit, push**. The site updates in about a minute. Use the script by hand to test on staging first, or if GitHub Actions is down.

### Running it by hand

It needs the AWS CLI, signed in with `aws sso login` (IAM Identity Center, no long-lived keys), plus Node for CDK when using `--infra`.

---

## 13. Step-by-Step

| Phase | Work | Time |
| --- | --- | --- |
| **0. Approvals and setup** | District approval (in progress, Section 15). Create the AWS account with MFA, a budget alarm, and an IAM Identity Center user for yourself. Turn on MFA for Cloudflare | Waiting on the district |
| **1. Static site on AWS, still open** | CDK: S3, CloudFront, ACM. Split `classImages` into `js/class-images.js` and add `js/public.js`. Add the Cloudflare records. Write `deploy.sh`, the GitHub Action, and the `main`-only OIDC roles. Copy the libraries into `/vendor/`. Check that every page, PDF viewer, video, and font works at `staging.epic.gormes.dev` | 2 days |
| **2. Accounts** | CDK: Cognito pool (admin-create only, SRP only, a group per section plus `teacher`, required TOTP MFA for teachers, `custom:section`), SSM parameters. Lambdas for `/api/username`, `/api/account`, `/api/session`, `/api/refresh`, `/api/password-changed`, `/api/logout`, with origin checks and throttles. The login screen (Section 7) with browser hashing, the common-passwords check, and Change password. The teacher scripts | 4 days |
| **3. Login wall** | The CloudFront Function (path cleaning, cookies, revocations, rules, fail closed), KeyValueStore, the rule-writer Lambda, and deny-list building in `deploy.sh`. Move the inline script into `js/app.js`. The headers policy in report-only mode. The 401 handling, signed-in tag, and Sign out button | 3–4 days |
| **4. Test in staging** | Sign up on a Chromebook, a phone, and a classroom computer. Test two sections, a 31st sign-up in a full section, moving and removing a student, a second teacher, "Keep me signed in" on and off, renewal, sign out, a reset, removing a teacher, and each revocation script. Try to break it: encoded paths (`%54eacher`, `..`, `//`), a student opening a `Teacher` file, a hidden file, and tomorrow's agenda, `next=//evil.example`, a POST from another site, a staging cookie on production, calling `execute-api` directly, a wrong class code, a closed window, a full section, and an expired username token. Turn the security headers from report-only to enforced. Time PBKDF2 on the slowest device | 3–4 days |
| **5. Cutover** | Make the repo private, turn off Pages, point the production CNAME, set up the year's sections and codes, create the teacher accounts, and update Google Classroom links | 1 day, at a semester start |
| **6. Students dashboard** | `Teacher/dashboard.js`, `/api/teacher/students`, `/api/teacher/reset`, `/api/teacher/move`, and `/api/teacher/remove`, and the audit log (Section 17) | 3 days |
| **7. Link submissions** | The `Submissions` table, `links` in `duedates.js`, the link boxes on assignment pages, and the Submissions dashboard (Section 18) | 3 days |
| **8. Past school years** | `SCHOOL_YEAR_START`, the past-year rules in the daily build, the folded year headings and "This time last year" link, `archive_year.sh`, archive uploads in `deploy.sh`, the Curriculum dashboard and "Open as it was" (Section 19) | 3–4 days |

About **3–4 weeks of work** through cutover, after district approval, then about 2 more weeks for the dashboards and past school years.

---

## 14. Security Checklist

**Accounts and passwords**

- [ ] Cognito: admin-create only, no required attributes (no email or phone), app client allows only SRP and refresh-token sign-in, no hosted UI
- [ ] `custom:section` can't be read or written by the app client
- [ ] Pool password policy: minimum 8, no character rules (it applies to the key, not the password)
- [ ] TOTP MFA required for every teacher account
- [ ] Only `create_teacher.py` can add someone to the `teacher` group. The last teacher can't be removed
- [ ] The Cognito library uses in-memory storage. No tokens in `localStorage`
- [ ] Sign-up checks the class code, the section's window and 30-student cap, and the reservation token, and refuses existing usernames
- [ ] Class codes are 8 random characters, new each school year
- [ ] The login page refuses the 10,000 most common passwords
- [ ] The PBKDF2 salt prefix differs between staging and production
- [ ] Changing a password needs the current password, and signs the account out everywhere else
- [ ] Resets happen only in person, use 4-word temporary passwords, and revoke the account's sessions

**Sessions and the login wall**

- [ ] Cookies use the `__Host-` prefix, `Secure`, and `HttpOnly` (except `epic_role`). The session is signed, with `iat` and `exp` in the payload
- [ ] 12-hour sessions. "Keep me signed in" is off by default. The 30-day refresh token lives only in an `HttpOnly` cookie and is used only by `/api/refresh`
- [ ] The function decodes and cleans every path, and sends S3 exactly the path it checked
- [ ] The function blocks any path with a `Teacher` folder for everyone but teachers
- [ ] Students are denied hidden files and future agendas and warm-ups (as 404s), rebuilt every morning
- [ ] The function checks `revoked:all` and `revoked:<user>`, and fails closed on any error
- [ ] Separate signing keys for staging and production, rotated each semester

**The API**

- [ ] `/api/session` fully checks the ID token (signature, `iss`, `aud`, `token_use`, `exp`) and takes role and section only from the token
- [ ] Every Lambda requires the `X-Origin-Verify` header
- [ ] Every POST checks `Origin` and requires `application/json`
- [ ] Separate throttles for each route
- [ ] No CORS headers
- [ ] Every `/api/teacher/*` route checks the session role **and** current `teacher` group membership. Teacher routes can't reset, move, or remove teachers. Reset and Remove need the typed username in a confirm box. Every reset, move, and removal is written to an audit log (never the temporary password)
- [ ] The dashboard script and the yearly archives live under a `Teacher` path
- [ ] Past school years' agendas and warm-ups are on the student deny list
- [ ] Submission routes take the username from the session and accept only `linkId`s the assignment lists, on allowed hosts
- [ ] No request-body logging anywhere. CloudWatch logs keep 30 days

**The site and the browser**

- [ ] Every library is self-hosted in `/vendor/` at a pinned version. No CDN scripts
- [ ] No inline scripts. The Content Security Policy is enforced (after testing in report-only mode)
- [ ] HSTS, `nosniff`, and `Referrer-Policy` headers are on
- [ ] The login page only follows `next` addresses on this site
- [ ] The signed-in tag uses `textContent`

**Deploys and infrastructure**

- [ ] `deploy.sh` uploads only committed, tracked files (`git archive`), never the working folder
- [ ] The GitHub OIDC role trusts only `main` in this repo. Staging has its own role for a `staging` branch
- [ ] Staging is a separate stack (bucket, distribution, user pool, keys) reachable only at `staging.epic.gormes.dev`. Requests to the `cloudfront.net` addresses are refused
- [ ] The deploy role can only sync one bucket, invoke the rule-writer, clear one distribution, and run CDK
- [ ] The rule-writer Lambda refuses any key that doesn't start with `rule:`. Only teacher scripts write keys and revocations
- [ ] Keys and secrets live in SSM SecureStrings and KeyValueStore, readable only by what needs them
- [ ] The S3 bucket blocks all public access. Only CloudFront (OAC) can read it
- [ ] Only `publicPages` (and the assets they link to) open without a login. The deploy refuses `Teacher` paths in the list, and the private data files aren't public
- [ ] The repo is private, GitHub Pages is off, and you're the only one with push access (or branch protection is on)
- [ ] Cloudflare: MFA on, records DNS only (gray cloud)
- [ ] MFA on the AWS root user, and the root user is never used day to day
- [ ] AWS Budgets alarm at $5 a month

---

## 15. Privacy and District Approval

- **Stored in AWS:** random student usernames, each student's section, a salted hash of a salted hash of each password, teacher usernames, and sign-in times.
- **Never stored:** names, emails, student IDs, or real passwords.
- **The name ↔ username list stays with the teacher, outside AWS** (paper, or a private sheet in the district Google Drive). Everything in AWS is keyed by username only, so the AWS data alone doesn't say who anyone is.

**District approval is in progress.** Points that usually help:

- no personal information about students
- no student work stored (progress stays in each browser)
- passwords never leave the student's computer
- student accounts are deleted every summer, and the name list never leaves the teacher
- teacher accounts require MFA
- the whole setup is in code (`infra/`), so it can be reviewed and rebuilt

---

## 16. Rough Monthly Cost (classroom scale)

Assumes up to 30 students in each of about 5 sections (150 students) loading about 200 files a day on 20 school days (about 600,000 requests a month), and 0.28 GB of site files. Approximate us-east-1 prices: confirm with the [AWS Pricing Calculator](https://calculator.aws/) before building.

| Service | Cost |
| --- | --- |
| S3 storage and requests | about $0.01 |
| CloudFront, including the security headers policy | $0 (always-free tier: 1 TB and 10 million requests a month) |
| CloudFront Function | $0 (2 million runs a month free) |
| KeyValueStore (1–3 lookups per request, plus rule writes) | about $0.05–$0.15 |
| Cognito, including teachers' TOTP MFA | $0 (free under 10,000 monthly active users) |
| Lambda (including the rule-writer) | $0 (1 million requests a month free) |
| API Gateway (HTTP API) | $0 the first year, then about $0.01 |
| SSM Parameter Store (standard) and KMS | $0 |
| CloudWatch logs and alarms | under $0.10 |
| ACM certificate, AWS Budgets | $0 |
| Cloudflare DNS | $0 (already in use) |
| GitHub Actions (~150 minutes a month, private repo) | $0 (2,000 minutes free) |
| **Total** | **about $0.10–$0.50 a month**, plus the yearly `gormes.dev` renewal |

**Only if needed:**

| Item | Cost | When |
| --- | --- | --- |
| AWS WAF (limits per person) | about $6–8 a month | Only if someone actually floods sign-up. The class codes, windows, caps, and throttles are designed to make it unnecessary |
| GitHub Pro (branch protection on a private repo) | $4 a month | Only if someone besides you gets push access. Check GitHub Education's teacher benefits first |

---

## 17. Next: The Students Dashboard

The first teacher dashboard, built right after cutover. It reads only from Cognito, so it **needs no database**.

### What it shows

At `#Teacher/Students`, one tab per section, with a count like **Even AM · 27 / 30**:

| Username | Signed up | Status | | | |
| --- | --- | --- | --- | --- | --- |
| `CalmFalcon07` | Aug 21 | Active | **[Reset password]** | **[Move]** | **[Remove]** |
| `BraveOtter42` | Aug 21 | Waiting for a new password | **[Reset password]** | **[Move]** | **[Remove]** |
| `QuietHeron15` | Aug 22 | Active | **[Reset password]** | **[Move]** | **[Remove]** |

- **Sorted by username**, with a search box for finding a username fast.
- **Status** comes from Cognito: "Active," or "Waiting for a new password" (reset, but the student hasn't signed in yet).
- **Teachers aren't listed** and can't be reset, moved, or removed here. Teacher resets stay in the script, so a stolen teacher session can't take over or delete other teacher accounts.

### Resetting a password

1. The student asks in person. The teacher checks their name ↔ username list, then clicks **Reset password** on that row. A confirm box asks the teacher to type the username, so a misclick can't reset the wrong student.
2. `POST /api/teacher/reset {username}`. The Lambda does exactly what `reset_password.py` does: a 4-word temporary password, `Permanent: false`, and all of that student's sessions end.
3. The dashboard shows the temporary password **once**, in large type, with "Tell the student in person." It's never stored or shown again.

### Moving and removing students

Use your name ↔ username list to find the right username, then:

- **Move:** pick the new section from a list. It does exactly what `move_student.py` does: changes the group and `custom:section`, and signs the student out so the change takes effect. It refuses if the new section has 30 students.
- **Remove:** a confirm box asks you to **type the username** ("Type CalmFalcon07 to remove this account"), so a misclick can't delete the wrong student. It does exactly what `delete_account.py` does: deletes the account, ends its sessions, and frees the spot. Once link submissions exist, their links are deleted too.
- **Select several** with checkboxes to remove many at once (like the semester break, or the end of the year), with one confirm box that lists every username.

### Security

- **Two checks on every route:** the session says `teacher`, and the account is still in the `teacher` group.
- **Each teacher Lambda gets only the permissions its button needs,** limited to this user pool: listing and reading users for the table, setting passwords and signing out for resets, changing groups and `custom:section` for moves, and deleting users for removals. None of them can create accounts or touch the `teacher` group.
- **Without recovery codes, a teacher session can reset any student.** That's why teacher accounts require an authenticator code (MFA), and why every reset is in the audit log and ends the student's sessions, so the student notices right away.
- **An audit log** records each reset, move, and removal: who did it, which username, and when. Never the temporary password. Logs keep a year.
- **The same protections as every route:** the origin check, JSON only, the `X-Origin-Verify` header, and its own throttle.
- The usernames are shown with `textContent`.

---

## 18. Then: Link Submissions and a Database

The second dashboard. It adds a small database, but it still stores only links. **Links only is a hard rule for now:** no typed answers are stored, and nothing is sent to an AI for grading. Changing that later would need its own district approval. **The first version only lets teachers see the links.** Grading tools come later (end of this section).

### What gets collected: links only

Students turn in work as a **link**. The site never collects code, uploaded files, or typed answers.

| Allowed link | Example |
| --- | --- |
| A GitHub repository | `https://github.com/<owner>/<repo>` |
| A Google Doc, Slides, or Sheet | `https://docs.google.com/...` |
| A Google Drive file (for PDFs, videos, and anything else) | `https://drive.google.com/...` |

The server accepts **only** `https://` links on those three hosts, checks their format, and refuses everything else. It doesn't open or download the link. The work itself stays in the student's own GitHub or Google Drive.

### More than one link per assignment

Some assignments need a GitHub repo **and** a Google Drive file. Each assignment lists the links it needs, in `js/duedates.js` (where its due date already is):

```js
{ file: "Final-Project", due: "2027-05-14", points: 100, category: "Assignments",
  links: [
    { id: "repo",  label: "GitHub repository", kind: "github" },
    { id: "video", label: "Demo video",        kind: "drive" },
  ] },
```

- With no `links`, an assignment gets **one** box labeled "Link" that accepts any allowed host.
- `kind` limits a box to one host (`github`, `google` for Docs, Slides, and Sheets, or `drive`), so a Google Doc can't go in the GitHub box.
- The assignment page shows one box per link, each with its label and the sharing reminder for that kind.

### Only the newest link is kept

Turning in a link again **replaces** the old one in that box. There's no history.

- **Most students won't need to resubmit.** A GitHub repo link stays the same while the student keeps pushing to it, so the teacher always sees the latest work. The same goes for a Google Doc they keep editing.
- **For each box, the database keeps** the link and when it was last changed.

### The database

**DynamoDB** (on-demand), one table:

| Table | Key | Holds | Questions it answers |
| --- | --- | --- | --- |
| `Submissions` | `username` + `class#file#linkId` | the link, its kind, the student's section, last changed | "My links for this assignment"; "everything turned in for this assignment" (index on `class#file`) |

Because the key ends in the link's `id`, turning in a new link simply overwrites that one record. Assignments aren't stored in the database. They still come from `js/curriculum.js` and `js/duedates.js`, and a submission points to its assignment with the same `#Class/File` path the site uses.

### What it adds

- **Students:** the link boxes on assignment pages, showing what they've turned in and when, with a **Replace** button.
- **Teachers:** the **Submissions** dashboard at `#Teacher/Submissions`. Pick a class, an assignment, and a section to see a table with one row per student in that section and one column per link box. Each link opens in a new tab. An empty cell means that student hasn't turned that link in yet.

    | Username | GitHub repository | Demo video |
    | --- | --- | --- |
    | `CalmFalcon07` | github.com/calmfalcon/final-project | drive.google.com/… |
    | `BraveOtter42` | github.com/otter42/final | |
    | `QuietHeron15` | | |
- **New API routes:** `PUT /api/submissions/<class>/<file>/<linkId>` (students, their own only), `GET /api/submissions/<class>/<file>` (students, their own only), and `GET /api/teacher/submissions` (teachers only). All of them take the username, role, and section from the signed session cookie, never from the request.

### Things to get right when it's built

- **Links can lead to names.** A GitHub link usually includes the student's GitHub username, which is often their real name, and a Google Doc shows its owner's name. Storing links still stores no names directly, but the links can be used to find out who's who. **Mention this in the district approval.**
- **Show links safely.** Dashboards put links on the page with `textContent` and an `href` that's checked again to start with `https://` on an allowed host, with `rel="noopener noreferrer"`. This keeps a crafted link like `javascript:...` from running in a teacher's browser.
- **Students can only write their own records.** The API takes the username from the session, so a student can't turn in work as someone else. It also checks that the `linkId` is one the assignment actually lists.
- **Retention:** when an account is deleted (by the Remove button, `delete_account.py`, or the summer cleanup), its submissions are deleted too.
- **Cost:** DynamoDB's always-free tier (25 GB and plenty of reads and writes) covers a few thousand links a year, so it stays about $0.

### Later, not now

Ideas for after the simple version works, so the database is designed with room for them:

- **A list of things to grade:** a status (new, graded) and feedback on each submission, with a queue of what's new.
- **Late flags,** from comparing when a link was turned in with the due date in `duedates.js`.
- **Last GitHub push,** shown next to each repo link (for public repos, from GitHub's API).

None of these change the table's key, so they can be added as new fields later without moving any data.

---

## 19. Past School Years (Teachers Only)

Students see only the **current school year**. Teachers keep everything, so they can see what they assigned at this time last year and how each year's curriculum looked.

### When a school year starts

One setting in `js/agendas.js`:

```js
const SCHOOL_YEAR_START = "07-01";   // July 1: anything dated on or after this belongs to the next school year
```

So `2026-08-24` is in the **2026–27** school year, and `2027-05-20` is too.

### Agendas and warm-ups

**Nothing about the files changes.** Agendas are already named by date (`markdown/<Class>/Agendas/2026-08-24.md`), so every year's agendas can sit in the same folder. Keep adding dates to `agendas.js` and `warmups.js` the way you do now, and never delete old ones.

| | Students | Teachers |
| --- | --- | --- |
| Today's agenda card | This year's | This year's |
| "Past Agendas" list | This school year only | This school year, then a heading for each earlier year (**2025–26**, **2024–25**), folded |
| Opening an old agenda by its address | Blocked (404) | Opens |
| Warm-ups | This school year only | Every year, grouped the same way |
| **This time last year** | — | A link on the agenda card: "This time last year →" opens the agenda from the closest class day a year ago, so you can see what you assigned |

**"Closest class day":** the same date a year earlier usually falls on a different weekday. The link looks for an agenda dated within 3 days of one year ago, picking the nearest. If there isn't one, it opens that week's list instead.

**How it's enforced:** the daily rules build (Section 12) adds every agenda and warm-up dated before this school year's start to the **student deny list**. The class page hides them for students too, so they never see dead links.

### The curriculum by year

`curriculum.js`, `duedates.js`, and the markdown pages change from year to year. At the end of each school year, **save a snapshot**:

1. Run `infra/scripts/archive_year.sh 2026-27`. It tags the repo (`git tag year-2026-27`) and pushes the tag.
2. On the next deploy, `deploy.sh` notices the new tag and uploads that year's files (`git archive year-2026-27`) to **`Teacher/archive/2026-27/`**: `curriculum.js`, `duedates.js`, `agendas.js`, `warmups.js`, and every markdown page **as it was** at the end of that year.
3. Archives are uploaded once and never change. The `Teacher` path keeps them away from students, and they're small (under 0.3 GB a year), so they cost about a penny a month.

**The Curriculum dashboard** (`#Teacher/Curriculum`) shows one year at a time, with a year picker (**2027–28 (current)**, **2026–27**, **2025–26**):

| Unit | Page | Type | Due | |
| --- | --- | --- | --- | --- |
| 1. Variables and Functions | Variables and Functions Lab | assignment | Sep 18 | **[Open as it was]** |
| 1. Variables and Functions | Light the LED Lab | assignment | Sep 25 | **[Open as it was]** |

- **Open as it was** shows the page from that year's archive (the site reads the markdown from `Teacher/archive/2026-27/markdown/` instead of `markdown/`), with a banner: "Viewing 2026–27. Back to this year."
- **Compare with this year** marks pages that were added, removed, or moved to a different unit since that year, and due dates that changed.
- It also lists that year's agendas by class, so "what did I do the second week of September last year?" is one click.

**For the current year,** the Curriculum dashboard simply reads today's `curriculum.js`, including files that are commented out (marked "hidden") so teachers can see everything that's planned.

### Can part of this happen before AWS?

Partly. Hiding past years' agendas from the class pages is a small change to `index.html` that could be made now. But on today's public site, anyone could still open an old agenda by its address, and there's no teacher login to unlock the extras. The full version needs this plan's login wall.

---

## 20. Compatibility with the TODO List

How the features planned in `TODO.md` fit this design. None of them change the foundations (the login wall, Cognito, CloudFront, and deploys).

### Clashes with decisions already made

| TODO item | Clashes with | Way forward |
| --- | --- | --- |
| **V2 Students #17:** a public version with limited information | ~~No visitor login~~ **Decided:** a few public pages from `js/public.js` (Section 9) | Done in this plan |
| **V1 #6 and #26:** type writing on the site, then submit it | **Links only (decided: a hard rule for now)** | Keep typing and PDF export in the browser. The student uploads the PDF to Drive and submits the **link** |
| **V2 Students #10:** an LLM judges definitions | Links only (decided: no LLM grading for now), and it sends student writing to an outside AI company | Revisit later as a separate decision with its own district approval. If it happens, call the model from a Lambda with no usernames attached |
| **V2 Students #13:** pull GitHub repos and run test cases | Running untrusted student code on the server | Its own project: a sandbox with no network (CodeBuild or a locked-down Lambda per run). Works only for public repos or repos the teacher is invited to |
| **V2 Students #14:** sentence starters, time and a half | Saving accommodations on accounts would store 504/IEP information | **Decided:** a setting each student turns on in Settings, saved only in their browser like themes. Nothing goes to AWS, and the teacher doesn't assign it |

### Fit, but need a Progress table

These need checklist progress **saved on the server**, so a `Progress` DynamoDB table (like Plan 1's) plus routes. It's easy to add, but it changes the district pitch from "only links" to "only links and checklist progress."

- **V2 Students #1:** "I'm done" button and grading queue. It also needs the grading list from Section 18's "Later" list.
- **V2 Students #2 and #3:** Analytics Mode and "Hide when complete" across devices. On one computer, both work today with `localStorage`.
- **V2 Students #5:** Send up a Flare (a small `Flares` table).
- **V2 Admins #9:** Analytics View (who isn't moving).
- **V2 Admins #16:** automatic professionalism points. This means **tracking student activity**, which the district may question.
- **Class Dashboard:** progress per student on the classroom screen. Usernames only, but a projected "who's behind" list deserves some thought.
- **V1 #29:** a live, Kahoot-style multiplayer game needs **API Gateway WebSockets**. Single-player review games and flashcards need nothing new.

### Need changes to the security headers

| TODO item | Change |
| --- | --- |
| **V1 #25:** run Python in the browser (Pyodide) | Self-host Pyodide (10+ MB) and add `'wasm-unsafe-eval'` to `script-src` |
| **V1 #10:** asciinema | Self-host the player, or add `https://asciinema.org` to `frame-src` |
| **V1 #4:** speech to text | No header change, but Chrome's speech recognition sends audio to Google. A question for the district |
| **V1 #15:** embedded PDFs | Already covered by `worker-src 'self' blob:` |
| **V1 #21:** lecture videos and slides | Already allowed (`youtube-nocookie.com`, `docs.google.com`) |
| **V1 #2:** themes with new fonts | Self-host the fonts like the current ones, or allow Google Fonts in `style-src` and `font-src` |

### Already covered by this plan

| TODO item | Where |
| --- | --- |
| **V2 Students #12:** randomized usernames and a password checker | Sections 4, 5, and 7 |
| **V2 Admins #3 and #13:** "one year ago today" and planning mode | Section 19, "This time last year" |
| **V2 Admins #4:** assignments grouped by type | Section 19, the Curriculum dashboard |
| **V2 Admins #8:** a shadow version for instructors | `Teacher` folders (Section 3) |
| **V1 #23:** calendars and agendas by school year | Section 19 |
| **V2 Admins #11:** grade export | A CSV by username, matched to names with the teacher's list |
| **V2 Admins #15:** copy from a previous agenda | A script that copies last year's markdown file. Copying from the website would mean the site writing to the repo, a much bigger change |

---

## 21. Open Questions

None right now. Decisions made so far are in the table at the top. New questions go here as they come up.
