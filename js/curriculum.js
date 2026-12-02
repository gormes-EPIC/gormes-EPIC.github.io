// --- Class Header Photos ---
// Add a photo to the top of a class's button on the home screen.
// Put the image in the assets folder, then add a line below with the
// class name and the image's path. A class left out of this list just
// shows its name, like before. Wide photos look best (they're cropped to 16:9).
const classImages = {
    "Pi's-and-Python": "assets/pisheader.jpg",
    "Data-Structures-and-Algorithms": "assets/dataheader.jpg",
    "Software-Engineering": "assets/sweheader.png",
    "Foundations-of-AI": "assets/faiheader.jpg",
};

// --- Class Colors ---
// The color of each class's "Today's Agenda" card (Dark and Light themes). Pick a medium shade so
// the white date on it is easy to read. A class left out of this list uses a slate blue.
const classColors = {
    "Pi's-and-Python": "#3d7a50",                 // green
    "Data-Structures-and-Algorithms": "#3e5f9a",  // blue
    "Software-Engineering": "#6a4a9c",            // purple
    "Foundations-of-AI": "#9b3b3b",               // red
};

// --- Unit Names & Visibility ---
// Each file below is tagged with a single unit number (e.g. `unit: 0`).
// Give a unit a friendly name here so it shows as "Unit 0: Linux and
// Operating Systems" instead of just "Unit 0". A unit left out of this
// list just displays as "Unit <number>".
//
// Add `icon: "assets/unit-icons/<class>/unitN.png"` to show a picture above the
// unit's name on the class page (white icons look best). Each class has its own
// folder: pis, data, swe, fai. A unit without one shows a computer screen.
//
// Set `visible: false` on a unit to hide it (and every file in it) from
// the whole site until it's ready. This is separate from the show/hide
// checkboxes visitors see on the site, which only affect their own browser.
const unitInfo = {
    "Pi's-and-Python": {
        0: { name: "Linux and Operating Systems", icon: "assets/unit-icons/pis/unit0.png" },
        1: { name: "Variables and Functions", icon: "assets/unit-icons/pis/unit1.png" },
        2: { name: "If Statements", icon: "assets/unit-icons/pis/unit2.png" },
        3: { name: "Loops and Data Collections", icon: "assets/unit-icons/pis/unit3.png" },
        4: { name: "Objects", icon: "assets/unit-icons/pis/unit4.png" },
        5: { name: "Recursion", icon: "assets/unit-icons/pis/unit5.png" },
        6: { name: "Final Project", icon: "assets/unit-icons/pis/unit6.png" }
    },
    "Data-Structures-and-Algorithms": {
        0: { name: "Programming in Java", icon: "assets/unit-icons/data/unit0.png" },
        1: { name: "Searching and Sorting", icon: "assets/unit-icons/data/unit1.png" },
        2: { name: "Stacks and Queues", icon: "assets/unit-icons/data/unit2.png" },
        3: { name: "Lists", icon: "assets/unit-icons/data/unit3.png" },
        4: { name: "Trees and Heaps", icon: "assets/unit-icons/data/unit4.png" },
        5: { name: "Graphs", icon: "assets/unit-icons/data/unit5.png" },
        6: { name: "Final Project", visible: false},
        7: { name: "Optional"}
    },
    "Software-Engineering": {
        0: { name: "CI/CD and Version Control", icon: "assets/unit-icons/swe/unit0.png" },
        1: { name: "Databases with SQLite", icon: "assets/unit-icons/swe/unit1.png" },
        2: { name: "How Computers Talk and APIs", icon: "assets/unit-icons/swe/unit2.png" },
        3: { name: "Adversarial Simon", icon: "assets/unit-icons/swe/unit3.png" }
    },
    "Foundations-of-AI": {
        0: { name: "The Foundations of Data", icon: "assets/unit-icons/fai/unit0.png" },
        1: { name: "Unsupervised and Supervised Machine Learning", icon: "assets/unit-icons/fai/unit1.png"},
        2: { name: "Deep Learning, Computer Vision, and Sequence Modeling"},
        3: { name: "Generative AI and Large Language Models"},
        4: { name: "Vector Semantics, RAG, and Autonomous Agents"},
        5: { name: "Capstone Project"}
    }
};

