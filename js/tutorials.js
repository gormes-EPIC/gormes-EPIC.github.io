// --- Tutorials ---
// The "Tutorials" button in the bottom right corner of every page opens a window listing these,
// with a search box. Each tutorial is its own markdown file in markdown/Tutorials/ and opens as its
// own page (with an Export to PDF button).
//
// To add a tutorial, put its markdown file in markdown/Tutorials/ and add a line below with:
//     file: the file's name without .md (dashes become spaces if there's no title)
//     title: (optional) the name students see
//     description: (optional) a few words about what it shows
//     tags: (optional) words students might search for, like "Git" or "Python". The search also
//           looks at the title and description, so searching "git" finds every Git tutorial.
// Tutorials show up in the order they're listed here.

const tutorials = [
    { file: "Setting-Up-a-Python-Virtual-Environment", title: "Setting Up a Python Virtual Environment", description: "Give each project its own set of Python packages with venv", tags: ["Python", "venv", "pip"] },
    { file: "Installing-Python-Packages-with-pip", title: "Installing Python Packages with pip", description: "Install, update, and remove packages, and save them in requirements.txt", tags: ["Python", "pip"] },
    { file: "Logging-In-to-GitHub-from-the-Terminal", title: "Logging In to GitHub from the Terminal", description: "Log in with gh auth login and a personal access token so you can push", tags: ["Git", "GitHub", "token", "login"] },
    { file: "Cloning-a-GitHub-Repository", title: "Cloning a GitHub Repository", description: "Make a copy of a GitHub repository on your computer", tags: ["Git", "GitHub"] },
    { file: "Saving-Your-Work-with-Git", title: "Saving Your Work with Git", description: "Add, commit, and push your changes to GitHub", tags: ["Git", "GitHub"] },
    { file: "Git-Branches-and-Merging", title: "Git Branches and Merging", description: "Work on a feature in its own branch, then merge it and fix conflicts", tags: ["Git"] },
    { file: "Connecting-to-a-Raspberry-Pi-with-SSH", title: "Connecting to a Raspberry Pi with SSH", description: "Use your Pi's terminal from another computer", tags: ["Raspberry Pi", "SSH", "Linux"] },
    { file: "Setting-Up-a-PostgreSQL-Database", title: "Setting Up a PostgreSQL Database", description: "Install PostgreSQL on a Raspberry Pi, make a database, and connect from Python", tags: ["PostgreSQL", "SQL", "Database", "Raspberry Pi", "Python"] },
];
