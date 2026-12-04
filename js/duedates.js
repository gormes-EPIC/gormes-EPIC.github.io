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
        { file: "Computational-Thinking-Pre-Assesment", due: "2026-08-12", points: 0, category: "Assignments" },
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
        { file: "Intentions-and-Goal-setting", due: "2027-01-06", points: 30, category: "WFR" },
        { file: "Objects-and-OOP-Exercises", due: "2027-01-21", points: 10, category: "Assignments" },
        { file: "Object-Review-Lab", due: "2027-01-21", points: 20, category: "Assignments" }, 
        { file: "Object-Oriented-Programming-Principles-Lab", due: "2027-01-21", points: 20, category: "Assignments" },
        { file: "My-Strengths-and-Weaknesses", due: "2027-01-14", unit: 0, points: 30, category: "WFR" },
        { name: "Objects and OOP Quiz", unit: 0, due: "2027-01-21", points: 12, category: "Quiz" },

        { file: "Career-Research", due: "2027-02-17", points: 30, unit: 1, category: "WFR" },
        { file: "State-of-the-Art", due: "2027-01-29", unit: 1, points: 30, category: "WFR" },
        { file: "Big-O-Notation-and-Sorting-Algorithms-Exercises", due: "2027-02-04", points: 10, category: "Assignments" },
        { file: "Quad-Sorts-Lab", due: "2027-02-04", points: 30, category: "Assignments" },
        { name: "Searching and Sorting Quiz", unit: 1, due: "2027-02-04", points: 12, category: "Quiz" },

        // Feb 25: Unit 2 quiz
        { file: "Stack-and-Queue-Exercises", due: "2027-02-25", points: 10, category: "Assignments" },
        { file: "Stack-and-Queue-Lab", due: "2027-02-25", points: 20, category: "Assignments" },
        { file: "Reverse-Polish-Notation-Lab", due: "2027-02-25", points: 20, category: "Assignments" },
        { name: "Stack and Queue Quiz", unit: 2, due: "2027-02-25", points: 12, category: "Quiz" },

        { file: "Mid-term-WFR-Reflection", due: "2027-03-10", unit: 3, points: 30, category: "WFR" },
        { file: "List-Exercises", due: "2027-03-18", points: 10, category: "Assignments" },
        { file: "ArrayList-Lab", due: "2027-03-18", points: 30, category: "Assignments" },
        { file: "Doubly-Linked-List-Lab", due: "2027-03-18", points: 30, category: "Assignments" },
        { name: "List Quiz", unit: 3, due: "2027-03-18", points: 12, category: "Quiz" },

        // Apr 23: Unit 4 quiz
        { file: "Practice-a-Technical-Interview", due: "2027-04-08", unit: 4, points: 30, category: "WFR" },
        { file: "BST-and-AVL-Tree-Exercises", due: "2027-04-23", points: 10, category: "Assignments" },
        { file: "Binary-Search-Tree-Lab", due: "2027-04-23", points: 30, category: "Assignments" },
        { file: "Priority-Queue-Lab", due: "2027-04-23", points: 30, category: "Assignments" },
        { file: "Heap-Exercises", due: "2027-04-23", points: 10, category: "Assignments" },
        { name: "Trees and Heaps Quiz", unit: 4, due: "2027-04-23", points: 12, category: "Quiz" },

        // May 13: Unit 5 quiz
        { file: "Refining-Your-Resume", due: "2027-04-27", points: 30, category: "WFR", unit: 5},
        { file: "Graphs-Lab", due: "2027-05-13", points: 30, category: "Assignments" },
        { file: "Graph-Exercises", due: "2027-05-13", points: 10, category: "Assignments" },
        { name: "Graphs Quiz", unit: 5, due: "2027-05-13", points: 12, category: "Quiz" },
        { name: "Professionalism Points", due: "2027-05-13", points: 54, category: "WFR" },
        { file: "Update-Your-Portfolio", due: "2027-05-13", unit: 5 , points: 30, category: "WFR" },

        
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
        { file: "Implementing-Adversarial-Simon", due: "2026-12-02", points: 40, category: "Assignments"},
        { file: "Update-Your-Portfolio", due: "2026-12-10", points: 30, category: "WFR" }
    ],
    "Foundations-of-AI": [
        { name: "Professionalism Points", due: "2027-05-12", points: 57, category: "WFR" },

        // Unit 0
        { file: "Math-Background-Pre-assessment", due: "2027-01-05", points: 0, category: "Assignments" },
        { file: "Statistics-and-Matrices-Math-Practice", due: "2027-01-22", points: 10, category: "Assignments" },
        { file: "Images-Are-Just-Arrays-Lab", due: "2027-01-22", points: 20, category: "Assignments" },
        { file: "Data-Scavenger-Hunt-Activity", due: "2027-01-22", points: 10, category: "Assignments" },
        { file: "Answering-a-Research-Question-with-Data-Lab", due: "2027-01-22", points: 20, category: "Assignments" },
        { file: "Data-as-Argument", due: "2027-01-13", points: 30, category: "WFR" },

        // Unit 1
        { file: "Distance-Probability-and-Loss-Math-Practice", due: "2027-02-11", points: 10, category: "Assignments" },
        { file: "Customer-Personas-with-K-Means-Lab", due: "2027-02-11", points: 10, category: "Assignments" },
        { file: "Titanic-Survival-Classification-Lab", due: "2027-02-11", points: 20, category: "Assignments" },
        { file: "The-5-Whys", due: "2027-02-03", points: 30, category: "WFR" },

        // Unit 2
        { file: "How-Networks-Learn-Math-Practice", due: "2027-03-04", points: 10, category: "Assignments" },
        { file: "Build-a-Neural-Network-by-Hand-Lab", due: "2027-03-04", points: 20, category: "Assignments" },
        { file: "Ticket-Price-Regression-in-Keras-Lab", due: "2027-03-04", points: 20, category: "Assignments" },
        { file: "Why-Did-the-Model-Say-No-Lab", due: "2027-03-04", points: 20, category: "Assignments" },
        { file: "Creating-an-Adversarial-Game-Lab", due: "2027-03-04", points: 20, category: "Assignments" },
        { file: "Weapons-of-Math-Destruction", due: "2027-02-24", points: 30, category: "WFR" },

        // Unit 3
        { file: "Convolution-and-Trade-offs-Math-Practice", due: "2027-04-01", points: 10, category: "Assignments" },
        { file: "Is-It-a-Cat-Lab", due: "2027-04-01", points: 20, category: "Assignments" },
        { file: "Tune-It-for-a-Purpose-Lab", due: "2027-04-01", points: 20, category: "Assignments" },
        { file: "Creating-a-Resume", due: "2027-03-17", points: 30, category: "WFR" },

        // Unit 4
        { file: "Probability-and-Sampling-Math-Practice", due: "2027-04-22", points: 10, category: "Assignments" },
        { file: "Embeddings-and-Sets-Math-Practice", due: "2027-04-22", points: 10, category: "Assignments" },
        { file: "Talking-to-and-Adjusting-an-LLM-Lab", due: "2027-04-22", points: 20, category: "Assignments" },
        { file: "Update-Your-Portfolio", due: "2027-04-07", points: 30, category: "WFR" },

        // Unit 5
        { file: "Final-Project", due: "2027-05-14", points: 40, category: "Assignments" },
    ],
};
