// --- Student Resources ---
// The "Resources" button in the bottom right corner of every page opens a window with these links,
// sorted into tabs by section.
//
// To add a link, add a line inside the brackets below with:
//     name: the text students see
//     url: the full web address, starting with https://
//     description: (optional) a few words about what it's for
//     section: (optional) the tab it goes in, like "Coding". Links with no section go in "General".
//     tag: (optional) a label shown on the right, like "course", "exercises", "game", or "tool"
//          (those four have set colors; any other word works too and gets a color of its own)
// A new section name makes a new tab. Tabs show up in the order their first link appears in this
// list, and links show up in list order inside each tab. Links always open in a new tab.

const studentResources = [

    { name: "MIT Terminus", url: "https://web.mit.edu/mprat/Public/web/Terminus/Web/main.html", description: "A text-based adventure game to learn out about the terminal", section: "Pi's and Python", tag: "game" },    
    { name: "Harvard's CS50P", url: "https://cs50.harvard.edu/python/", description: "Introductory Python course from Harvard that is the basis for Pi's and Python", section: "Pi's and Python", tag: "course" },
    { name: "Python Tutor", url: "https://pythontutor.com/visualize.html#mode=edit", description: "Step through code and see your variables in your Python Program", section: "Pi's and Python", tag: "tool" },
    { name: "Python Essentials 1", url: "https://edube.org/study/pe1", description: "Study for the PCEP", section: "Pi's and Python", tag: "course" },
    { name: "CodingBat Python", url: "https://codingbat.com/python", description: "Practice Python programming with these problems", section: "Pi's and Python", tag: "exercises" },
    { name: "Practice Python", url: "https://www.practicepython.org/", description: "Exercises to practice Python with answers", section: "Pi's and Python", tag: "exercises" },
    { name: "Exercism", url: "https://exercism.org/", description: "Practice programming in any language", section: "Pi's and Python", tag: "exercises" },
    { name: "W3 Schools Python Exercises", url: "https://www.w3schools.com/python/python_exercises.asp", description: "Answer questions about Python in multiple interactive formats", section: "Pi's and Python", tag: "exercises" },
    { name: "Code Wars", url: "https://www.codewars.com/", description: "Python katas at multiple difficulty levels", section: "Pi's and Python", tag: "exercises" },
    { name: "Code Combat", url: "https://codecombat.com/play", description: "Learn Python or JavaScript by defeating dungeons", section: "Pi's and Python", tag: "exercises" },
    { name: "How to Think Like a Computer Scientist", url: "https://runestone.academy/ns/books/published/thinkcspy/index.html", description: "Online textbook and interactive modules to learn and practice Python", section: "Pi's and Python", tag: "course" },
    { name: "Automate the Boring Stuff with Python", url: "https://automatetheboringstuff.com/3e/", description: "Online version of the textbook that includes projects and exercises", section: "Pi's and Python", tag: "course" },

    { name: "Java Tutor", url: "https://pythontutor.com/java.html#", description: "Step through code and see your variables in your Java Program", section: "Data Structures and Algorithms", tag: "tool" },
    { name: "CodingBat Java", url: "https://codingbat.com/java", description: "Practice Java programming with these problems", section: "Data Structures and Algorithms", tag: "exercises" },
    { name: "Exercism", url: "https://exercism.org/", description: "Practice programming in any language", section: "Data Structures and Algorithms", tag: "exercises" },
    { name: "Kattis", url: "https://open.kattis.com/", description: "Solve small programming challenges in Java", section: "Data Structures and Algorithms", tag: "exercises" },
    { name: "CSAwesome", url: "https://runestone.academy/ns/books/published/csawesome/index.html", description: "Interactive textbook on Java fundamentals", section: "Data Structures and Algorithms", tag: "course" },
    { name: "Robocode", url: "https://robocode.sourceforge.io/", description: "Practice programming in Java to battle others using robots", section: "Data Structures and Algorithms", tag: "game" },
    { name: "AlgoRythmics", url: "https://www.youtube.com/@AlgoRythmics/videos", description: "Watch dancers act out common sorting algorithms", section: "Data Structures and Algorithms", tag: "course" },
    { name: "Open Data Structures", url: "https://opendatastructures.org/ods-java/", description: "Online textbook on common data structures in Java", section: "Data Structures and Algorithms", tag: "course" },
    { name: "Think Data Structures", url: "https://greenteapress.com/thinkdast/html/index.html", description: "Another free online textbook", section: "Data Structures and Algorithms", tag: "course" },

    
    { name: "Learn Git Branching", url: "https://learngitbranching.js.org/", description: "Visualize Git commands to practice branching", section: "Software Engineering", tag: "game" },
    { name: "SQLBolt", url: "https://sqlbolt.com/", description: "Learn SQL queries with this interactive site", section: "Software Engineering", tag: "exercises" },
    { name: "SQL Murder Mystery", url: "https://mystery.knightlab.com/", description: "Practice SQL queries by solving this murder mystery", section: "Software Engineering", tag: "game" },
    { name: "SQL Police Department", url: "https://sqlpd.com/", description: "More murder mysteries to solve", section: "Software Engineering", tag: "game" },
    { name: "JSRobot", url: "https://github.com/reaalkhalil/JSRobot", description: "A platformer you play by coding in JavaScript", section: "Software Engineering", tag: "game" },
    { name: "Untrusted Game", url: "https://untrustedgame.com/", description: "Escape from Dr. Eval with JavaScript", section: "Software Engineering", tag: "game" },
    { name: "Jamstack Attack", url: "hhttps://jamstack-attack.herokuapp.com/#", description: "Mini-games to practice Frontend Development", section: "Software Engineering", tag: "game" },
    

    { name: "Learn Pandas - Kaggle", url: "https://www.kaggle.com/learn/pandas", description: "Practice pandas with these tutorials and exercises", section: "Foundations of AI", tag: "exercises" },
    { name: "Harvard's Introduction to AI", url: "https://cs50.harvard.edu/ai/", description: "Harvard's course on Artificial Intelligence with Python", section: "Foundations of AI", tag: "course" },
    { name: "Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course", description: "Google's crash course on common data science and AI topics", section: "Foundations of AI", tag: "course" },
    { name: "Pandas Exercises", url: "https://github.com/guipsamora/pandas_exercises", description: "Practice pandas with datasets", section: "Foundations of AI", tag: "exercises" },
    { name: "TensorFlow Playground", url: "https://playground.tensorflow.org/#activation=tanh&batchSize=10&dataset=circle&regDataset=reg-plane&learningRate=0.03&regularizationRate=0&noise=0&networkShape=4,2&seed=0.22059&showTestData=false&discretize=false&percTrainData=50&x=true&y=true&xTimesY=false&xSquared=false&ySquared=false&cosX=false&sinX=false&cosY=false&sinY=false&collectStats=false&problem=classification&initZero=false&hideText=false", description: "Visualize a neural network", section: "Foundations of AI", tag: "tool" },
    { name: "Guess the Correlation", url: "https://guessthecorrelation.com/", description: "Guess the r value based on the scatterplot", section: "Foundations of AI", tag: "game" },
    { name: "Data Crime Stories", url: "https://github.com/ahmadvh/Data-Crime-Stories", description: "Can you solve these cases with Python?", section: "Foundations of AI", tag: "game" },
    { name: "Essence of Linear Algebra - 3Blue1Brown", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", description: "Learn basic linear algebra concepts", section: "Foundations of AI", tag: "course" },
    { name: "Practical Deep Learning", url: "https://course.fast.ai/", description: "Free course on machine learning with Python", section: "Foundations of AI", tag: "course" },

    
    { name: "Advent of Code", url: "https://adventofcode.com/", description: "Solve these 25 programming problems leading up to December 25th or work through previous years' challenges", section: "Looking for a Challenge?", tag: "exercises" },
    { name: "LeetCode", url: "https://leetcode.com/", description: "Practice for interviews in any language by solving these programming challenges in shorter runtime than peers", section: "Looking for a Challenge?", tag: "exercises" },
    { name: "HackerRank", url: "https://www.hackerrank.com/", description: "Similar to LeetCode", section: "Looking for a Challenge?", tag: "exercises" },
    { name: "Project Euler", url: "https://projecteuler.net/", description: "Series of math/cs problems that require math insight to solve", section: "Looking for a Challenge?", tag: "exercises" },


    { name: "Unfog", url: "https://unfogtimer.com", description: "Prioritize your tasks and use a timer to keep you on track", section: "Study Tools", tag: "tool" },
    { name: "roadmap.sh", url: "https://roadmap.sh/", description: "Find topics and courses associated with CS careers", section: "Study Tools", tag: "tool" },

    { name: "Simon Tatham's Portable Puzzle Collection", url: "https://www.chiark.greenend.org.uk/~sgtatham/puzzles/", description: "Logic puzzles to practice computational thinking", section: "Just for Fun!", tag: "game" },
    { name: "Turing Machine Game", url: "https://www.turingmachine.info/", description: "Logic puzzle game where you create code with punchcards", section: "Just for Fun!", tag: "game" },
    { name: "Nand Game", url: "https://nandgame.com/", description: "Build your own computer using nand gates", section: "Just for Fun!", tag: "game" },
    { name: "VIM Adventures", url: "https://vim-adventures.com/", description: "Practice VIM commands while playing a game", section: "Just for Fun!", tag: "game" },
    { name: "RegEx Crossword", url: "https://regexcrossword.com/", description: "Solve crosswords that fulfill regex expressions", section: "Just for Fun!", tag: "game" },
    { name: "RegexOne", url: "https://regexone.com/", description: "Learn regular expressions with this interactive site", section: "Just for Fun!", tag: "exercises" },
    { name: "Regex Golf", url: "https://alf.nu/RegexGolf?world=regex&level=r00", description: "Solve these regular expressions in the fewest number of characters", section: "Just for Fun!", tag: "exercises" },

    { name: "Nand to Tetris", url: "https://www.nand2tetris.org/", description: "Online course about building Tetris using nand gates", section: "Just for Fun!", tag: "course" },
    { name: "MOOC.FI", url: "https://www.mooc.fi/en/courses/", description: "Online courses by the University of Helsinki", section: "Just for Fun!", tag: "course" },


];
