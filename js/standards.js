// --- Colorado Computer Science Standards (high school, adopted 2024) ---
// From assets/shared/CSStandards2024.pdf. Each code is one Grade Level Expectation (GLE): CS.HS.<standard>.<GLE>.
// Tag a file with standards in curriculum.js, for example:
//     { file: "Recursion-Lab", type: "assignment", unit: 5, standards: ["CS.HS.1.2", "CS.HS.3.2"] },
// Math (mathStandards) and reading/writing (rwcStandards) codes, below the CS ones, can be mixed in the same list:
//     standards: ["CS.HS.1.8", "MA.HS.S-ID.A", "RW.H1.3.2"]
// Tagged pages show their standards as badges at the end; hovering a badge shows its description.
const csStandards = {
    // Standard 1. Computational Thinking
    "CS.HS.1.1": "Computational thinking is used to create algorithmic solutions to real-world problems.",
    "CS.HS.1.2": "Algorithms can be represented and used in different ways (e.g., languages, diagrams, pseudocode).",
    "CS.HS.1.3": "Algorithm development and use is an ongoing process that involves adapting, critiquing and troubleshooting programs and/or processes.",
    "CS.HS.1.4": "Large, complex problems can be broken down into smaller, more manageable components.",
    "CS.HS.1.5": "Abstraction is used to reduce complexity of larger problems by focusing on main ideas.",
    "CS.HS.1.6": "Data can be represented in different ways for storage and exchange.",
    "CS.HS.1.7": "Many problems appropriate for solving with a computer are organized around patterns.",
    "CS.HS.1.8": "Data from a computer program can be visually presented to better understand and articulate solutions to a problem.",

    // Standard 2. Computing Systems and Networks
    "CS.HS.2.1": "Communication between computers (and over the internet) can be configured in many different ways and consist of several hardware and software components.",
    "CS.HS.2.2": "Computer hardware, the lowest level of a computer system, consists of many different parts, each providing a specialized function.",
    "CS.HS.2.3": "Computer software is written for specific purposes.",
    "CS.HS.2.4": "Systems thinking is a way of holistically examining the various components and use cases that go into a given design.",
    "CS.HS.2.5": "Stakeholder considerations drive system design.",
    "CS.HS.2.6": "Robust computing systems require multiple methods of recovery.",
    "CS.HS.2.7": "Robust computing systems require data protection.",

    // Standard 3. Computer Programming
    "CS.HS.3.1": "The creation of a computer program requires a design process.",
    "CS.HS.3.2": "The process of programming involves solving computational problems.",
    "CS.HS.3.3": "Collaborative tools, methods and strategies can be used to design, develop and update computational artifacts.",
    "CS.HS.3.4": "Stakeholder-based design requirements and feedback are essential to a quality computational product or service.",
    "CS.HS.3.5": "Computing solutions can have impacts (personal, ethical, social, economic and cultural) based on their use.",
    "CS.HS.3.6": "Security and software licensing can present constraints and restrictions in computational design and development.",

    // Standard 4. Cybersecurity
    "CS.HS.4.1": "Confidentiality, integrity, and availability (CIA) are core principles of cybersecurity.",
    "CS.HS.4.2": "Encryption is fundamental to data security and privacy and is important in cybersecurity.",
    "CS.HS.4.3": "Anticipate, identify and understand cyber security threats from the prospective adversary (attacker) and incorporate this into a security risk profile that takes into consideration the potential damage of a compromise vs the cost and inconvenience of implementing security.",

    // Standard 5. Artificial Intelligence (AI)
    "CS.HS.5.1": "AI tools are used for solving real-world problems.",
    "CS.HS.5.2": "AI tools can be applied to produce novel creations and inspire creativity.",
    "CS.HS.5.3": "Using AI tools requires evaluation of their results and assessment of their appropriateness for specific applications.",
    "CS.HS.5.4": "The development of AI systems can create ethical and legal dilemmas that will need to be resolved.",
};


