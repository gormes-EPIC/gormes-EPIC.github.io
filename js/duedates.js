// --- Due Dates ---
// Each class's due dates. They fill in the class's Assignment Calendar (the calendar icon next to the
// class title), and a file's due date shows on the right of its row on the class page when you point
// at it.
//
// One line per assignment:
//   file      the file's name from curriculum.js (it links to that page and uses its unit)
//   due       the due date, as "YYYY-MM-DD"
//   points    how many points it's worth
//   category  shown on the calendar, like "Assignments", "WFR", or "Quiz"
//
// For something with no page on the site (a quiz, professionalism points), use `name` instead of
// `file`, and add `unit` if it belongs to one:
//   { name: "Linux Quiz", unit: 0, due: "2026-08-20", points: 12, category: "Quiz" },
//
// Leave a date as due: "" until you know it. It shows as "TBD" on the calendar and nowhere else.
//
// A class left out of this list shows "coming soon" on its calendar.
const dueDates = {
    "Pi's-and-Python": [
        { name: "Professionalism Points", due: "2026-12-11", points: 54, category: "WFR" },

        // Unit 0
        { file: "Intentions-and-Goal-setting", due: "2026-08-12", points: 30, category: "WFR" },
        { file: "Linux-Exercises", due: "2026-08-20", points: 10, category: "Assignments" },
        { file: "Over-the-Wire-Lab", due: "2026-08-14", points: 20, category: "Assignments" },
        { file: "Text-Editors-Lab", due: "2026-08-18", points: 20, category: "Assignments" },
        { file: "Meet-Your-Raspberry-Pi-Lab", due: "2026-08-20", points: 20, category: "Assignments" },
        { name: "Linux Quiz", unit: 0, due: "2026-08-20", points: 12, category: "Quiz" },

        // Unit 1
        { file: "Variables-and-Functions-Lab", due: "2026-09-03", points: 20, category: "Assignments" },
        { file: "Light-the-LED-Lab", due: "2026-09-03", points: 20, category: "Assignments" },
        { file: "Variables-and-Functions-Exercises", due: "2026-09-03", points: 10, category: "Assignments" },
        { file: "Elevator-Pitch", due: "2026-08-26", points: 30, category: "WFR" },
        { name: "Variables and Functions Quiz", unit: 1, due: "2026-09-03", points: 12, category: "Quiz" },

        // Unit 2
        { file: "If-Statement-Lab", due: "2026-09-18", points: 20, category: "Assignments" },
        { file: "Dim-the-LED-Lab", due: "2026-09-18", points: 20, category: "Assignments" },
        { file: "If-Statement-Exercises", due: "2026-09-18", points: 10, category: "Assignments" },
        { file: "Job-Research-Presentation", due: "2026-12-11", points: 30, category: "WFR" },
        { name: "If Statements Quiz", unit: 2, due: "2026-09-18", points: 12, category: "Quiz" },

        // Unit 3
        { file: "Loops-and-Data-Collections-Lab", due: "2026-10-08", points: 20, category: "Assignments" },
        { file: "Temperature-in-Color-Lab", due: "2026-10-08", points: 20, category: "Assignments" },
        { file: "Loops-and-Data-Collections-Exercises", due: "2026-10-08", points: 10, category: "Assignments" },
        { name: "Loops and Data Collections Quiz", unit: 3, due: "2026-10-08", points: 12, category: "Quiz" },

        // Unit 4
        { file: "Fun-With-Objects-Lab", due: "2026-10-29", points: 20, category: "Assignments" },
        { file: "Digital-Slot-Machine-Lab", due: "2026-10-29", points: 20, category: "Assignments" },
        { file: "Object-Exericses", due: "2026-10-29", points: 10, category: "Assignments" },
        { file: "Mid-term-WFR-Reflection", due: "2026-10-14", points: 30, category: "WFR" },
        { file: "Preparing-for-the-Interview", due: "2026-10-21", points: 30, category: "WFR" },
        { name: "Objects Quiz", unit: 4, due: "2026-10-29", points: 12, category: "Quiz" },

        // Unit 5
        { file: "Recursion-Lab", due: "2026-11-12", points: 20, category: "Assignments" },
        { file: "Binary-Display-Lab", due: "2026-11-12", points: 20, category: "Assignments" },
        { file: "Recursion-Exercises", due: "2026-11-12", points: 10, category: "Assignments" },
        // Effective Collaboration's page is commented out in curriculum.js, so it's listed by name.
        { name: "Effective Collaboration", unit: 5, due: "2026-11-04", points: 30, category: "WFR" },
        { name: "Recursion Quiz", unit: 5, due: "2026-11-12", points: 12, category: "Quiz" },

        // Unit 6
        { file: "Final-Project", due: "2026-12-11", points: 40, category: "Assignments" },
        { file: "Creating-a-Resume", due: "2026-12-11", points: 30, category: "WFR" },
        { file: "Update-Your-Portfolio", due: "2026-12-09", points: 30, category: "WFR" },
    ],

    "Data-Structures-and-Algorithms": [
        { name: "Professionalism Points", due: "", points: 54, category: "WFR" },

        // Labs
        { file: "Object-Review-Lab", due: "", points: 20, category: "Assignments" },
        { file: "Object-Oriented-Programming-Principles-Lab", due: "", points: 20, category: "Assignments" },
        { file: "Quad-Sorts-Lab", due: "", points: 30, category: "Assignments" },
        { file: "Stack-and-Queue-Lab", due: "", points: 20, category: "Assignments" },
        { file: "Reverse-Polish-Notation-Lab", due: "", points: 20, category: "Assignments" },
        { file: "ArrayList-Lab", due: "", points: 30, category: "Assignments" },
        { file: "Doubly-Linked-List-Lab", due: "", points: 30, category: "Assignments" },
        { file: "Binary-Search-Tree-Lab", due: "", points: 30, category: "Assignments" },
        { file: "Priority-Queue-Lab", due: "", points: 30, category: "Assignments" },
        { file: "Graphs-Lab", due: "", points: 30, category: "Assignments" },
        // These two pages are commented out in curriculum.js, so they're listed by name. Once a page is
        // added back to curriculum.js, swap name: for file: (Maze-Solver-Lab, Data-Utility-Lab) to link it.
        { name: "Maze Solver Lab", due: "", points: 30, category: "Assignments" },
        { name: "Data Utility Lab", due: "", points: 20, category: "Assignments" },

        // Exercises
        { file: "Objects-and-OOP-Exercises", due: "", points: 10, category: "Assignments" },
        { file: "Big-O-Notation-and-Sorting-Algorithms-Exercises", due: "", points: 10, category: "Assignments" },
        { file: "Stack-and-Queue-Exercises", due: "", points: 10, category: "Assignments" },
        { file: "List-Exercises", due: "", points: 10, category: "Assignments" },
        { file: "BST-and-AVL-Tree-Exercises", due: "", points: 10, category: "Assignments" },
        { file: "Heap-Exercises", due: "", points: 10, category: "Assignments" },
        { file: "Graph-Exercises", due: "", points: 10, category: "Assignments" },

        // Quizzes (no pages on the site)
        { name: "Objects and OOP Quiz", unit: 0, due: "", points: 12, category: "Quiz" },
        { name: "Searching and Sorting Quiz", unit: 1, due: "", points: 12, category: "Quiz" },
        { name: "Stack and Queue Quiz", unit: 2, due: "", points: 12, category: "Quiz" },
        { name: "List Quiz", unit: 3, due: "", points: 12, category: "Quiz" },
        { name: "Trees and Heaps Quiz", unit: 4, due: "", points: 12, category: "Quiz" },
        { name: "Graphs Quiz", unit: 5, due: "", points: 12, category: "Quiz" },

        // WFR (no pages on the site yet; add unit: N to show a unit on the calendar)
        { name: "Technical Writing", due: "", points: 30, category: "WFR" },
        { name: "CS News Presentation", due: "", points: 30, category: "WFR" },
        { file: "Writing-a-Cover-Letter", due: "", points: 30, category: "WFR" },
        { file: "Mid-term-WFR-Reflection", due: "", points: 30, category: "WFR" },
        { name: "My Strengths and Weaknesses", due: "", points: 30, category: "WFR" },
        { name: "Technical Interview Practice", due: "", points: 30, category: "WFR" },
        { name: "Resume", due: "", points: 30, category: "WFR" },
        { name: "Portfolio", due: "", points: 30, category: "WFR" },
    ],

    "Software-Engineering": [
        // Unit 0
        { file: "Intentions-and-Goal-setting", due: "2026-08-11", points: 30, category: "WFR" },
        { file: "Blockbuster-Lab", due: "2026-08-17", points: 20, category: "Assignments" },
        { file: "Style-Guides-and-Great-READMEs", due: "2026-08-19", points: 10, category: "Assignments" },
        { file: "Advanced-Git-Lab", due: "2026-08-25", points: 20, category: "Assignments" },
        { file: "Cowsay-ENV-Lab", due: "2026-08-27", points: 20, category: "Assignments" },
        { file: "Currency-Translator-Lab", due: "2026-08-31", points: 20, category: "Assignments" },

        // Unit 1
        { file: "Setting-Up-a-Database-Lab", due: "2026-09-02", points: 20, category: "Assignments" },
        { file: "No-Silver-Bullets-Discussion", due: "2026-09-02", points: 10, category: "Assignments" },
        { file: "Manipulating-a-Database-Lab", due: "2026-09-09", points: 20, category: "Assignments" },
        { file: "Database-Design", due: "2026-09-17", points: 10, category: "Assignments" },
        { file: "Response-to-Guest-Speaker", due: "2026-09-17", points: 30, category: "WFR" },
        { file: "SQLite-with-Python-Lab", due: "2026-09-21", points: 20, category: "Assignments" },
        { file: "Section-230", due: "2026-09-23", points: 30, category: "WFR" },
        { file: "Database-Implementation-Lab", due: "2026-09-25", points: 20, category: "Assignments" },

        // Unit 2
        { file: "Requests-and-Using-APIs-Lab", due: "2026-10-23", points: 20, category: "Assignments" },
        { file: "Creating-an-API-Lab", due: "2026-10-30", points: 20, category: "Assignments" },

        // Unit 3
        { file: "Job-Application", due: "2026-11-11", points: 30, category: "WFR" },
        { file: "Team-Charter", due: "2026-11-13", points: 30, category: "WFR" },
        { file: "API-Contract", due: "2026-11-19", points: 20, category: "Assignments" },
        { file: "Data-Design-Diagram", due: "2026-11-19", points: 10, category: "Assignments" },
    ],
};
