// --- Class Header Photos ---
// Add a photo to the top of a class's button on the home screen.
// Put the image in the assets folder, then add a line below with the
// class name and the image's path. A class left out of this list just
// shows its name, like before. Wide photos look best (they're cropped to 16:9).
const classImages = {
    "Pi's-and-Python": "assets/rpp/rppheader.jpg",
    "Data-Structures-and-Algorithms": "assets/dsa/dsaheader.jpg",
    "Software-Engineering": "assets/swe/sweheader.png",
    "Foundations-of-AI": "assets/fai/faiheader.jpg",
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
// Add `icon: "assets/unit-icons/<class>/unitN.svg"` to show a picture above the
// unit's name on the class page (white icons look best). Each class has its own
// folder: rpp (Pi's and Python), dsa (Data Structures and Algorithms),
// swe (Software Engineering), fai (Foundations of AI). A unit without one
// shows a computer screen.
//
// Set `visible: false` on a unit to hide it (and every file in it) from
// the whole site until it's ready. This is separate from the show/hide
// checkboxes visitors see on the site, which only affect their own browser.
const unitInfo = {
    "Pi's-and-Python": {
        0: { name: "Linux and Operating Systems", icon: "assets/unit-icons/rpp/unit0.svg" },
        1: { name: "Variables and Functions", icon: "assets/unit-icons/rpp/unit1.svg" },
        2: { name: "If Statements", icon: "assets/unit-icons/rpp/unit2.svg" },
        3: { name: "Loops and Data Collections", icon: "assets/unit-icons/rpp/unit3.svg" },
        4: { name: "Objects", icon: "assets/unit-icons/rpp/unit4.svg" },
        5: { name: "Recursion", icon: "assets/unit-icons/rpp/unit5.svg" },
        6: { name: "Final Project", icon: "assets/unit-icons/rpp/unit6.svg" }
    },
    "Data-Structures-and-Algorithms": {
        0: { name: "Programming in Java", icon: "assets/unit-icons/dsa/unit0.svg" },
        1: { name: "Searching and Sorting", icon: "assets/unit-icons/dsa/unit1.svg" },
        2: { name: "Stacks and Queues", icon: "assets/unit-icons/dsa/unit2.svg" },
        3: { name: "Lists", icon: "assets/unit-icons/dsa/unit3.svg" },
        4: { name: "Trees and Heaps", icon: "assets/unit-icons/dsa/unit4.svg" },
        5: { name: "Graphs", icon: "assets/unit-icons/dsa/unit5.svg" },
        6: { name: "Final Project", visible: false},
        7: { name: "Optional"}
    },
    "Software-Engineering": {
        0: { name: "CI/CD and Version Control", icon: "assets/unit-icons/swe/unit0.svg" },
        1: { name: "Databases with SQLite", icon: "assets/unit-icons/swe/unit1.svg" },
        2: { name: "How Computers Talk and APIs", icon: "assets/unit-icons/swe/unit2.svg" },
        3: { name: "Adversarial Simon", icon: "assets/unit-icons/swe/unit3.svg" }
    },
    "Foundations-of-AI": {
        // Follows "Foundations of AI — 10-Lab Sequence" (Dec 2026): five units, then the capstone.
        0: { name: "Data Foundations", icon: "assets/unit-icons/fai/unit0.svg" },
        1: { name: "Classical Machine Learning", icon: "assets/unit-icons/fai/unit1.svg" },
        2: { name: "Neural Networks", icon: "assets/unit-icons/fai/unit2.svg" },
        3: { name: "Computer Vision and Tuning", icon: "assets/unit-icons/fai/unit3.svg" },
        4: { name: "Large Language Models", icon: "assets/unit-icons/fai/unit4.svg" },
        5: { name: "Capstone", icon: "assets/unit-icons/fai/unit5.svg" },
        6: { name: "Optional", visible: false }
    }
};

// --- Files in Each Class ---
// One line per file: { file, type, unit }. `file` is the markdown file's name without .md,
// and the site shows it with dashes turned into spaces. To show a different name, add
// `displayName`, for example:
//     { file: "Intentions-and-Goal-setting", displayName: "Intentions and Goal-setting", type: "wfr", unit: 0 },
// A practice quiz uses type: "quiz". Its page needs <quiz-mode></quiz-mode>, and it opens straight
// into Quiz Mode. Leave it out of duedates.js so it has no due date:
//     { file: "Unit-0-Practice-Quiz", type: "quiz", unit: 0 },
// Optionally tag a file with the Colorado CS standards it covers (codes and descriptions are in
// standards.js). They show as badges at the end of the page:
//     { file: "Recursion-Lab", type: "assignment", unit: 5, standards: ["CS.HS.1.2", "CS.HS.3.2"] },
// Exercises in Data Structures and Pi's and Python get a "Download Template" button (a fill-in .md file).
// To give an exercise in another class one too, add template: true:
//     { file: "Statistics-and-Matrices-Math-Practice", type: "exercise", unit: 0, template: true },
// Comment out a line to hide that file.
const curriculum = {
            "Pi's-and-Python": [
                { file: "Intentions-and-Goal-setting", displayName: "Intentions and Goal-setting", type: "wfr", unit: 0 },
                { file: "Terminal-Commands-Notes", type: "notes", unit: 0 },
                // { file: "Computational-Thinking-Pre-Assesment", displayName: "Computational Thinking Pre-assessment", type: "assignment", unit: 0 },
                { file: "Linux-Exercises", type: "exercise", unit: 0, standards: ["CS.HS.1.1", "CS.HS.2.3"] },
                { file: "Over-the-Wire-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.1", "CS.HS.2.3", "CS.HS.2.7"] },
                { file: "Text-Editors-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.1", "CS.HS.2.3"] },
                { file: "Meet-Your-Raspberry-Pi-Lab", type: "assignment", unit: 0, standards: ["CS.HS.2.2", "CS.HS.2.3", "CS.HS.3.3"] },
                { file: "cron-Optional-Lab", type: "optional", unit: 0, standards: ["CS.HS.1.1", "CS.HS.2.3"] },

                { file: "Variables-and-Functions-Notes", type: "notes", unit: 1 },
                { file: "Variables-and-Functions-Exercises", type: "exercise", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.A-CED.A", "MA.HS.F-BF.A", "MA.HS.F-IF.A", "MA.HS.N-Q.A"] },
                { file: "Variables-and-Functions-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.F-BF.A", "MA.HS.F-IF.A", "MA.HS.F-LE.A", "MA.HS.N-Q.A"] },
                // { file: "Working-with-Raspberry-Pis-Notes", type: "notes", unit: 1 },
                { file: "Light-the-LED-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.2.2", "CS.HS.2.4", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.A-CED.A", "MA.HS.F-BF.A", "MA.HS.F-LE.A", "MA.HS.N-Q.A"] },
                { file: "Elevator-Pitch", type: "wfr", unit: 1 },

                { file: "If-Statement-Notes", type: "notes", unit: 2},
                { file: "If-Statement-Exercises", type: "exercise", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.A-CED.A"] },
                { file: "If-Statement-Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.A-CED.A", "MA.HS.N-Q.A"] },
                { file: "Dim-the-LED-Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.2.4", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.A-CED.A", "MA.HS.F-BF.A", "MA.HS.F-BF.B", "MA.HS.F-IF.A", "MA.HS.F-IF.B", "MA.HS.F-LE.A", "MA.HS.N-Q.A"] },
                { file: "Job-Research-Presentation", type: "wfr", unit: 2 },
                
                { file: "Loops-and-Data-Collections-Notes", type: "notes", unit: 3 },
                { file: "Loops-and-Data-Collections-Exercises", type: "exercise", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.S-ID.A", "AP.STAT.1.3", "AP.STAT.1.7"] },
                { file: "Loops-and-Data-Collections-Lab", type: "assignment", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "AP.STAT.1.3"] },
                { file: "File-Reading-and-Writing-Notes", type: "notes", unit: 3 },
                { file: "Temperature-in-Color-Lab", type: "assignment", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.2.4", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.A-CED.A", "MA.HS.F-BF.A", "MA.HS.F-BF.B", "MA.HS.F-IF.B", "MA.HS.F-IF.C", "MA.HS.F-LE.A", "MA.HS.F-LE.B", "MA.HS.N-Q.A", "MA.HS.S-ID.B", "MA.HS.S-ID.C", "AP.STAT.5.1", "AP.STAT.5.2", "AP.STAT.5.3", "AP.STAT.5.4"] },
                { file: "Try-Except-and-Regex-Optional-Lab", type: "optional", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.7", "CS.HS.3.1", "CS.HS.3.2"] },

                { file: "Objects-Notes", type: "notes", unit: 4 },
                { file: "Object-Exericses", type: "exercise", unit: 4, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.5", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2"] },
                { file: "Fun-With-Objects-Lab", type: "assignment", unit: 4, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.5", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2"] },
                { file: "Digital-Slot-Machine-Lab", type: "assignment", unit: 4, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.5", "CS.HS.2.4", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.S-IC.A", "MA.HS.S-MD.A", "AP.STAT.2.3", "AP.STAT.2.4", "AP.STAT.2.8"] },
                { file: "Mid-term-WFR-Reflection", displayName: "Mid-term WFR Reflection", type: "wfr", unit: 4 },
                { file: "STAR-Format-Notes", type: "notes", unit: 4 },
                { file: "Preparing-for-the-Interview", type: "wfr", unit: 4 },    
                { file: "Pygame-Notes", type: "notes", unit: 4 },
                { file: "PyPet-Optional-Lab", type: "optional", unit: 4, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.5", "CS.HS.3.1", "CS.HS.3.2"] },
                
                { file: "Recursion-Notes", type: "notes", unit: 5 },
                { file: "Recursion-Exercises", type: "exercise", unit: 5, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.5", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.F-BF.A", "MA.HS.F-IF.A"] },
                { file: "Recursion-Lab", type: "assignment", unit: 5, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.5", "CS.HS.1.6", "CS.HS.1.7", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.F-BF.A", "MA.HS.F-IF.A"] },
                { file: "Binary-Display-Lab", type: "assignment", unit: 5, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.5", "CS.HS.1.6", "CS.HS.2.4", "CS.HS.3.1", "CS.HS.3.2"] },
                // { file: "Effective-Collaboration-Activity", type: "wfr", unit: 5 },    
                
                { file: "Final-Project", type: "assignment", unit: 6, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.5", "CS.HS.2.4", "CS.HS.3.1", "CS.HS.3.2", "CS.HS.3.3", "CS.HS.3.4"] },
                { file: "Sensor-Library", type: "document", unit: 6 },
                { file: "Creating-a-Resume", type: "wfr", unit: 6 },
                { file: "Update-Your-Portfolio", type: "wfr", unit: 6}
                
                
            ],
            "Data-Structures-and-Algorithms": [
                { file: "Intentions-and-Goal-setting", displayName: "Intentions and Goal-setting", type: "wfr", unit: 0 },
                // { file: "Welcome-to-Java-Notes", type: "notes", unit: 0 },
                { file: "Getting-Started-in-Java-Notes", type: "notes", unit: 0 },
                { file: "Objects-in-Java-Notes", type: "notes", unit: 0 },
                { file: "Objects-and-OOP-Exercises", type: "exercise", unit: 0, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.5"] },
                { file: "Object-Review-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.5", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2"] },
                { file: "My-Strengths-and-Weaknesses", type: "wfr", unit: 0 },
                { file: "Object-Oriented-Programming-Principles-Notes", type: "notes", unit: 0 },
                { file: "Object-Oriented-Programming-Principles-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.5", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2"] },
                { file: "Unit-0-Practice-Quiz", type: "quiz", unit: 0 },
                { file: "Card-Game-Engine-Optional-Lab", type: "optional", unit: 0, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.5", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2"] },
                
                { file: "Big-O-Notation-and-Sorting-Algorithms-Notes", type: "notes", unit: 1 },
                { file: "Recursion-Refresher-Notes", type: "notes", unit: 1 },
                { file: "Big-O-Notation-and-Sorting-Algorithms-Exercises", type: "exercise", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "MA.HS.A-APR.A", "MA.HS.A-CED.A", "MA.HS.A-REI.A", "MA.HS.A-SSE.A", "MA.HS.A-SSE.B", "MA.HS.F-BF.A", "MA.HS.F-BF.B", "MA.HS.F-IF.A", "MA.HS.F-IF.B", "MA.HS.F-IF.C", "MA.HS.F-LE.A", "MA.HS.N-RN.A", "AP.CALC.LIM-1", "AP.CALC.LIM-7"] },
                { file: "Quad-Sorts-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.A-APR.A", "MA.HS.A-CED.A", "MA.HS.A-REI.A", "MA.HS.A-SSE.A", "MA.HS.A-SSE.B", "MA.HS.F-BF.A", "MA.HS.F-BF.B", "MA.HS.F-IF.A", "MA.HS.F-IF.B", "MA.HS.F-IF.C", "MA.HS.F-LE.A", "MA.HS.N-RN.A", "MA.HS.S-ID.B", "MA.HS.S-ID.C", "AP.CALC.LIM-1", "AP.CALC.LIM-7"] },
                { file: "State-of-the-Art", type: "wfr", unit: 1},
                { file: "Unit-1-Practice-Quiz", type: "quiz", unit: 1 },
                { file: "Quick-Sort-Optional-Lab", type: "optional", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.F-IF.A"] },
                { file: "Radix-Sort-Optional-Lab", type: "optional", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2"] },
                
                { file: "Career-Research", type: "wfr", unit: 2 },
                { file: "Stack-and-Queue-Notes", type: "notes", unit: 2 },
                { file: "Stack-and-Queue-Exercises", type: "exercise", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "MA.HS.A-REI.A", "MA.HS.A-SSE.A"] },
                { file: "Stack-and-Queue-Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "AP.CALC.LIM-1", "AP.CALC.LIM-7"] },
                { file: "Reverse-Polish-Notation-Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.A-SSE.A"] },
                { file: "Unit-2-Practice-Quiz", type: "quiz", unit: 2 },
                { file: "Bracket-Checker-Optional-Lab", type: "optional", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2"] },
                { file: "Theme-Park-Line-Simulator-Optional-Lab", type: "optional", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.S-IC.A", "MA.HS.S-ID.A", "AP.STAT.2.3"] },
                
                { file: "ArrayList,-LinkedList,-and-List-Interface-Notes", type: "notes", unit: 3 },
                { file: "List-Exercises", type: "exercise", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6"] },
                { file: "ArrayList-Lab", type: "assignment", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.A-SSE.B", "MA.HS.F-BF.A", "MA.HS.F-IF.A", "MA.HS.F-LE.A"] },
                { file: "Mid-term-WFR-Reflection", displayName: "Mid-term WFR Reflection", type: "wfr", unit: 3 },
                { file: "Doubly-Linked-List-Lab", type: "assignment", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2"] },
                { file: "Unit-3-Practice-Quiz", type: "quiz", unit: 3 },
                { file: "Build-Your-Own-ArrayList-Optional-Lab", type: "optional", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.A-SSE.B", "MA.HS.F-BF.A", "MA.HS.F-IF.A", "MA.HS.F-LE.A"] },

                { file: "Tree-Notes", type: "notes", unit: 4 },
                { file: "Practice-a-Technical-Interview", type: "wfr", unit: 4 },
                { file: "BST-and-AVL-Tree-Exercises", type: "exercise", unit: 4, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "MA.HS.F-BF.B"] },
                { file: "Binary-Search-Tree-Lab", type: "assignment", unit: 4, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.F-BF.B", "MA.HS.F-IF.B", "MA.HS.F-IF.C", "MA.HS.F-LE.A"] },
                //{ file: "Autocomplete-Trie-Lab", type: "assignment", unit: 0 },
                { file: "Heap-Notes", type: "notes", unit: 4 },
                { file: "Heap-Exercises", type: "exercise", unit: 4, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6"] },
                { file: "Priority-Queue-Lab", type: "assignment", unit: 4, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.F-BF.B", "MA.HS.F-LE.A"] },
                { file: "Unit-4-Practice-Quiz", type: "quiz", unit: 4 },

                { file: "Refining-Your-Resume", type: "wfr", unit: 5},
                { file: "Graph-Notes", type: "notes", unit: 5 },
                { file: "Graph-Exercises", type: "exercise", unit: 5, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "MA.HS.N-VM.C"] },
                { file: "Graphs-Lab", type: "assignment", unit: 5, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.2", "MA.HS.N-VM.C"] },
                { file: "Update-Your-Portfolio", type: "wfr", unit: 5 },
                { file: "Unit-5-Practice-Quiz", type: "quiz", unit: 5 },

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
                { file: "Blockbuster-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.5", "CS.HS.1.6", "CS.HS.3.2", "CS.HS.3.3", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Style-Guides-and-Great-READMEs", type: "assignment", unit: 0, standards: ["CS.HS.3.2", "CS.HS.3.4", "RW.H2.2.2", "RW.H2.2.3", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Advanced-Git-Lab", type: "assignment", unit: 0, standards: ["CS.HS.3.3", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Cowsay-ENV-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.6", "CS.HS.2.3", "CS.HS.3.2", "CS.HS.3.3", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Currency-Translator-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.6", "CS.HS.3.2", "CS.HS.3.3", "RW.H2.2.2", "RW.H2.2.3", "RW.H2.3.2", "RW.H2.3.4"] },

                // Unit 1: Databases with SQLite
                { file: "No-Silver-Bullets-Discussion", type: "assignment", unit: 1, standards: ["CS.HS.3.1", "RW.H2.1.1", "RW.H2.2.2"] },
                { file: "Setting-Up-a-Database-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.3.2", "CS.HS.3.3", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Manipulating-a-Database-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.3.2", "CS.HS.3.3", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Database-Design", type: "assignment", unit: 1, standards: ["CS.HS.1.2", "CS.HS.1.5", "CS.HS.1.6", "CS.HS.3.1", "RW.H2.1.1", "RW.H2.1.2", "RW.H2.3.2"] },
                { file: "SQLite-with-Python-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.3.2", "CS.HS.3.3", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Database-Implementation-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.2.4", "CS.HS.3.1", "CS.HS.3.2", "CS.HS.3.3", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Response-to-Guest-Speaker", type:"wfr", unit: 1, standards: ["RW.H2.1.1"] },
                { file: "Section-230", type:"wfr", unit: 1, standards: ["CS.HS.3.5", "RW.H2.4.1"] },
                

                // Unit 2: How Computers Talk and APIs
                // { file: "Sockets-Notes", type: "notes", unit: 2 },
                // { file: "Sockets-Activity", type: "assignment", unit: 2 },
                { file: "HTTP-and-HTTPS-Notes", type: "notes", unit: 2},
                { file: "Requests-and-Using-APIs-Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.6", "CS.HS.2.1", "CS.HS.2.7", "CS.HS.3.2", "CS.HS.3.3", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Flask-Notes", type:"notes", unit: 2},
                { file: "Creating-an-API-Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.6", "CS.HS.2.1", "CS.HS.3.2", "CS.HS.3.3", "CS.HS.3.4", "RW.H2.1.2", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Error-Messages-and-Logging-Lab", type: "optional", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.6", "CS.HS.2.7", "CS.HS.3.2", "CS.HS.3.3", "RW.H2.3.2", "RW.H2.3.4"] },
                // { file: "Design-Review-Discussion", type: "assignment", unit: 2 },
                { file: "Creating-a-Resume", type: "wfr", unit: 2},
                { file: "Front-End-Wireframe-Lab", type: "assignment", unit: 2, standards: ["CS.HS.3.1", "CS.HS.3.4", "RW.H2.3.2", "RW.H2.3.4"] },
                // { file: "Who-Owns-the-Internet?", type: "wfr", unit: 2},
                // { file: "Required-Skills-Writeup", type: "wfr", unit: 2},


                // Unit 3: Adversarial Simon
                { file: "Job-Application", type: "wfr", unit: 3 },
                { file: "Team-Charter", type: "wfr", unit: 3, standards: ["CS.HS.3.3", "RW.H2.1.1"] },
                { file: "API-Contract", type: "assignment", unit: 3, standards: ["CS.HS.2.1", "CS.HS.3.1", "CS.HS.3.3", "RW.H2.3.2"] },
                { file: "Data-Design-Diagram", type: "assignment", unit: 3, standards: ["CS.HS.1.2", "CS.HS.3.1", "RW.H2.3.2"] },
                { file: "Implementing-Adversarial-Simon", type: "assignment", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.2", "CS.HS.1.3", "CS.HS.1.4", "CS.HS.1.6", "CS.HS.2.1", "CS.HS.3.2", "CS.HS.3.3", "RW.H2.1.2", "RW.H2.3.2", "RW.H2.3.4"] },
                { file: "Update-Your-Portfolio", type: "wfr", unit: 3 },
                
            ],
            "Foundations-of-AI": [
                // Comment out a line to hide it.

                // Unit 0: Data Foundations (Labs 1–2)
                { file: "Math-Background-Pre-assessment", displayName: "Math Background Pre-assessment", type: "quiz", unit: 0 },
                { file: "Statistics-and-Matrices-Notes", type: "notes", unit: 0 },
                { file: "Statistics-and-Matrices-Math-Practice", type: "exercise", unit: 0, template: true, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "MA.HS.N-VM.B", "MA.HS.N-VM.C", "MA.HS.S-ID.A", "LINALG.II", "AP.STAT.1.7"] },
                { file: "pandas-Notes", type: "notes", unit: 0 },
                { file: "NumPy-and-Images-Notes", type: "notes", unit: 0 },
                { file: "Images-Are-Just-Arrays-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.3", "MA.HS.N-VM.C", "LINALG.IX"] },
                { file: "Data-Scavenger-Hunt-Activity", type: "assignment", unit: 0, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.3", "MA.HS.S-ID.A", "AP.STAT.1.7", "AP.STAT.2.2"] },
                { file: "Answering-a-Research-Question-with-Data-Lab", type: "assignment", unit: 0, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.3.4", "MA.HS.N-Q.A", "MA.HS.S-ID.A", "MA.HS.S-ID.B", "AP.STAT.1.6", "AP.STAT.1.10", "AP.STAT.1.13", "AP.STAT.5.1", "AP.STAT.5.2"] },
                { file: "Data-as-Argument", type: "wfr", unit: 0, standards: ["CS.HS.3.5", "MA.HS.S-IC.B", "MA.HS.S-ID.B", "AP.STAT.1.12", "AP.STAT.1.13"] },

                // Unit 1: Classical Machine Learning (Labs 3–4)
                { file: "Distance-Probability-and-Loss-Math-Practice", displayName: "Distance, Probability, and Loss Math Practice", type: "exercise", unit: 1, template: true, standards: ["CS.HS.1.1", "CS.HS.3.1", "MA.HS.A-SSE.A", "MA.HS.N-VM.A", "MA.HS.S-ID.B", "MA.HS.S-ID.C", "AP.STAT.2.4", "AP.STAT.2.6", "AP.STAT.5.3"] },
                { file: "Customer-Personas-with-K-Means-Lab", displayName: "Customer Personas with K-Means Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.3.4", "CS.HS.5.1", "MA.HS.N-VM.A", "MA.HS.S-ID.B"] },
                { file: "Titanic-Survival-Classification-Lab", type: "assignment", unit: 1, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.5.1", "CS.HS.5.3", "MA.HS.A-SSE.A", "MA.HS.F-LE.B", "MA.HS.N-Q.A", "MA.HS.S-IC.B", "MA.HS.S-ID.A", "MA.HS.S-ID.B", "AP.STAT.2.1", "AP.STAT.2.2", "AP.STAT.2.6"] },
                { file: "The-5-Whys", type: "wfr", unit: 1, standards: ["CS.HS.3.4"] },

                // Unit 2: Neural Networks (Labs 5–7)
                { file: "How-Networks-Learn-Math-Practice", type: "exercise", unit: 2, template: true, standards: ["CS.HS.1.1", "CS.HS.3.1", "MA.HS.F-IF.B", "MA.HS.F-IF.C", "MA.HS.F-LE.A", "MA.HS.N-VM.B", "MA.HS.N-VM.C", "LINALG.I", "LINALG.II"] },
                { file: "Build-a-Neural-Network-by-Hand-Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.5.1", "MA.HS.F-IF.C", "MA.HS.N-VM.B", "MA.HS.N-VM.C", "LINALG.I", "LINALG.II", "LINALG.IX"] },
                { file: "Ticket-Price-Regression-in-Keras-Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.3.4", "CS.HS.5.1", "CS.HS.5.3", "MA.HS.A-SSE.A", "MA.HS.F-IF.B", "MA.HS.F-IF.C", "MA.HS.F-LE.A", "MA.HS.F-LE.B", "MA.HS.N-Q.A", "MA.HS.N-VM.C", "MA.HS.S-IC.B", "MA.HS.S-ID.A", "MA.HS.S-ID.B", "MA.HS.S-ID.C", "AP.STAT.5.1", "AP.STAT.5.3", "AP.STAT.5.4", "AP.STAT.5.5"] },
                { file: "Why-Did-the-Model-Say-No-Lab", displayName: "Why Did the Model Say No? Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.3.5", "CS.HS.5.3", "CS.HS.5.4", "MA.HS.A-SSE.A", "MA.HS.S-IC.B", "MA.HS.S-ID.B", "AP.STAT.2.2", "AP.STAT.2.6"] },
                { file: "Creating-an-Adversarial-Game-Lab", type: "assignment", unit: 2, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.3.4", "CS.HS.5.1", "MA.HS.S-IC.B", "AP.STAT.3.6", "AP.STAT.3.13"] },
                { file: "Weapons-of-Math-Destruction", type: "wfr", unit: 2, standards: ["CS.HS.3.5", "CS.HS.5.4"] },

                // Unit 3: Computer Vision and Tuning (Labs 8–9)
                { file: "Convolution-and-Trade-offs-Math-Practice", displayName: "Convolution and Trade-offs Math Practice", type: "exercise", unit: 3, standards: ["CS.HS.1.1", "CS.HS.3.1", "MA.HS.A-SSE.A", "MA.HS.N-VM.C", "MA.HS.S-MD.A", "MA.HS.S-MD.B", "LINALG.IX", "AP.STAT.2.6", "AP.STAT.2.9"] },
                { file: "Is-It-a-Cat-Lab", displayName: "Is It a Cat? Lab", type: "assignment", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.5.1", "CS.HS.5.3", "MA.HS.N-VM.C", "MA.HS.S-ID.B", "LINALG.IX"] },
                { file: "Tune-It-for-a-Purpose-Lab", type: "assignment", unit: 3, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.3.4", "CS.HS.5.3", "MA.HS.S-ID.B", "MA.HS.S-MD.B", "AP.STAT.2.6"] },
                { file: "Creating-a-Resume", type: "wfr", unit: 3 },

                // Unit 4: Large Language Models (Lab 10)
                // The outline has one math assignment here. These two old ones cover it between them
                // (sampling and temperature; embeddings and sets), but not softmax or perplexity yet.
                { file: "Probability-and-Sampling-Math-Practice", type: "exercise", unit: 4, standards: ["CS.HS.1.1", "CS.HS.3.1", "MA.HS.S-IC.A", "MA.HS.S-ID.A", "AP.STAT.2.4", "AP.STAT.2.8", "AP.STAT.2.11"] },
                { file: "Embeddings-and-Sets-Math-Practice", type: "exercise", unit: 4, standards: ["CS.HS.1.1", "CS.HS.3.1", "MA.HS.N-VM.A", "MA.HS.N-VM.B", "MA.HS.S-CP.A", "LINALG.II", "LINALG.VIII"] },
                { file: "Talking-to-and-Adjusting-an-LLM-Lab", type: "assignment", unit: 4, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.5.1", "CS.HS.5.2", "CS.HS.5.3", "MA.HS.N-VM.A", "MA.HS.S-IC.A", "LINALG.VIII"] },
                { file: "Update-Your-Portfolio", type: "wfr", unit: 4 },

                // Capstone
                { file: "Final-Project", type: "assignment", unit: 5, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.1.8", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.3.4", "CS.HS.3.5", "CS.HS.5.1", "CS.HS.5.3", "CS.HS.5.4", "MA.HS.N-Q.A", "MA.HS.S-IC.B", "MA.HS.S-ID.B", "AP.STAT.1.10"] },

                // Optional extensions and enrichment (not part of the 10 labs)
                { file: "Sentiment-Classification-Optional-Lab", type: "optional", unit: 6, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.5.1", "CS.HS.5.3"] },
                { file: "Generative-Image-Exploration-Optional-Lab", type: "optional", unit: 6, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.5.2", "CS.HS.5.4"] },
                { file: "RAG-PDF-Searcher-Optional-Lab", type: "optional", unit: 6, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.5.1", "MA.HS.N-VM.A", "LINALG.VIII"] },
                { file: "RPG-Dungeon-Master-Optional-Lab", type: "optional", unit: 6, standards: ["CS.HS.1.1", "CS.HS.1.6", "CS.HS.3.1", "CS.HS.3.3", "CS.HS.5.2"] },
            ]
            
        };