// --- Colorado Mathematics Standards (high school, 2020 Colorado Academic Standards) ---
// From teacher-notes/standards-sources/mathstandards2020.pdf, kept private. Each code is one Grade Level Expectation (GLE): MA.HS.<domain>.<cluster>,
// like MA.HS.F-IF.A. "(Modeling)" marks the ones the standards star as modeling standards.
const mathStandards = {
    // Standard 1. Number and Quantity
    "MA.HS.N-RN.A": "The Real Number System: Extend the properties of exponents to rational exponents.",
    "MA.HS.N-RN.B": "The Real Number System: Use properties of rational and irrational numbers.",
    "MA.HS.N-Q.A": "Quantities: Reason quantitatively and use units to solve problems.",
    "MA.HS.N-CN.A": "The Complex Number System: Perform arithmetic operations with complex numbers.",
    "MA.HS.N-CN.B": "The Complex Number System: Represent complex numbers and their operations on the complex plane.",
    "MA.HS.N-CN.C": "The Complex Number System: Use complex numbers in polynomial identities and equations.",
    "MA.HS.N-VM.A": "Vector & Matrix Quantities: Represent and model with vector quantities.",
    "MA.HS.N-VM.B": "Vector & Matrix Quantities: Perform operations on vectors.",
    "MA.HS.N-VM.C": "Vector & Matrix Quantities: Perform operations on matrices and use matrices in applications.",

    // Standard 2. Algebra and Functions
    "MA.HS.A-SSE.A": "Seeing Structure in Expressions: Interpret the structure of expressions.",
    "MA.HS.A-SSE.B": "Seeing Structure in Expressions: Write expressions in equivalent forms to solve problems.",
    "MA.HS.A-APR.A": "Arithmetic with Polynomials & Rational Expressions: Perform arithmetic operations on polynomials.",
    "MA.HS.A-APR.B": "Arithmetic with Polynomials & Rational Expressions: Understand the relationship between zeros and factors of polynomials.",
    "MA.HS.A-APR.C": "Arithmetic with Polynomials & Rational Expressions: Use polynomial identities to solve problems.",
    "MA.HS.A-APR.D": "Arithmetic with Polynomials & Rational Expressions: Rewrite rational expressions.",
    "MA.HS.A-CED.A": "Creating Equations: Create equations that describe numbers or relationships. (Modeling)",
    "MA.HS.A-REI.A": "Reasoning with Equations & Inequalities: Understand solving equations as a process of reasoning and explain the reasoning.",
    "MA.HS.A-REI.B": "Reasoning with Equations & Inequalities: Solve equations and inequalities in one variable.",
    "MA.HS.A-REI.C": "Reasoning with Equations & Inequalities: Solve systems of equations.",
    "MA.HS.A-REI.D": "Reasoning with Equations & Inequalities: Represent and solve equations and inequalities graphically.",
    "MA.HS.F-IF.A": "Interpreting Functions: Understand the concept of a function and use function notation.",
    "MA.HS.F-IF.B": "Interpreting Functions: Interpret functions that arise in applications in terms of the context.",
    "MA.HS.F-IF.C": "Interpreting Functions: Analyze functions using different representations.",
    "MA.HS.F-BF.A": "Building Functions: Build a function that models a relationship between two quantities.",
    "MA.HS.F-BF.B": "Building Functions: Build new functions from existing functions.",
    "MA.HS.F-LE.A": "Linear, Quadratic & Exponential Models: Construct and compare linear, quadratic, and exponential models and solve problems. (Modeling)",
    "MA.HS.F-LE.B": "Linear, Quadratic, & Exponential Models: Interpret expressions for functions in terms of the situation they model. (Modeling)",
    "MA.HS.F-TF.A": "Trigonometric Functions: Extend the domain of trigonometric functions using the unit circle.",
    "MA.HS.F-TF.B": "Trigonometric Functions: Model periodic phenomena with trigonometric functions.",
    "MA.HS.F-TF.C": "Trigonometric Functions: Prove and apply trigonometric identities.",

    // Standard 3. Data, Statistics, and Probability
    "MA.HS.S-ID.A": "Interpreting Categorical & Quantitative Data: Summarize, represent, and interpret data on a single count or measurement variable.",
    "MA.HS.S-ID.B": "Interpreting Categorical & Quantitative Data: Summarize, represent, and interpret data on two categorical and quantitative variables.",
    "MA.HS.S-ID.C": "Interpreting Categorical & Quantitative Data: Interpret linear models.",
    "MA.HS.S-IC.A": "Making Inferences & Justifying Conclusions: Understand and evaluate random processes underlying statistical experiments.",
    "MA.HS.S-IC.B": "Making Inferences & Justifying Conclusions: Make inferences and justify conclusions from sample surveys, experiments, and observational studies.",
    "MA.HS.S-CP.A": "Conditional Probability & the Rules of Probability: Understand independence and conditional probability and use them to interpret data.",
    "MA.HS.S-CP.B": "Conditional Probability & the Rules of Probability: Use the rules of probability to compute probabilities of compound events in a uniform probability model.",
    "MA.HS.S-MD.A": "Using Probability to Make Decisions: Calculate expected values and use them to solve problems.",
    "MA.HS.S-MD.B": "Using Probability to Make Decisions: Use probability to evaluate outcomes of decisions.",

    // Standard 4. Geometry
    "MA.HS.G-CO.A": "Congruence: Experiment with transformations in the plane.",
    "MA.HS.G-CO.B": "Congruence: Understand congruence in terms of rigid motions.",
    "MA.HS.G-CO.C": "Congruence: Prove geometric theorems.",
    "MA.HS.G-CO.D": "Congruence: Make geometric constructions.",
    "MA.HS.G-SRT.A": "Similarity, Right Triangles, and Trigonometry: Understand similarity in terms of similarity transformations.",
    "MA.HS.G-SRT.B": "Similarity, Right Triangles, and Trigonometry: Prove theorems involving similarity.",
    "MA.HS.G-SRT.C": "Similarity, Right Triangles, and Trigonometry: Define trigonometric ratios and solve problems involving right triangles.",
    "MA.HS.G-SRT.D": "Similarity, Right Triangles, and Trigonometry: Apply trigonometry to general triangles.",
    "MA.HS.G-C.A": "Circles: Understand and apply theorems about circles.",
    "MA.HS.G-C.B": "Circles: Find arc lengths and areas of sectors of circles.",
    "MA.HS.G-GPE.A": "Expressing Geometric Properties with Equations: Translate between the geometric description and the equation for a conic section.",
    "MA.HS.G-GPE.B": "Expressing Geometric Properties with Equations: Use coordinates to prove simple geometric theorems algebraically.",
    "MA.HS.G-GMD.A": "Geometric Measurement and Dimension: Explain volume formulas and use them to solve problems.",
    "MA.HS.G-GMD.B": "Geometric Measurement and Dimension: Visualize relationships between two-dimensional and three-dimensional objects.",
    "MA.HS.G-MG.A": "Modeling with Geometry: Apply geometric concepts in modeling situations.",
};