// --- Files in Each Class ---
// One line per file: { file, type, unit }. `file` is the markdown file's name without .md,
// and the site shows it with dashes turned into spaces. To show a different name, add
// `displayName`, for example:
//     { file: "Intentions-and-Goal-setting", displayName: "Intentions and Goal-setting", type: "wfr", unit: 0 },
// Optionally tag a file with the Colorado CS standards it covers (codes and descriptions are in
// standards.js). They show as badges at the end of the page:
//     { file: "Recursion-Lab", type: "assignment", unit: 5, standards: ["CS.HS.1.2", "CS.HS.3.2"] },
// Comment out a line to hide that file.
const curriculum = {
            "Pi's-and-Python": [
                { file: "Intentions-and-Goal-setting", displayName: "Intentions and Goal-setting", type: "wfr", unit: 0 },
                { file: "Terminal-Commands-Notes", type: "notes", unit: 0 },
                // { file: "Diagnostic-Pretest", type: "assignment", unit: 0 },
                { file: "Linux-Exercises", type: "exercise", unit: 0, standards: ["CS.HS.2.3"] },
                { file: "Over-the-Wire-Lab", type: "assignment", unit: 0, standards: ["CS.HS.2.3", "CS.HS.2.7"] },
                { file: "Text-Editors-Lab", type: "assignment", unit: 0, standards: ["CS.HS.2.3"] },
                { file: "Meet-Your-Raspberry-Pi-Lab", type: "assignment", unit: 0, standards: ["CS.HS.2.2", "CS.HS.2.3", "CS.HS.3.3"] },
                { file: "cron-Optional-Lab", type: "optional", unit: 0, standards: ["CS.HS.2.3"] },

                { file: "Variables-and-Functions-Notes", type: "notes", unit: 1 },
                { file: "Variables-and-Functions-Exercises", type: "exercise", unit: 1, standards: ["CS.HS.3.2"] },
                { file: "Variables-and-Functions-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.4", "CS.HS.3.2"] },
                // { file: "Working-with-Raspberry-Pis-Notes", type: "notes", unit: 1 },
                { file: "Light-the-LED-Lab", type: "assignment", unit: 1, standards: ["CS.HS.2.2", "CS.HS.2.4", "CS.HS.3.2"] },
                { file: "Elevator-Pitch", type: "wfr", unit: 1 },

                { file: "If-Statement-Notes", type: "notes", unit: 2},
                { file: "If-Statement-Exercises", type: "exercise", unit: 2, standards: ["CS.HS.1.1", "CS.HS.3.2"] },
                { file: "If-Statement-Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.3", "CS.HS.3.2"] },
                { file: "Dim-the-LED-Lab", type: "assignment", unit: 2, standards: ["CS.HS.2.4", "CS.HS.3.2"] },
                { file: "Job-Research-Presentation", type: "wfr", unit: 2 },
                
                { file: "Loops-and-Data-Collections-Notes", type: "notes", unit: 3 },
                { file: "Loops-and-Data-Collections-Exercises", type: "exercise", unit: 3, standards: ["CS.HS.1.6", "CS.HS.3.2"] },
                { file: "Loops-and-Data-Collections-Lab", type: "assignment", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.2"] },
                { file: "File-Reading-and-Writing-Notes", type: "notes", unit: 3 },
                { file: "Temperature-in-Color-Lab", type: "assignment", unit: 3, standards: ["CS.HS.1.8", "CS.HS.2.4", "CS.HS.3.2"] },
                { file: "Try-Except-and-Regex-Optional-Lab", type: "optional", unit: 3, standards: ["CS.HS.1.3", "CS.HS.1.7", "CS.HS.3.2"] },

                { file: "Objects-Notes", type: "notes", unit: 4 },
                { file: "Object-Exericses", type: "exercise", unit: 4, standards: ["CS.HS.1.5", "CS.HS.3.2"] },
                { file: "Fun-With-Objects-Lab", type: "assignment", unit: 4, standards: ["CS.HS.1.5", "CS.HS.1.6", "CS.HS.3.2"] },
                { file: "Digital-Slot-Machine-Lab", type: "assignment", unit: 4, standards: ["CS.HS.1.1", "CS.HS.2.4", "CS.HS.3.2"] },
                { file: "Mid-term-WFR-Reflection", displayName: "Mid-term WFR Reflection", type: "wfr", unit: 4 },
                { file: "STAR-Format-Notes", type: "notes", unit: 4 },
                { file: "Preparing-for-the-Interview", type: "wfr", unit: 4 },    
                
                { file: "Recursion-Notes", type: "notes", unit: 5 },
                { file: "Recursion-Exercises", type: "exercise", unit: 5, standards: ["CS.HS.1.2", "CS.HS.1.4"] },
                { file: "Recursion-Lab", type: "assignment", unit: 5, standards: ["CS.HS.1.2", "CS.HS.1.4", "CS.HS.3.2"] },
                { file: "Binary-Display-Lab", type: "assignment", unit: 5, standards: ["CS.HS.1.2", "CS.HS.2.1", "CS.HS.2.4"] },
                // { file: "Effective-Collaboration-Activity", type: "wfr", unit: 5 },    
                
                { file: "Final-Project", type: "assignment", unit: 6, standards: ["CS.HS.2.4", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.3.4"] },
                { file: "Sensor-Library", type: "document", unit: 6 },
                { file: "Creating-a-Resume", type: "wfr", unit: 6 },
                { file: "Update-Your-Portfolio", type: "wfr", unit: 6}
                
                
            ],
            "Data-Structures-and-Algorithms": [
                
                // { file: "Welcome-to-Java-Notes", type: "notes", unit: 0 },
                { file: "Getting-Started-in-Java-Notes", type: "notes", unit: 0 },
                { file: "Objects-in-Java-Notes", type: "notes", unit: 0 },
                { file: "Objects-and-OOP-Exercises", type: "exercise", unit: 0 },
                { file: "Object-Review-Lab", type: "assignment", unit: 0 },
                { file: "My-Strengths-and-Weaknesses", type: "WFR", unit: 0 },
                { file: "Object-Oriented-Programming-Principles-Notes", type: "notes", unit: 0 },
                { file: "Object-Oriented-Programming-Principles-Lab", type: "assignment", unit: 0 },
                { file: "Card-Game-Engine-Optional-Lab", type: "optional", unit: 0 },
                
                { file: "Big-O-Notation-and-Sorting-Algorithms-Notes", type: "notes", unit: 1 },
                { file: "Recursion-Refresher-Notes", type: "notes", unit: 1 },
                { file: "Big-O-Notation-and-Sorting-Algorithms-Exercises", type: "exercise", unit: 1 },
                { file: "Quad-Sorts-Lab", type: "assignment", unit: 1 },
                { file: "State-of-the-Art", type: "WFR", unit: 1},
                { file: "Quick-Sort-Optional-Lab", type: "optional", unit: 1 },
                { file: "Radix-Sort-Optional-Lab", type: "optional", unit: 1 },
                
                { file: "Stack-and-Queue-Notes", type: "notes", unit: 2 },
                { file: "Stack-and-Queue-Exercises", type: "exercise", unit: 2 },
                { file: "Stack-and-Queue-Lab", type: "assignment", unit: 2 },
                
                { file: "Reverse-Polish-Notation-Lab", type: "assignment", unit: 2 },
                { file: "Bracket-Checker-Optional-Lab", type: "optional", unit: 2 },
                { file: "Theme-Park-Line-Simulator-Optional-Lab", type: "optional", unit: 2 },
                
                { file: "ArrayList,-LinkedList,-and-List-Interface-Notes", type: "notes", unit: 3 },
                { file: "List-Exercises", type: "exercise", unit: 3 },
                { file: "ArrayList-Lab", type: "assignment", unit: 3 },
                { file: "Mid-term-WFR-Reflection", displayName: "Mid-term WFR Reflection", type: "wfr", unit: 3 },
                { file: "Doubly-Linked-List-Lab", type: "assignment", unit: 3 },
                { file: "Build-Your-Own-ArrayList-Optional-Lab", type: "optional", unit: 3 },

                { file: "Tree-Notes", type: "notes", unit: 4 },
                { file: "BST-and-AVL-Tree-Exercises", type: "exercise", unit: 4 },
                { file: "Binary-Search-Tree-Lab", type: "assignment", unit: 4 },
                { file: "Practice-a-Technical-Interview", type: "WFR", unit: 4 },
                //{ file: "Autocomplete-Trie-Lab", type: "assignment", unit: 0 },
                { file: "Heap-Notes", type: "notes", unit: 4 },
                { file: "Heap-Exercises", type: "exercise", unit: 4 },
                { file: "Priority-Queue-Lab", type: "assignment", unit: 4 },

                { file: "Refining-Your-Resume", type: "WFR", unit: 5},
                { file: "Graph-Notes", type: "notes", unit: 5 },
                { file: "Graph-Exercises", type: "exercise", unit: 5 },
                { file: "Graphs-Lab", type: "assignment", unit: 5 },
                { file: "Update-Your-Portfolio", type: "WFR", unit: 5 },

                // { file: "Data-Utility-Lab", type: "assignment", unit: 6 },

                // { file: "Evil-Hangman-Lab", type: "optional", unit: 7 },
                // { file: "Maze-Solver-Lab", type: "optional", unit: 7 }

                // { file: "Data-Utility-Lab", type: "assignment", unit: 0 }
                // { file: "Music-With-JFugue", type: "notes", unit: 0 },
                //{ file: "URL-Shortener-Lab", type: "assignment", unit: 0 }
            ],
            "Software-Engineering": [
                // { file: "Norms-and-Community-Agreements", type: "assignment", unit: 0 }, 
                // { file: "Git-Rescue-Simulation", type: "assignment", unit: 0 },
                // { file: "Solving-an-Ethical-Dilemma", type: "assignment", unit: 0 },
                // { file: "Workflow-Repository-Hygiene-Check", type: "assignment", unit: 0 },
                // { file: "Demo-Day-Presentation", type: "assignment", unit: 0 },

                // Unit 0: CI/CD and Version Control
                { file: "Intentions-and-Goal-setting", displayName: "Intentions and Goal-setting", type: "wfr", unit: 0},
                { file: "Blockbuster-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.5", "CS.HS.3.2", "CS.HS.3.3"] },
                { file: "Style-Guides-and-Great-READMEs", type: "assignment", unit: 0, standards: ["CS.HS.3.2", "CS.HS.3.4"] },
                { file: "Advanced-Git-Lab", type: "assignment", unit: 0, standards: ["CS.HS.3.3"] },
                { file: "Cowsay-ENV-Lab", type: "assignment", unit: 0, standards: ["CS.HS.2.3", "CS.HS.3.3"] },
                { file: "Currency-Translator-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.3", "CS.HS.3.2", "CS.HS.3.3"] },

                // Unit 1: Databases with SQLite
                { file: "No-Silver-Bullets-Discussion", type: "assignment", unit: 1, standards: ["CS.HS.3.1", "CS.HS.5.3"] },
                { file: "Setting-Up-a-Database-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.6", "CS.HS.3.2"] },
                { file: "Manipulating-a-Database-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.6", "CS.HS.3.2"] },
                { file: "Database-Design", type: "assignment", unit: 1, standards: ["CS.HS.1.5", "CS.HS.1.6", "CS.HS.3.1"] },
                { file: "SQLite-with-Python-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.2"] },
                { file: "Database-Implementation-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.6", "CS.HS.2.4", "CS.HS.3.1"] },
                { file: "Response-to-Guest-Speaker", type:"wfr", unit: 1},
                { file: "Section-230", type:"wfr", unit: 1, standards: ["CS.HS.3.5"] },
                

                // Unit 2: How Computers Talk and APIs
                // { file: "Sockets-Notes", type: "notes", unit: 2 },
                // { file: "Sockets-Activity", type: "assignment", unit: 2 },
                { file: "HTTP-and-HTTPS-Notes", type: "notes", unit: 2},
                { file: "Requests-and-Using-APIs-Lab", type: "assignment", unit: 2, standards: ["CS.HS.2.1", "CS.HS.2.7", "CS.HS.3.3"] },
                { file: "Flask-Notes", type:"notes", unit: 2},
                { file: "Creating-an-API-Lab", type: "assignment", unit: 2, standards: ["CS.HS.2.1", "CS.HS.3.2", "CS.HS.3.4"] },
                { file: "Error-Messages-and-Logging-Lab", type: "optional", unit: 2, standards: ["CS.HS.1.3", "CS.HS.2.7"] },
                // { file: "Design-Review-Discussion", type: "assignment", unit: 2 },
                { file: "Creating-a-Resume", type: "wfr", unit: 2},
                { file: "Front-End-Wireframe-Lab", type: "assignment", unit: 2, standards: ["CS.HS.3.1", "CS.HS.3.4"] },
                // { file: "Who-Owns-the-Internet?", type: "wfr", unit: 2},
                // { file: "Required-Skills-Writeup", type: "wfr", unit: 2},


                // Unit 3: Adversarial Simon
                { file: "Job-Application", type: "wfr", unit: 3 },
                { file: "Team-Charter", type: "wfr", unit: 3, standards: ["CS.HS.3.3"] },
                { file: "API-Contract", type: "assignment", unit: 3, standards: ["CS.HS.3.1", "CS.HS.3.3"] },
                { file: "Data-Design-Diagram", type: "assignment", unit: 3, standards: ["CS.HS.1.2", "CS.HS.3.1"] },
                // { file: "Community-Agreements", type: "wfr", unit: 3 },
                // { file: "API-Design", type: "assignment", unit: 3 },
                // { file: "Diagram", type: "assignment", unit: 3 },
                // { file: "Implementing-Adversarial-Simon", type: "assignment", unit: 3 },
                // { file: "Post-mortem-Presentation", type: "assignment", unit: 3 },

                // Unit 4: Front-end Development 
                // { file: "Stylesheets-Lab", type: "assignment", unit: 4 },
                // { file: "Demo-Day-Presentation", type: "assignment", unit: 4 }
                
                // // Unit 3: Containerizing
                // { file: "Front-End-Development-Lab", type: "assignment", unit: 3 },
                // { file: "Deployment-and-Monitoring-Lab", type: "assignment", unit: 3 },
                // { file: "Hello-World-in-Docker-Lab", type: "assignment", unit: 3 },
                // { file: "Containerize-Your-Application-Lab", type: "assignment", unit: 3 },
                // { file: "Engineering-Case-Study-Presentation", type: "assignment", unit: 3 },
                // { file: "Proxmox-and-Hypervisors-Lab", type: "assignment", unit: 3 },
                
                // // Unit 4: Distribution
                // { file: "Demo-Day-Presentation", type: "assignment", unit: 4 }
            ],
            "Foundations-of-AI": [
                
                { file: "Unit-0-Math-Practice", type: "exercise", unit: 0 },
                { file: "pandas-Notes", type: "notes", unit: 0 },
                { file: "Data-Scavenger-Hunt-Activity", type: "assignment", unit: 0 },
                { file: "Image-Editing-Lab", type: "assignment", unit: 0 },
                { file: "Answering-Research-Questions-with-Data-Lab", type: "assignment", unit: 0 },
                
                { file: "Unit-1-Math-Practice", type: "exercise", unit: 1},
                { file: "K-Means-Clustering-Activity", type: "assignment", unit: 1},
                { file: "Linear-Regression-Ticket-Price-Calculator-Lab", type: "assignment", unit: 1},
                { file: "Titanic-Survival-Classification-Lab", type: "assignment", unit: 1},
                // { file: "Credit-Analysis-Acitivty", type: "assignment", unit: 1},

                // { file: "Unit-2-Math-Practice", type: "exercise", unit: 2},
                // { file: "Is-It-a-Cat?-Lab", type: "assignment", unit: 2},
                // { file: "Sentiment-Classification-Lab", type: "assignment", unit: 2},
                
                // { file: "Unit-3-Math-Practice", type: "exercise", unit: 3},
                // { file: "Generative-Image-Exploration-Activity", type:"assignment", unit: 3},
                // { file: "Star-Trek-Lab", type:"assignment", unit: 3},
                
                // { file: "Unit-4-Math-Practice", type: "exercise", unit: 4},
                // { file: "RAG-PDF-Searcher-Lab", type: "assignment", unit: 4},
                // { file: "RPG-Dungeon-Master-Lab", type: "assignment", unit: 4},

                // { file: "Final-Project", type: "assignment", unit: 5}
            ]
            
        };