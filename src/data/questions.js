export const javaQuestions = [
  {
    id: 1,
    question: "Which keyword is used to create a subclass (inherit a class) in Java?",
    options: ["implements", "extends", "inherits", "super"],
    correctAnswer: "extends",
  },
  {
    id: 2,
    question: "What is the default value of a boolean variable in a Java class?",
    options: ["true", "false", "0", "null"],
    correctAnswer: "false",
  },
  {
    id: 3,
    question: "Which method serves as the entry point for a standard Java application?",
    options: [
      "public void start()",
      "public static void main(String[] args)",
      "static void run()",
      "public int main()",
    ],
    correctAnswer: "public static void main(String[] args)",
  },
  {
    id: 4,
    question: "Which of the following is NOT a primitive data type in Java?",
    options: ["int", "double", "String", "char"],
    correctAnswer: "String",
  },
  {
    id: 5,
    question: "Which keyword prevents a variable's value from being reassigned in Java?",
    options: ["static", "const", "final", "abstract"],
    correctAnswer: "final",
  },
];

export const pythonQuestions = [
  {
    id: 1,
    question: "Which keyword is used to define a function in Python?",
    options: ["func", "define", "def", "function"],
    correctAnswer: "def",
  },
  {
    id: 2,
    question: "What will len([10, 20, 30, 40]) return in Python?",
    options: ["3", "4", "40", "Error"],
    correctAnswer: "4",
  },
  {
    id: 3,
    question: "Which Python data type is ordered, immutable, and written with parentheses?",
    options: ["List", "Dictionary", "Tuple", "Set"],
    correctAnswer: "Tuple",
  },
  {
    id: 4,
    question: "What is the output of print(2 ** 3) in Python?",
    options: ["6", "8", "9", "5"],
    correctAnswer: "8",
  },
  {
    id: 5,
    question: "Which symbol begins a single-line comment in Python?",
    options: ["//", "/*", "#", "--"],
    correctAnswer: "#",
  },
];

export const generalKnowledgeQuestions = [
  {
    id: 1,
    question: "Which planet in our solar system is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars",
  },
  {
    id: 2,
    question: "What does HTTP stand for on the World Wide Web?",
    options: [
      "HyperText Transfer Protocol",
      "High Transmission Text Process",
      "Hyperlink Tracking Terminal Program",
      "Host Transfer Transport Protocol",
    ],
    correctAnswer: "HyperText Transfer Protocol",
  },
  {
    id: 3,
    question: "Which ocean is the largest and deepest on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    correctAnswer: "Pacific Ocean",
  },
  {
    id: 4,
    question: "Who wrote the classic play 'Romeo and Juliet'?",
    options: [
      "Charles Dickens",
      "William Shakespeare",
      "Jane Austen",
      "Mark Twain",
    ],
    correctAnswer: "William Shakespeare",
  },
  {
    id: 5,
    question: "What is the chemical symbol for the element Gold?",
    options: ["Gd", "Go", "Ag", "Au"],
    correctAnswer: "Au",
  },
];

export const quizCategories = [
  {
    id: "java",
    name: "Java",
    themeVariant: "pink-plum",
    subtitle:
      "Master object-oriented principles, JVM foundations, data types, and clean class architecture.",
    questionCount: javaQuestions.length,
    durationMinutes: 10,
    questions: javaQuestions,
  },
  {
    id: "python",
    name: "Python",
    themeVariant: "pink-purple",
    subtitle:
      "Explore expressive syntax, immutable tuples, dynamic functions, and Pythonic operators.",
    questionCount: pythonQuestions.length,
    durationMinutes: 10,
    questions: pythonQuestions,
  },
  {
    id: "general-knowledge",
    name: "General Knowledge",
    themeVariant: "pink-gold",
    subtitle:
      "Challenge your global awareness across astronomy, literature, world geography, and technology.",
    questionCount: generalKnowledgeQuestions.length,
    durationMinutes: 10,
    questions: generalKnowledgeQuestions,
  },
];