// --- Colorado Reading, Writing, and Communicating Standards (high school, 2020 Colorado Academic Standards) ---
// From teacher-notes/standards-sources/LAstandards2020.pdf, kept private. Each code is one Grade Level Expectation (GLE): RW.<band>.<standard>.<GLE>.
// H1 is the ninth/tenth grade band and H2 the eleventh/twelfth, like RW.H1.3.2.
const rwcStandards = {
    // Ninth / Tenth Grade, Standard 1. Oral Expression and Listening
    "RW.H1.1.1": "Respond to others' ideas, and evaluate perspective and rhetoric.",
    "RW.H1.1.2": "Organize and develop credible presentations tailored to purpose and audience.",

    // Ninth / Tenth Grade, Standard 2. Reading for All Purposes
    "RW.H1.2.1": "Analyze traditional and contemporary literary texts with scrutiny and comparison of literary elements.",
    "RW.H1.2.2": "Understand the logical progression of ideas in increasingly complex texts.",
    "RW.H1.2.3": "Utilize context, parts of speech, grammar, and word choice to understand narrative, argumentative, and informational texts.",

    // Ninth / Tenth Grade, Standard 3. Writing and Composition
    "RW.H1.3.1": "Write well-developed, unbiased arguments that are supported by substantive, valid reasoning and evidence.",
    "RW.H1.3.2": "Write informative/explanatory texts using complex ideas and organizational structures and features that are useful to audience comprehension.",
    "RW.H1.3.3": "Write engaging real or imagined narratives using multiple plot lines.",
    "RW.H1.3.4": "Use a recursive writing process to produce, publish, and update individual or shared writing projects.",

    // Ninth / Tenth Grade, Standard 4. Research Inquiry and Design
    "RW.H1.4.1": "Synthesize multiple, authoritative literary and/or informational sources, creating cohesive research projects that show an understanding of the subject.",

    // Eleventh / Twelfth Grade, Standard 1. Oral Expression and Listening
    "RW.H2.1.1": "Follow collaborative guidelines to ensure a hearing of a full range of positions on a topic or issue, and evaluate responses.",
    "RW.H2.1.2": "Integrate credible, accurate information into appropriate media and formats to meet an audience's needs.",

    // Eleventh / Twelfth Grade, Standard 2. Reading for All Purposes
    "RW.H2.2.1": "Interpret and evaluate complex literature using various critical reading strategies.",
    "RW.H2.2.2": "Interpret and evaluate complex informational texts using various critical reading strategies.",
    "RW.H2.2.3": "Understand how language influences the comprehension of narrative, argumentative, and informational texts.",

    // Eleventh / Twelfth Grade, Standard 3. Writing and Composition
    "RW.H2.3.1": "Write thoughtful, well-developed arguments that support knowledgeable and significant claims, anticipating and addressing the audience's values and biases.",
    "RW.H2.3.2": "Write informative/explanatory texts to examine and convey complex ideas through the effective selection, organization, and analysis of content.",
    "RW.H2.3.3": "Write engaging and significant real or imagined narratives that build toward a particular tone or outcome.",
    "RW.H2.3.4": "Use a recursive writing process to produce, publish, and update individual or shared writing projects in response to ongoing feedback.",

    // Eleventh / Twelfth Grade, Standard 4. Research Inquiry and Design
    "RW.H2.4.1": "Synthesize multiple, authoritative literary and/or informational sources to answer questions or solve problems, producing well-organized and developed research projects that defend information, conclusions, and solutions.",
};

// --- AP Calculus AB/BC (College Board course and exam description, teacher-notes/standards-sources/ap-calculus-ab-and-bc-course-and-exam-description.pdf, kept private) ---
// The enduring understandings for the three big ideas: Change (CHA), Limits (LIM), Analysis of Functions (FUN).
// "(BC only)" marks the ones taught only in Calculus BC.
const apStandards = {
    // Big Idea 1: Change
    "AP.CALC.CHA-1": "Calculus allows us to generalize knowledge about motion to diverse problems involving change.",
    "AP.CALC.CHA-2": "Derivatives allow us to determine rates of change at an instant by applying limits to knowledge about rates of change over intervals.",
    "AP.CALC.CHA-3": "Derivatives allow us to solve real-world problems involving rates of change.",
    "AP.CALC.CHA-4": "Definite integrals allow us to solve problems involving the accumulation of change over an interval.",
    "AP.CALC.CHA-5": "Definite integrals allow us to solve problems involving the accumulation of change in area or volume over an interval.",
    "AP.CALC.CHA-6": "Definite integrals allow us to solve problems involving the accumulation of change in length over an interval. (BC only)",
    // Big Idea 2: Limits
    "AP.CALC.LIM-1": "Reasoning with definitions, theorems, and properties can be used to justify claims about limits.",
    "AP.CALC.LIM-2": "Reasoning with definitions, theorems, and properties can be used to justify claims about continuity.",
    "AP.CALC.LIM-3": "Reasoning with definitions, theorems, and properties can be used to determine a limit.",
    "AP.CALC.LIM-4": "L'Hospital's Rule allows us to determine the limits of some indeterminate forms.",
    "AP.CALC.LIM-5": "Definite integrals can be approximated using geometric and numerical methods.",
    "AP.CALC.LIM-6": "The use of limits allows us to show that the areas of unbounded regions may be finite. (BC only)",
    "AP.CALC.LIM-7": "Applying limits may allow us to determine the finite sum of infinitely many terms. (BC only)",
    "AP.CALC.LIM-8": "Power series allow us to represent associated functions on an appropriate interval. (BC only)",
    // Big Idea 3: Analysis of Functions
    "AP.CALC.FUN-1": "Existence theorems allow us to draw conclusions about a function's behavior on an interval without precisely locating that behavior.",
    "AP.CALC.FUN-2": "Recognizing that a function's derivative may also be a function allows us to develop knowledge about the related behaviors of both.",
    "AP.CALC.FUN-3": "Recognizing opportunities to apply derivative rules can simplify differentiation.",
    "AP.CALC.FUN-4": "A function's derivative can be used to understand some behaviors of the function.",
    "AP.CALC.FUN-5": "The Fundamental Theorem of Calculus connects differentiation and integration.",
    "AP.CALC.FUN-6": "Recognizing opportunities to apply knowledge of geometry and mathematical rules can simplify integration.",
    "AP.CALC.FUN-7": "Solving differential equations allows us to determine functions and develop models.",
    "AP.CALC.FUN-8": "Solving an initial value problem allows us to determine an expression for the position of a particle moving in the plane. (BC only)",
};

// --- AP Statistics (College Board course and exam description, teacher-notes/standards-sources/ap-statistics-course-and-exam-description.pdf, kept private) ---
// This framework is organized by unit and topic (no enduring understandings), so each code is one topic: AP.STAT.<unit>.<topic>.
const apStatsStandards = {
    // Unit 1: Exploring One-Variable Data and Collecting Data
    "AP.STAT.1.1": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Introducing Statistics: What Can We Learn from Data?.",
    "AP.STAT.1.2": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Variables.",
    "AP.STAT.1.3": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Tabular Representation and Summary Statistics for One Categorical Variable.",
    "AP.STAT.1.4": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Graphical Representations for One Categorical Variable.",
    "AP.STAT.1.5": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Graphical Representations for One Quantitative Variable.",
    "AP.STAT.1.6": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Descriptions for One Quantitative Variable Distributions.",
    "AP.STAT.1.7": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Summary Statistics for One Quantitative Variable.",
    "AP.STAT.1.8": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Graphical Representations of Summary Statistics for One Quantitative Variable.",
    "AP.STAT.1.9": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Comparisons of the Distributions for One Quantitative Variable.",
    "AP.STAT.1.10": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): The Investigative Question Revisited and Data Collection.",
    "AP.STAT.1.11": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Random Sampling.",
    "AP.STAT.1.12": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Potential Problems with Sampling.",
    "AP.STAT.1.13": "AP Statistics Unit 1 (Exploring One-Variable Data and Collecting Data): Experimental Design.",
    // Unit 2: Probability, Random Variables, and Probability Distributions
    "AP.STAT.2.1": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): Tabular and Graphical Representations for the Distributions of Two Categorical Variables.",
    "AP.STAT.2.2": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): Summary Statistics for Two Categorical Variables.",
    "AP.STAT.2.3": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): Estimating Probabilities Using Simulation.",
    "AP.STAT.2.4": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): Introduction to Probability.",
    "AP.STAT.2.5": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): Mutually Exclusive Events.",
    "AP.STAT.2.6": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): Conditional Probability.",
    "AP.STAT.2.7": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): Independent Events and Unions of Events.",
    "AP.STAT.2.8": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): Introduction to Random Variables and Probability Distributions.",
    "AP.STAT.2.9": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): Parameters of Random Variables.",
    "AP.STAT.2.10": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): The Binomial Distribution.",
    "AP.STAT.2.11": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): The Normal Distribution.",
    "AP.STAT.2.12": "AP Statistics Unit 2 (Probability, Random Variables, and Probability Distributions): Sampling Distributions and the Central Limit Theorem.",
    // Unit 3: Inference for Categorical Data: Proportions
    "AP.STAT.3.1": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Estimators.",
    "AP.STAT.3.2": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Sampling Distributions for Sample Proportions.",
    "AP.STAT.3.3": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Constructing a Confidence Interval for a Population Proportion.",
    "AP.STAT.3.4": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Justifying a Claim Based on a Confidence Interval for a Population Proportion.",
    "AP.STAT.3.5": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Setting Up a Test for a Population Proportion.",
    "AP.STAT.3.6": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): p-Values.",
    "AP.STAT.3.7": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Carrying Out a Test for a Population Proportion.",
    "AP.STAT.3.8": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Potential Errors When Performing Tests.",
    "AP.STAT.3.9": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Sampling Distributions for the Difference Between Sample Proportions.",
    "AP.STAT.3.10": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Constructing a Confidence Interval for the Difference Between Two Population Proportions.",
    "AP.STAT.3.11": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Proportions.",
    "AP.STAT.3.12": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Setting Up a Test for the Difference Between Two Population Proportions.",
    "AP.STAT.3.13": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Carrying Out a Test for the Difference Between Two Population Proportions.",
    "AP.STAT.3.14": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Setting Up a Chi-Square Test for Homogeneity or Independence.",
    "AP.STAT.3.15": "AP Statistics Unit 3 (Inference for Categorical Data: Proportions): Carrying Out a Chi-Square Test for Homogeneity or Independence.",
    // Unit 4: Inference for Quantitative Data: Means
    "AP.STAT.4.1": "AP Statistics Unit 4 (Inference for Quantitative Data: Means): Sampling Distributions for Sample Means.",
    "AP.STAT.4.2": "AP Statistics Unit 4 (Inference for Quantitative Data: Means): Constructing a Confidence Interval for a Population Mean or Population Mean Difference.",
    "AP.STAT.4.3": "AP Statistics Unit 4 (Inference for Quantitative Data: Means): Justifying a Claim Based on a Confidence Interval for a Population Mean or Population Mean Difference.",
    "AP.STAT.4.4": "AP Statistics Unit 4 (Inference for Quantitative Data: Means): Setting Up a Test for a Population Mean or Population Mean Difference.",
    "AP.STAT.4.5": "AP Statistics Unit 4 (Inference for Quantitative Data: Means): Carrying Out a Test for a Population Mean or Population Mean Difference.",
    "AP.STAT.4.6": "AP Statistics Unit 4 (Inference for Quantitative Data: Means): Sampling Distributions for the Difference Between Two Sample Means.",
    "AP.STAT.4.7": "AP Statistics Unit 4 (Inference for Quantitative Data: Means): Constructing a Confidence Interval for the Difference Between Two Population Means.",
    "AP.STAT.4.8": "AP Statistics Unit 4 (Inference for Quantitative Data: Means): Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Means.",
    "AP.STAT.4.9": "AP Statistics Unit 4 (Inference for Quantitative Data: Means): Setting Up a Test for the Difference Between Two Population Means.",
    "AP.STAT.4.10": "AP Statistics Unit 4 (Inference for Quantitative Data: Means): Carrying Out a Test for the Difference Between Two Population Means.",
    // Unit 5: Regression Analysis
    "AP.STAT.5.1": "AP Statistics Unit 5 (Regression Analysis): Graphical Representations Between Two Quantitative Variables.",
    "AP.STAT.5.2": "AP Statistics Unit 5 (Regression Analysis): Correlation.",
    "AP.STAT.5.3": "AP Statistics Unit 5 (Regression Analysis): Linear Regression Models.",
    "AP.STAT.5.4": "AP Statistics Unit 5 (Regression Analysis): Residuals.",
    "AP.STAT.5.5": "AP Statistics Unit 5 (Regression Analysis): Least-Squares Regression.",
};

// --- Linear Algebra Topics (college course MAT 2540, teacher-notes/standards-sources/linearalgebra-courseoutline.pdf, kept private) ---
// One code per topic in the course's recommended topical outline, LINALG.<Roman numeral>.
const linearAlgebraStandards = {
    "LINALG.I": "Linear Algebra Topics: linear systems using the elimination method, determinants of matrices, and inverse matrices (coefficient and augmented matrices, row operations, row echelon form, Gauss and Gauss-Jordan elimination, Cramer's Rule, elementary and inverse matrices, linear dependence and independence).",
    "LINALG.II": "Linear Algebra Topics: basic operations of matrix algebra (matrix addition and subtraction, matrix multiplication and scalar product, vector dot product, transpose of a matrix).",
    "LINALG.III": "Linear Algebra Topics: determinants (calculation, properties, and equivalency statements involving determinants and nonsingular matrices).",
    "LINALG.IV": "Linear Algebra Topics: vector spaces (subspaces, dimension, bases, spanning sets, row/column/null space, rank, lines and planes in 3-D space, linear combinations of vectors).",
    "LINALG.V": "Linear Algebra Topics: linear transformations (kernel and range, change of basis, composition, singular value decomposition, LU decomposition).",
    "LINALG.VI": "Linear Algebra Topics: eigenvalues and eigenvectors (similar matrices, eigenspaces, diagonalization, and their applications).",
    "LINALG.VII": "Linear Algebra Topics: formal mathematical proofs (direct proof, proof by contradiction, proof by contrapositive).",
    "LINALG.VIII": "Linear Algebra Topics: problems involving inner products (orthonormal bases, inner product spaces).",
    "LINALG.IX": "Linear Algebra Topics: application problems (Markov chains, balancing chemical equations, image processing, machine learning, error detecting and correcting codes, projections and translations).",
};
