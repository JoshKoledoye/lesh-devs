import { useEffect, useState } from 'react'
import CodeBlock from './CodeBlock'

const JAVA_LEVELS = [
 
 {
    id: 1,
    levelTag: 'LEVEL 01',
    title: 'History, JVM Architecture & Why Java Powers Intro Courses & Industry',
    summary:
      'Created in the mid-1990s by James Gosling and team at Sun Microsystems, Java runs on the Java Virtual Machine (JVM). Instead of compiling straight to one CPU’s machine code, Java compiles into portable bytecode that the JVM loads, verifies, optimizes, and executes.',
    sections: [
      {
        heading: 'From Oak to Java & JDK vs. JRE vs. JVM',
        body: 'Java started around 1991 as "Oak" at Sun Microsystems (led by James Gosling) and was officially released in 1995. When people say "Java," it helps to separate three layers: the JDK (Java Development Kit—compiler javac, debugger, tools, plus the runtime), the JRE/runtime libraries (standard classes like java.lang and java.util), and the JVM (the abstract execution engine that actually runs your compiled .class bytecode on Windows, macOS, or Linux).',
      },
      {
        heading: 'Compilation Pipeline: .java → .class Bytecode',
        body: 'When you write Main.java, the javac compiler checks syntax and types and outputs Main.class containing JVM bytecode—compact, stack-based instructions (like iload, iadd, invokevirtual). Because bytecode targets the JVM specification rather than x86 or ARM directly, the same .class file or .jar archive can move across machines that have a compatible JVM.',
      },
      {
        heading: 'Class Loader Subsystem (Loading, Linking & Initialization)',
        body: 'Before a method runs, the JVM’s Class Loader brings types in lazily using delegation (Bootstrap → Platform/Extension → Application class loaders). Linking then does three crucial checks: Verification (rejects corrupted or unsafe bytecode so memory safety holds), Preparation (allocates static fields and sets default zero values), and Resolution (connects symbolic references). Finally, Initialization runs static blocks and static field assignments.',
      },
      {
        heading: 'JVM Runtime Memory Areas (Heap, Stacks & Metaspace)',
        body: 'Inside a running JVM, memory is split so threads stay safe and predictable. Each thread gets its own JVM Stack (frames for method calls, local variables, and operand stacks), a Program Counter (PC) register (current bytecode instruction), and a Native Method Stack (for JNI/native calls). Shared across threads are the Heap (where objects and arrays live) and the Method Area / Metaspace (class metadata, constant pools, and method code).',
      },
      {
        heading: 'Execution Engine: Interpreter, JIT Compiler & Garbage Collection',
        body: 'At startup, the JVM interprets bytecode immediately so launch times stay snappy. As code runs, profilers spot "hot" loops and methods and hand them to the Just-In-Time (JIT) compiler (such as C2/Tiered compilation in HotSpot) to translate them into native machine code with optimizations like inlining and escape analysis. Meanwhile, the Garbage Collector (such as G1 or ZGC) tracks reachable references from GC roots and reclaims unreachable objects on the Heap so you rarely manage free() manually.',
      },
      {
        heading: 'Why This Matters in Intro CS & Real Engineering',
        body: 'In your intro course, understanding the JVM explains why a compile-time error (bad type or missing semicolon) differs from a runtime exception (NullPointerException or OutOfMemoryError). In industry—FinTech ledgers, Spring Boot APIs, Android/ART ecosystems, and big data engines—JVM tuning, heap sizing, and JIT warm-up directly affect latency and throughput.',
      },
     {
        heading: 'Famous JVM Proof: Minecraft: Java Edition',
        variant: 'minecraft',
        body: 'One of the most famous JVM programs in the world is Minecraft: Java Edition, originally created in 2009 by Swedish programmer Markus "Notch" Persson (later expanded by Mojang Studios). Its block worlds, redstone logic, and mod ecosystem show how Java’s cross-platform bytecode and rich tooling can power a game for over a decade.',
      },
    ],
    checkpoints: [
      'JDK = dev tools + runtime; JVM = the virtual machine that verifies, optimizes, and executes .class bytecode.',
      'Class loading follows Loading → Linking (Verify, Prepare, Resolve) → Initialization.',
      'Stacks and PC registers are per-thread; the Heap and class metadata/Metaspace are shared.',
      'The Execution Engine combines interpretation, JIT native compilation, and Garbage Collection.',
    ],
    code: `// Level 01: Inspecting the JVM runtime from inside Java\npublic class Main {\n    public static void main(String[] args) {\n        String creator = "James Gosling";\n        String vmName = System.getProperty("java.vm.name");\n        String vmVersion = System.getProperty("java.vm.version");\n        long maxHeapMb = Runtime.getRuntime().maxMemory() / (1024 * 1024);\n\n        System.out.println("Created by: " + creator);\n        System.out.println("JVM: " + vmName + " (" + vmVersion + ")");\n        System.out.println("Max Heap (MB): " + maxHeapMb);\n    }\n}`,
    tryTask: 'Trace what each System.getProperty / Runtime call reports, and note why maxMemory() is a JVM heap limit rather than total RAM.',
    questions: [
      {
        prompt: 'What is the main job of the bytecode Verification step during JVM linking?',
        options: [
          'To format source code indentation automatically',
          'To check that bytecode is structurally valid and type-safe before execution',
          'To convert .java files into HTML documentation',
          'To delete unused local variables from the source file',
        ],
        answer: 'To check that bytecode is structurally valid and type-safe before execution',
      },
      {
        prompt: 'Which JVM memory areas are created per thread rather than shared across all threads?',
        options: [
          'JVM Stack, PC register, and Native Method Stack',
          'Heap and Metaspace only',
          'Constant pool and garbage collector queues only',
          'Disk swap and OS page cache',
        ],
        answer: 'JVM Stack, PC register, and Native Method Stack',
      },
      {
        prompt: 'How does the JIT (Just-In-Time) compiler improve on pure bytecode interpretation?',
        options: [
          'It skips type checking during compilation',
          'It compiles frequently executed ("hot") bytecode into optimized native machine code at runtime',
          'It disables Garbage Collection permanently',
          'It stores all objects on the CPU registers instead of RAM',
        ],
        answer: 'It compiles frequently executed ("hot") bytecode into optimized native machine code at runtime',
      },
      {
        prompt: 'Which character typically ends a statement in Java?',
        options: ['A colon (:)', 'A semicolon (;)', 'A comma (,)', 'A tilde (~)'],
        answer: 'A semicolon (;)',
      },
    ],
  },
  {
    id: 2,
    levelTag: 'LEVEL 02',
    title: 'Variables, Static Types & Primitive Data Types',
    summary:
      'Unlike dynamically typed scripts, Java requires you to declare variable types up front—giving the compiler an early heads-up when types do not match.',
    sections: [
      {
        heading: 'Declaring Typed Variables',
        body: 'In Java, you state the type before the variable name, like int level = 2; or double balance = 149.99;. That type stays locked for that variable.',
      },
      {
        heading: 'Common Primitives vs. String',
        body: 'Java has built-in primitive types—such as int for whole numbers, double for decimal numbers, boolean for true or false, and char for a single character in single quotes (like \'A\'). String holds text in double quotes and is a reference type with helpful methods.',
      },
      {
        heading: 'Naming & Clean Code Habits',
        body: 'Java developers use camelCase for variable and method names (like userBalance or maxRetries) and PascalCase for class names (like BankAccount). Clear names make code much easier to read.',
      },
    ],
    checkpoints: [
      'Declare a type when creating a variable (such as int, double, boolean, or String).',
      'Use double quotes ("...") for String values and single quotes (\'...\') for a single char.',
      'Follow camelCase for variables and PascalCase for class names.',
    ],
    code: `// Level 02: Typed variables & primitives\npublic class Main {\n    public static void main(String[] args) {\n        String serviceName = "PayLedger";\n        int activeNodes = 4;\n        double feeRate = 0.015;\n        boolean isOnline = true;\n\n        System.out.println(serviceName + " online: " + isOnline);\n        System.out.println("Nodes: " + activeNodes + " | Fee: " + feeRate);\n    }\n}`,
    tryTask: 'Change activeNodes to 8 and feeRate to 0.02 in the editor, then inspect the printed output.',
    questions: [
      {
        prompt: 'Which type in Java is best suited for a whole number like 42?',
        options: ['int', 'boolean', 'char', 'String'],
        answer: 'int',
      },
      {
        prompt: 'What is the difference between double quotes ("Hi") and single quotes (\'A\') in Java?',
        options: [
          'Double quotes denote a String, while single quotes denote a single char',
          'Single quotes are for whole numbers only',
          'Double quotes are only used for comments',
          'There is no difference in Java',
        ],
        answer: 'Double quotes denote a String, while single quotes denote a single char',
      },
      {
        prompt: 'Which naming convention is standard for Java variables like itemCount?',
        options: ['camelCase', 'SCREAMING_SNAKE_CASE only', 'kebab-case', 'RandomCase'],
        answer: 'camelCase',
      },
    ],
  },
  {
    id: 3,
    levelTag: 'LEVEL 03',
    title: 'Making Decisions: if, else if, else & Comparison Operators',
    summary:
      'Intro programming courses use conditional statements and boolean comparisons (==, !=, <, >, <=, >=) so your program can pick different paths based on values.',
    sections: [
      {
        heading: 'Comparison & Logical Operators',
        body: 'Conditions compare values and produce a boolean (true or false). Use == to check equality, != for not equal, and <, <=, >, >= for ordering. Combine conditions using && (AND—both sides true), || (OR—at least one side true), and ! (NOT—flips true/false).',
      },
      {
        heading: 'if, else if & else Blocks',
        body: 'In Java, conditions go inside parentheses () and code blocks sit inside curly braces { }. Java checks if first, then any else if branches in order, and falls back to else if none match.',
      },
      {
        heading: 'Comparing Strings Safely',
        body: 'For primitives like int or double, == works as expected. For String objects, use .equals(...)—for example, choice.equals("retry")—so you compare the actual text characters rather than object references.',
      },
    ],
    checkpoints: [
      'Use == for primitive equality and .equals() when comparing String text values.',
      'Combine conditions cleanly with && (both true), || (either true), and ! (negation).',
      'Always wrap conditions in ( ) and group block statements inside { }.',
    ],
    code: `// Level 03: Course grade & pass check\npublic class Main {\n    public static void main(String[] args) {\n        int labScore = 78;\n        boolean submittedOnTime = true;\n\n        if (labScore >= 70 && submittedOnTime) {\n            System.out.println("Status: Passed lab on time!");\n        } else if (labScore >= 50) {\n            System.out.println("Status: Needs review or late check.");\n        } else {\n            System.out.println("Status: Retake lab.");\n        }\n    }\n}`,
    tryTask: 'Change labScore to 62 and submittedOnTime to false in the editor, then trace which branch runs.',
    questions: [
      {
        prompt: 'Which operator checks whether two int values are equal in Java?',
        options: ['=', '==', '!=', '&&'],
        answer: '==',
      },
      {
        prompt: 'Why is .equals() preferred over == when checking if two String variables hold the same words?',
        options: [
          '.equals() compares the character content of the strings rather than object references',
          '== only works on boolean variables',
          '.equals() converts strings into int values',
          '== causes a compile error on every String',
        ],
        answer: '.equals() compares the character content of the strings rather than object references',
      },
      {
        prompt: 'When is (a && b) true in Java?',
        options: [
          'When at least one of a or b is true',
          'Only when both a and b are true',
          'Only when both a and b are false',
          'Whenever a is false',
        ],
        answer: 'Only when both a and b are true',
      },
    ],
  },
  {
    id: 4,
    levelTag: 'LEVEL 04',
    title: 'Loops: Repeating Work with for, while & do-while',
    summary:
      'Loops repeat statements without copying code—essential for processing lists/arrays, counting steps, and running menus or retries until a stop condition is met.',
    sections: [
      {
        heading: 'The Classic for Loop',
        body: 'A for loop puts initialization, condition, and update in one header: for (int i = 0; i < 5; i++). It is ideal when you know how many times or across what range of indexes you want to step.',
      },
      {
        heading: 'while vs. do-while',
        body: 'A while loop checks its condition before each pass, so it may run zero times if the condition starts false. A do-while loop runs its body first and checks the condition at the end (ending with a semicolon after while (...);), guaranteeing at least one run.',
      },
      {
        heading: 'break & continue in Loops',
        body: 'Use break to exit a loop early once a goal or match is found, and continue to skip the rest of the current iteration and jump to the next step.',
      },
    ],
    checkpoints: [
      'for (int i = 0; i < n; i++) is a staple pattern for counted steps and index loops.',
      'while checks before running; do-while runs once before checking the condition.',
      'Use break to stop early and continue to skip to the next iteration.',
    ],
    code: `// Level 04: Counting practice reps\npublic class Main {\n    public static void main(String[] args) {\n        for (int rep = 1; rep <= 3; rep++) {\n            System.out.println("Drill #" + rep);\n        }\n\n        int attemptsLeft = 2;\n        while (attemptsLeft > 0) {\n            System.out.println("Attempts remaining: " + attemptsLeft);\n            attemptsLeft--;\n        }\n    }\n}`,
    tryTask: 'Change rep <= 3 to rep <= 5 and set attemptsLeft = 3 in the editor, then trace the output.',
    questions: [
      {
        prompt: 'How many times does the body of a do-while loop execute if the condition is false from the start?',
        options: ['0 times', '1 time', 'Infinite times', 'It will not compile'],
        answer: '1 time',
      },
      {
        prompt: 'In for (int i = 0; i < 4; i++), what are the values of i during the loop?',
        options: ['1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4', '1, 2, 3'],
        answer: '0, 1, 2, 3',
      },
      {
        prompt: 'What does break do inside a loop?',
        options: [
          'Restarts i back to 0',
          'Exits the current loop immediately',
          'Prints an error message automatically',
          'Skips only the next line while staying in the same pass',
        ],
        answer: 'Exits the current loop immediately',
      },
    ],
  },

 {
    id: 5,
    levelTag: 'LEVEL 05',
    title: 'Methods: Reusable Mini-Programs',
    summary:
      'Think of a method like a saved button on a coffee machine—you write the steps once, give it a clear name, and press it whenever you need that job done.',
    sections: [
      {
        heading: 'What Is a Method?',
        body: 'Instead of putting every single line of code inside main, you can split big jobs into smaller, named blocks called methods. A method sits inside your class and only runs when you call it by name, like greetUser();.',
      },
      {
        heading: 'Inputs (Parameters) & Outputs (return)',
        body: 'Parameters are the ingredients you hand to a method inside ( ), like String name or int score. If the method just does something (like printing text), its return type is void. If it hands back an answer (like a total price), you write the answer type (like int or double) and use the return keyword.',
      },
      {
        heading: 'Why Use static for Now?',
        body: 'Since main is marked static, any helper method you call straight from main also needs static in front of it for now. Don’t worry—once we reach classes and objects, you will see when you can drop static.',
      },
    ],
    checkpoints: [
      'A method groups reusable steps under one clear name so you stop copying and pasting code.',
      'Use void when a method does not send back a value; use a type (like int) + return when it does.',
      'Parameters go inside ( ) and act like labeled inputs passed into the method.',
    ],
    code: `// Level 05: Friendly helper methods\npublic class Main {\n    static void sayHello(String name) {\n        System.out.println("Hey, " + name + "! Welcome back.");\n    }\n\n    static int addBonus(int score, int bonus) {\n        return score + bonus;\n    }\n\n    public static void main(String[] args) {\n        sayHello("Alex");\n        int finalScore = addBonus(80, 15);\n        System.out.println("Final score: " + finalScore);\n    }\n}`,
    tryTask: 'Call sayHello with your own name and change addBonus(80, 15) to add a bigger bonus, then trace what prints.',
    questions: [
      {
        prompt: 'What return type do you use when a method only prints a message and sends no value back?',
        options: ['int', 'void', 'String', 'return'],
        answer: 'void',
      },
      {
        prompt: 'What is a parameter in a Java method?',
        options: [
          'A loop that runs forever',
          'An input value placed inside ( ) so the method can use it',
          'A special semicolon at the end of a class',
          'A comment that Java ignores',
        ],
        answer: 'An input value placed inside ( ) so the method can use it',
      },
      {
        prompt: 'What does the return keyword do inside a method?',
        options: [
          'Deletes the method after it runs',
          'Sends a value back to the code that called the method',
          'Restarts the whole program from line 1',
          'Turns a number into a String automatically',
        ],
        answer: 'Sends a value back to the code that called the method',
      },
    ],
  },

 {
    id: 6,
    levelTag: 'LEVEL 06',
    title: 'Arrays & Scanner: Lists of Data + User Input',
    summary:
      'Arrays let you keep a row of values in one variable, and Scanner lets your Java program read what the user types—two staples you will use in almost every intro lab.',
    sections: [
      {
        heading: 'Arrays: Fixed-Size Rows of Values',
        body: 'Instead of making five separate variables like grade1, grade2, grade3, an array holds them together in numbered slots starting at 0. In Java, the size is fixed when you create it—for example, int[] scores = new int[3]; or String[] snacks = {"chips", "fruit", "soda"};.',
      },
      {
        heading: 'Reading & Looping Through an Array',
        body: 'Grab an item with scores[0], update it with scores[1] = 95;, and check how many slots exist using scores.length (notice there are no parentheses on .length for arrays). A for loop or enhanced for-each loop (for (String s : snacks)) makes printing easy.',
      },
      {
        heading: 'Reading Keyboard Input with Scanner',
        body: 'Import java.util.Scanner and create Scanner input = new Scanner(System.in);. Use input.nextLine() for a line of text, input.nextInt() for a whole number, and close it when you are done with input.close(); so your IDE stops warning you.',
      },
    ],
    checkpoints: [
      'Array indexes start at 0, and scores.length gives the total number of slots.',
      'Java arrays keep a fixed size once created—if you go past the last index, you get ArrayIndexOutOfBoundsException.',
      'Scanner reads user input from System.in using methods like nextLine() and nextInt().',
    ],
    code: `// Level 06: Arrays + Scanner input\nimport java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] subjects = {"Math", "Java", "Physics"};\n        int[] scores = {88, 94, 81};\n\n        for (int i = 0; i < subjects.length; i++) {\n            System.out.println(subjects[i] + ": " + scores[i]);\n        }\n\n        Scanner input = new Scanner(System.in);\n        System.out.print("Enter your next lab score: ");\n        if (input.hasNextInt()) {\n            int nextScore = input.nextInt();\n            System.out.println("Recorded: " + nextScore);\n        }\n        input.close();\n    }\n}`,
    tryTask: 'Add a fourth item to subjects and scores, and check what happens if a loop tries to read subjects[4].',
    questions: [
      {
        prompt: 'If String[] pets = {"Cat", "Dog", "Bird"};, what is pets[1]?',
        options: ['"Cat"', '"Dog"', '"Bird"', '3'],
        answer: '"Dog"',
      },
      {
        prompt: 'How do you check the number of slots in a Java array named scores?',
        options: ['scores.length', 'scores.size()', 'length(scores)', 'scores.count'],
        answer: 'scores.length',
      },
      {
        prompt: 'Which import is needed to read keyboard input with Scanner?',
        options: ['import java.util.Scanner;', 'import java.io.Input;', 'import java.lang.Read;', 'import java.net.Scanner;'],
        answer: 'import java.util.Scanner;',
      },
    ],
  },

 {
    id: 7,
    levelTag: 'LEVEL 07',
    title: 'Strings: Cleaning, Checking & Combining Text',
    summary:
      'Strings are everywhere in intro labs—names, menus, passwords, and commands. Knowing a few built-in methods saves you from writing messy loops just to format text.',
    sections: [
      {
        heading: 'Strings Are Objects (Not Primitives)',
        body: 'Even though String looks as simple as int, it is actually an object with built-in helpers. Call .length() (with parentheses!) to count characters, .toLowerCase() and .toUpperCase() to normalize casing, and .trim() to chop off extra spaces at the ends.',
      },
      {
        heading: 'Searching & Slicing Text',
        body: 'Use .contains("java") to check if a phrase is inside a string, .startsWith(...) or .endsWith(...) for prefixes and suffixes, and .substring(start, end) to grab a slice—starting at start and stopping right before end.',
      },
      {
        heading: 'Remember: Strings Do Not Change In Place',
        body: 'In Java, Strings are immutable. Calling word.trim() or word.replace("a", "b") does not edit the original variable—it hands back a new String, so save it (like String clean = word.trim();) if you want to keep it.',
      },
    ],
    checkpoints: [
      'Use .length() on a String (with parentheses) and .equals() when comparing two Strings.',
      'String methods like .trim(), .toLowerCase(), and .substring() return a new String instead of mutating the original.',
      '.contains() and .replace() are great for handling messy user input in labs.',
    ],
    code: `// Level 07: Cleaning up a student login\npublic class Main {\n    public static void main(String[] args) {\n        String rawEmail = "  Maya.Lin@School.EDU  ";\n        String cleanEmail = rawEmail.trim().toLowerCase();\n        String domain = cleanEmail.substring(cleanEmail.indexOf("@") + 1);\n\n        System.out.println("Cleaned: " + cleanEmail);\n        System.out.println("Domain: " + domain);\n        System.out.println("Is school email? " + cleanEmail.endsWith(".edu"));\n    }\n}`,
    tryTask: 'Change rawEmail to include extra spaces and test .replace(".edu", ".org") in the editor.',
    questions: [
      {
        prompt: 'What happens if you call rawEmail.toLowerCase() and do not store the return value?',
        options: [
          'rawEmail stays unchanged because Strings in Java are immutable',
          'rawEmail is permanently deleted from memory',
          'Java throws a compile error',
          'All spaces inside the string turn into commas',
        ],
        answer: 'rawEmail stays unchanged because Strings in Java are immutable',
      },
      {
        prompt: 'How do you check the number of characters in a String named username?',
        options: ['username.length()', 'username.length', 'length(username)', 'username.size'],
        answer: 'username.length()',
      },
      {
        prompt: 'Which method checks whether a String contains a smaller piece of text?',
        options: ['.contains()', '.has()', '.includes()', '.match()'],
        answer: '.contains()',
      },
    ],
  },

 {
    id: 8,
    levelTag: 'LEVEL 08',
    title: 'Classes & Objects: Cookie Cutters and Cookies',
    summary:
      'A class is like a cookie cutter (the shape). An object is a real cookie you make with it. Each cookie can have its own toppings.',
    sections: [
      {
        heading: 'Cookie Cutter = Class, Cookie = Object',
        body: 'A class holds the rules for a thing—like what it has (name, credits) and what it can do (printSummary). When you write new Student("Maya", 12), Java bakes one real student with those values.',
      },
      {
        heading: 'Starting Setup (Constructor) & "this"',
        body: 'A constructor is a setup block with the same name as the class. It runs the moment you make a new object. "this.name" means "this exact cookie’s name," not some other name.',
      },
      {
        heading: 'Hiding Buttons So Nothing Breaks',
        body: 'Putting "private" in front of a variable locks it inside the class. Then you give people safe buttons (methods) like addCredits() so nobody can type a bad number like -999 by mistake.',
      },
    ],
    checkpoints: [
      'Class = shape/blueprint. Object = real thing made with "new".',
      'The constructor sets up starting values; "this" points to the current object.',
      '"private" hides raw data; methods control how it changes.',
    ],
    code: `// Level 08: Student cookie cutter\nclass Student {\n    private String name;\n    private int credits;\n\n    Student(String name, int credits) {\n        this.name = name;\n        this.credits = credits;\n    }\n\n    void addCredits(int amount) {\n        if (amount > 0) {\n            credits += amount;\n        }\n    }\n\n    void printSummary() {\n        System.out.println(name + " has " + credits + " credits.");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s1 = new Student("Maya", 12);\n        s1.addCredits(4);\n        s1.printSummary();\n    }\n}`,
    tryTask: 'Make a second student (Student s2 = new Student("Leo", 6);) and call s2.printSummary();.',
    questions: [
      {
        prompt: 'In plain words, what is a class?',
        options: [
          'A blueprint or cookie cutter for making objects',
          'A loop that never stops',
          'A file saved on Wi-Fi',
          'A type of semicolon',
        ],
        answer: 'A blueprint or cookie cutter for making objects',
      },
      {
        prompt: 'What does "this.name" point to?',
        options: [
          'This exact object’s own name',
          'The computer’s wallpaper',
          'The last line of the file',
          'A math formula',
        ],
        answer: 'This exact object’s own name',
      },
      {
        prompt: 'Why do we use "private" on fields?',
        options: [
          'To stop accidental edits and force safe updates through methods',
          'To make text blink',
          'To skip saving the file',
          'To turn ints into pictures',
        ],
        answer: 'To stop accidental edits and force safe updates through methods',
      },
    ],
  },

 {
    id: 9,
    levelTag: 'LEVEL 09',
    title: 'ArrayList: Lists That Grow and Shrink',
    summary:
      'Normal arrays have a locked size. An ArrayList is like a stretchable backpack—you can add items, remove them, and check how many are inside without picking a fixed count up front.',
    sections: [
      {
        heading: 'Why ArrayList Beats Fixed Arrays for Lists',
        body: 'In Level 06, an array like String[] tasks = new String[3]; could never hold a fourth task. Import java.util.ArrayList, and you can call .add("Study") whenever you want, .remove(0) to drop an item, and .size() to see how many items are in the list.',
      },
      {
        heading: 'Angle Brackets (< >) & Wrapper Types',
        body: 'ArrayList uses angle brackets to say what kind of items it holds, like ArrayList<String> names = new ArrayList<>();. Because lists store objects rather than raw primitives, use wrapper classes for numbers: Integer for int, Double for double, and Boolean for boolean.',
      },
      {
        heading: 'Reading & Looping Safely',
        body: 'Use .get(index) to read an item (still starting at 0!) and .set(index, value) to swap one out. A for-each loop like for (String item : tasks) reads every item cleanly without needing index math.',
      },
    ],
    checkpoints: [
      'Import java.util.ArrayList and use .add(), .get(), .remove(), and .size().',
      'Use wrapper types like Integer and Double inside ArrayList<...> instead of int or double.',
      'ArrayList grows automatically, so you do not have to guess the final count ahead of time.',
    ],
    code: `// Level 09: To-do list with ArrayList\nimport java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> tasks = new ArrayList<>();\n        tasks.add("Read chapter 9");\n        tasks.add("Finish Java lab");\n        tasks.add("Push to GitHub");\n\n        tasks.remove(0);\n        System.out.println("Remaining tasks: " + tasks.size());\n\n        for (String task : tasks) {\n            System.out.println("- " + task);\n        }\n    }\n}`,
    tryTask: 'Add one more task with tasks.add(...), print tasks.get(0), and see how tasks.size() updates.',
    questions: [
      {
        prompt: 'Which method adds a new item to the end of an ArrayList?',
        options: ['.push()', '.add()', '.append()', '.insertEnd()'],
        answer: '.add()',
      },
      {
        prompt: 'Which type should you use for an ArrayList of whole numbers?',
        options: ['ArrayList<int>', 'ArrayList<Integer>', 'ArrayList<number>', 'ArrayList<char>'],
        answer: 'ArrayList<Integer>',
      },
      {
        prompt: 'How do you check how many items are currently inside an ArrayList named list?',
        options: ['list.length', 'list.size()', 'list.count()', 'list.capacity'],
        answer: 'list.size()',
      },
    ],
  },

 {
    id: 10,
    levelTag: 'LEVEL 10',
    title: 'HashMap: Looking Up Values by Name or Key',
    summary:
      'An ArrayList finds items by position (0, 1, 2). A HashMap lets you look things up by a label—like a student ID, username, or setting name—in one step.',
    sections: [
      {
        heading: 'Keys and Values (Like a Phonebook)',
        body: 'Import java.util.HashMap and pick two types inside < >: a key type and a value type, like HashMap<String, Integer> scores = new HashMap<>();. Each entry pairs a unique key (like "Maya") with a value (like 95).',
      },
      {
        heading: 'Essential HashMap Methods',
        body: 'Use .put(key, value) to add or replace an entry, .get(key) to read a value, .containsKey(key) to check if a label exists before grabbing it, and .remove(key) to delete one.',
      },
      {
        heading: 'Missing Keys Return null',
        body: 'Unlike an array that crashes on a bad index, scores.get("Zoe") returns null if "Zoe" is not in the map. Checking .containsKey(...) or using .getOrDefault("Zoe", 0) keeps your program safe from NullPointerException.',
      },
    ],
    checkpoints: [
      'HashMap<K, V> maps keys to values—put() saves/updates, get() reads, and containsKey() checks first.',
      'Keys are unique in a HashMap; calling put() on an existing key overwrites its old value.',
      'Use getOrDefault(key, fallback) when you want a safe default instead of null.',
    ],
    code: `// Level 10: Course grades with HashMap\nimport java.util.HashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<String, Integer> grades = new HashMap<>();\n        grades.put("Maya", 94);\n        grades.put("Leo", 87);\n        grades.put("Maya", 96); // updates Maya's grade\n\n        System.out.println("Maya: " + grades.get("Maya"));\n        System.out.println("Nora: " + grades.getOrDefault("Nora", 0));\n        System.out.println("Has Leo? " + grades.containsKey("Leo"));\n    }\n}`,
    tryTask: 'Add a new student with grades.put(...), test grades.remove("Leo"), and check grades.size().',
    questions: [
      {
        prompt: 'What happens if you call put("Maya", 96) when "Maya" already exists in a HashMap?',
        options: [
          'It replaces Maya’s old value with 96',
          'It throws a compile error because keys cannot be reused',
          'It clears the entire HashMap',
          'It turns the HashMap into an int array',
        ],
        answer: 'It replaces Maya’s old value with 96',
      },
      {
        prompt: 'Which method safely returns a fallback value instead of null when a key is missing?',
        options: ['.getOrDefault()', '.putIfAbsent()', '.keySet()', '.clear()'],
        answer: '.getOrDefault()',
      },
      {
        prompt: 'Which method checks whether a specific key is present in a HashMap?',
        options: ['.hasKey()', '.containsKey()', '.includesKey()', '.findKey()'],
        answer: '.containsKey()',
      },
    ],
  },

 {
    id: 11,
    levelTag: 'LEVEL 11',
    title: 'Exceptions & try/catch: Catching Crashes Before They Happen',
    summary:
      'Programs fail for normal reasons—bad user input, dividing by zero, or a missing file. try/catch lets your Java code handle the hiccup gracefully instead of blowing up.',
    sections: [
      {
        heading: 'What Is an Exception?',
        body: 'An exception is a runtime signal that something went wrong while your program was running—like ArithmeticException (dividing by zero), NumberFormatException (turning "abc" into an int), or NullPointerException (using a null object).',
      },
      {
        heading: 'How try, catch, and finally Work',
        body: 'Put risky lines inside a try { ... } block. If Java throws an exception, it jumps straight to a matching catch (ExceptionType e) { ... } block to recover. An optional finally { ... } block runs whether an error happened or not—great for cleanup.',
      },
      {
        heading: 'Checked vs. Unchecked (Intro Rule of Thumb)',
        body: 'Some Java APIs (like file reading) force you to handle or declare checked exceptions before the code compiles. Runtime exceptions (like bad indexes or division by zero) are unchecked, so catching them is optional unless you want safer UX.',
      },
    ],
    checkpoints: [
      'try wraps code that might fail; catch handles specific error types without crashing the whole app.',
      'Catch more specific exceptions before broad ones (like Exception) so messages stay useful.',
      'finally runs at the end for cleanup, whether an exception occurred or not.',
    ],
    code: `// Level 11: Safe division with try / catch / finally\npublic class Main {\n    static int safeDivide(int total, int parts) {\n        try {\n            return total / parts;\n        } catch (ArithmeticException e) {\n            System.out.println("Cannot divide by zero—returning 0.");\n            return 0;\n        } finally {\n            System.out.println("Division check finished.");\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println("10 / 2 = " + safeDivide(10, 2));\n        System.out.println("10 / 0 = " + safeDivide(10, 0));\n    }\n}`,
    tryTask: 'Test Integer.parseInt("42x") inside a try/catch block and catch NumberFormatException.',
    questions: [
      {
        prompt: 'Which block runs whether an exception is thrown or not?',
        options: ['try', 'catch', 'finally', 'throw'],
        answer: 'finally',
      },
      {
        prompt: 'Which exception is thrown when you divide an integer by zero in Java?',
        options: [
          'ArithmeticException',
          'FileNotFoundException',
          'ArrayIndexOutOfBoundsException',
          'ClassCastException',
        ],
        answer: 'ArithmeticException',
      },
      {
        prompt: 'What happens if an exception occurs on line 2 of a try block?',
        options: [
          'Java skips the remaining lines in try and jumps to a matching catch block',
          'Java ignores the error and keeps running line 3',
          'The computer restarts automatically',
          'finally is skipped completely',
        ],
        answer: 'Java skips the remaining lines in try and jumps to a matching catch block',
      },
    ],
  },

 {
    id: 12,
    levelTag: 'LEVEL 12',
    title: 'Polymorphism: One Command, Many Behaviors',
    summary:
      'Polymorphism literally means "many forms." In Java, it lets you write one clean piece of code—like calling pay(25) or speak()—and have different classes react in their own way at runtime.',
    sections: [
      {
        heading: 'Inheritance (extends) & Interfaces (implements)',
        body: 'Inheritance lets a child class reuse fields and methods from a parent class using extends (for example, CreditCard extends PaymentMethod). An interface (like Payable) is a contract: it lists method names that any class using implements Payable promises to provide.',
      },
      {
        heading: 'Method Overriding (Runtime Polymorphism)',
        body: 'When a child class replaces a parent method with its own version—marked with @Override—Java decides which version runs based on the real object in memory, not just the variable’s declared type. That is called dynamic dispatch.',
      },
      {
        heading: 'Why Polymorphism Is So Useful in Courses & Real Apps',
        body: 'Suppose you have an ArrayList<PaymentMethod> holding a Card, a CashWallet, and a CampusPass. You can loop through all of them and call method.pay(12.50) without writing a giant if/else chain for every payment type. Adding a new payment class later does not force you to rewrite the checkout loop.',
      },
      {
        heading: 'Bonus Check: Overloading vs. Overriding',
        body: 'Do not mix up the two! Overloading happens in the same class when two methods share a name but have different parameters (like print(int x) vs. print(String s)). Overriding happens when a subclass redefines an inherited method with the same signature.',
      },
    ],
    checkpoints: [
      'extends shares parent code; implements fulfills an interface contract.',
      '@Override lets a subclass supply its own behavior, chosen at runtime by the actual object.',
      'Polymorphism lets lists and methods work on a shared parent/interface type without brittle if/else chains.',
    ],
    code: `// Level 12: Polymorphism with a shared PaymentMethod type\nimport java.util.ArrayList;\n\nabstract class PaymentMethod {\n    abstract void pay(double amount);\n}\n\nclass CardPayment extends PaymentMethod {\n    @Override\n    void pay(double amount) {\n        System.out.println("Charged $" + amount + " via card network.");\n    }\n}\n\nclass CampusPassPayment extends PaymentMethod {\n    @Override\n    void pay(double amount) {\n        System.out.println("Deducted $" + amount + " from student meal pass.");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<PaymentMethod> checkoutQueue = new ArrayList<>();\n        checkoutQueue.add(new CardPayment());\n        checkoutQueue.add(new CampusPassPayment());\n\n        for (PaymentMethod method : checkoutQueue) {\n            method.pay(14.50); // picks the right pay() at runtime\n        }\n    }\n}`,
    tryTask: 'Add a CashPayment class extending PaymentMethod, add it to checkoutQueue, and trace the output.',
    questions: [
      {
        prompt: 'In the example, why does method.pay(14.50) print different messages inside the loop?',
        options: [
          'Runtime polymorphism picks the @Override method of the actual object in the list',
          'ArrayList automatically renames every class to CardPayment',
          'Java skips abstract classes during compilation',
          'The loop reverses the order of methods alphabetically',
        ],
        answer: 'Runtime polymorphism picks the @Override method of the actual object in the list',
      },
      {
        prompt: 'What is the difference between method overloading and method overriding?',
        options: [
          'Overloading uses same name + different parameters; overriding redefines an inherited method in a subclass',
          'Overloading only works with interfaces; overriding only works with int',
          'There is no difference; both require the exact same class',
          'Overriding deletes the parent class from the project',
        ],
        answer: 'Overloading uses same name + different parameters; overriding redefines an inherited method in a subclass',
      },
      {
        prompt: 'What main problem does polymorphism solve in a checkout loop?',
        options: [
          'It avoids writing endless if/else type checks whenever new payment types are added',
          'It removes the need for semicolons in Java',
          'It converts all double values into String objects',
          'It disables garbage collection on lists',
        ],
        answer: 'It avoids writing endless if/else type checks whenever new payment types are added',
      },
    ],
  },

 {
    id: 13,
    levelTag: 'BONUS',
    title: 'Where Java Lives in the Real World: From Trading Desks to Minecraft',
    summary:
      'Once you know types, loops, methods, collections, exceptions, and polymorphism, you already recognize the building blocks behind almost every major Java system.',
    sections: [
      {
        heading: 'Backend, Cloud APIs, Core Banking & Trading',
        body: 'Enterprise backends and cloud-native microservices (often using Spring Boot) rely on strong types, clean interfaces, and predictable memory behavior. Core banking systems and payment gateways prize strict decimal/transaction safety and auditability, while high-frequency trading teams obsess over JVM warm-up, low-latency garbage collection, and avoiding accidental object allocations.',
      },
      {
        heading: 'Big Data, Streaming, Search & Enterprise AI',
        body: 'Distributed engines like Hadoop, Spark, and Flink process massive datasets across clusters, while Kafka streams events and Elasticsearch indexes search data. On the AI side, Java apps increasingly plug into models through Spring AI, SDK clients, and ONNX Runtime so existing business services can add inference without a full rewrite.',
      },
      {
        heading: 'Mobile, Smart Cards, IoT & Developer Tools',
        body: 'Android apps historically built on Java (and still share core JVM/ART concepts), while Java Card powers SIM cards, smart cards, and embedded/IoT security applets where memory is tiny. Even the tools you write code in—like IntelliJ IDEA—are heavily JVM-powered.',
      },
      {
        heading: 'Gaming & Cybersecurity',
        body: 'Minecraft: Java Edition shows how a single JVM codebase can support mods, servers, and decades of updates. In cybersecurity, Java’s bytecode verifier, sandboxing model, dependency supply chains, and deserialization/auth bugs make it a classic real-world target and defense platform.',
      },
    ],
    checkpoints: [
      'Different industries tune different JVM trade-offs: safety and transactions in banking, throughput in big data/Kafka, low latency in trading.',
      'Spring AI and ONNX Runtime let Java backends connect to AI workflows without throwing away existing services.',
      'Smart cards/IoT and security audits reward tight bounds checks, least privilege, and careful input validation.',
    ],
    code: `// Bonus Level: Routing workloads across the Java ecosystem\nimport java.util.List;\n\nenum Domain {\n    BANKING_API, STREAMING_KAFKA, EDGE_IOT, AI_GATEWAY, GAME_MODS, SECURITY_AUDIT\n}\n\npublic class Main {\n    static String primaryFocus(Domain d) {\n        return switch (d) {\n            case BANKING_API -> "Idempotency, audit logs & strict types";\n            case STREAMING_KAFKA -> "Partitioned events & backpressure";\n            case EDGE_IOT -> "Tiny footprint & constrained memory";\n            case AI_GATEWAY -> "Spring AI / ONNX Runtime & timeouts";\n            case GAME_MODS -> "Tick loops & event hooks (Minecraft)";\n            case SECURITY_AUDIT -> "Auth checks, crypto hygiene & deps";\n        };\n    }\n\n    public static void main(String[] args) {\n        List<Domain> roadmap = List.of(\n            Domain.BANKING_API,\n            Domain.AI_GATEWAY,\n            Domain.SECURITY_AUDIT\n        );\n        for (Domain d : roadmap) {\n            System.out.println(d + " -> " + primaryFocus(d));\n        }\n    }\n}`,
    tryTask: 'Add Domain.TRADING_ENGINE and Domain.SEARCH_INDEX to the switch expression, then print them in main.',
    questions: [
      {
        prompt: 'Why do core banking systems and payment gateways lean heavily on typed, structured languages like Java?',
        options: [
          'They prioritize correctness, transaction safety, maintainability, and clear contracts',
          'Because Java cannot connect to databases or networks',
          'To eliminate all error handling at runtime',
          'Because browsers only execute .class files natively',
        ],
        answer: 'They prioritize correctness, transaction safety, maintainability, and clear contracts',
      },
      {
        prompt: 'Where do Kafka, Elasticsearch, Spark, and Flink mostly fit in the Java ecosystem?',
        options: [
          'Event streaming, search, and big data processing pipelines',
          'CSS animations and browser font rendering',
          'BIOS firmware stored inside monitor cables',
          'Replacing every SQL table with plain text files',
        ],
        answer: 'Event streaming, search, and big data processing pipelines',
      },
      {
        prompt: 'What is a practical way teams bring AI into existing Java services?',
        options: [
          'Integrating via APIs, Spring AI, or ONNX Runtime while keeping core services intact',
          'Deleting all classes and turning the app into static HTML',
          'Disabling exception handling across the JVM',
          'Compiling prompts directly into CSS variables',
        ],
        answer: 'Integrating via APIs, Spring AI, or ONNX Runtime while keeping core services intact',
      },
    ],
  },
 
]

function getLevelQuestions(level) {
  if (Array.isArray(level.questions) && level.questions.length > 0) {
    return level.questions
  }
  return level.question ? [level.question] : []
}

export default function JavaTrack({ onOpenEditor, onCompleteLevel }) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [highestUnlocked, setHighestUnlocked] = useState(0)
  const [questionIdx, setQuestionIdx] = useState(0)
  const [solvedQuestions, setSolvedQuestions] = useState([])
  const [selectedOption, setSelectedOption] = useState('')
  const [attemptState, setAttemptState] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const level = JAVA_LEVELS[currentIdx]
  const levelQuestions = getLevelQuestions(level)
  const activeQuestion = levelQuestions[questionIdx] || levelQuestions[0]
  const allLevelQuestionsSolved =
    levelQuestions.length > 0 &&
    levelQuestions.every((_, idx) => solvedQuestions.includes(idx))
  const isNextUnlocked = allLevelQuestionsSolved || currentIdx < highestUnlocked

  useEffect(() => {
    document.getElementById('java-track')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [currentIdx])

  function resetLevelState() {
    setQuestionIdx(0)
    setSolvedQuestions([])
    setSelectedOption('')
    setStatusMessage('')
    setAttemptState('idle')
  }

  function handleSelectLevel(idx) {
    if (idx > highestUnlocked) {
      setAttemptState('wrong')
      setStatusMessage(
        `Pass Level ${JAVA_LEVELS[idx - 1].id} first to unlock Level ${JAVA_LEVELS[idx].id}.`
      )
      return
    }
    setCurrentIdx(idx)
    resetLevelState()
  }

  function handleVerifyAnswer() {
    if (!selectedOption || !activeQuestion) return

    if (selectedOption === activeQuestion.answer) {
      const updatedSolved = solvedQuestions.includes(questionIdx)
        ? solvedQuestions
        : [...solvedQuestions, questionIdx]
      setSolvedQuestions(updatedSolved)
      setAttemptState('correct')

      const finishedAll = updatedSolved.length === levelQuestions.length
      if (finishedAll) {
        const nextUnlock = Math.max(
          highestUnlocked,
          Math.min(JAVA_LEVELS.length - 1, currentIdx + 1)
        )
        setHighestUnlocked(nextUnlock)
        setStatusMessage(
          `Spot on! All ${levelQuestions.length} check${
            levelQuestions.length > 1 ? 's' : ''
          } passed—you can move to the next level.`
        )
        if (onCompleteLevel) {
          onCompleteLevel(level.id)
        }
      } else {
        setStatusMessage(
          `Correct! (${updatedSolved.length}/${levelQuestions.length} done) Click "Next Question" to continue.`
        )
      }
    } else {
      setAttemptState('wrong')
      setStatusMessage(
        `Not quite! Correct answer: ${activeQuestion.answer}. Check the checkpoints and try again.`
      )
    }
  }

  function handleNextQuestion() {
    if (questionIdx < levelQuestions.length - 1) {
      const nextQ = questionIdx + 1
      setQuestionIdx(nextQ)
      setSelectedOption('')
      setAttemptState(solvedQuestions.includes(nextQ) ? 'correct' : 'idle')
      setStatusMessage('')
    }
  }

  function handleNextLevel() {
    if (!isNextUnlocked) {
      setAttemptState('wrong')
      setStatusMessage(
        'Answer every verification question in this level correctly to unlock the next level.'
      )
      return
    }
    if (currentIdx < JAVA_LEVELS.length - 1) {
      resetLevelState()
      setCurrentIdx((prev) => prev + 1)
    }
  }

  return (
    <section className="section duo-pop" id="java-track">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-kicker">JAVA LESSON MODULE · CLEAR, SIMPLE ENGLISH</span>
            <h2>{level.title}</h2>
          </div>

          <div className="holomat-lang-tabs" role="tablist" aria-label="Java Levels">
            {JAVA_LEVELS.map((item, idx) => {
              const locked = idx > highestUnlocked
              return (
                <button
                  type="button"
                  key={item.id}
                  role="tab"
                  aria-selected={currentIdx === idx}
                  className={`holo-tab duo-3d ${currentIdx === idx ? 'active' : ''}`}
                  onClick={() => handleSelectLevel(idx)}
                  disabled={locked}
                  title={locked ? 'Complete previous level to unlock' : item.title}
                >
                  {locked ? `🔒 ${item.levelTag}` : item.levelTag}
                </button>
              )
            })}
          </div>
        </div>

        <div className="challenge-box duo-card">
          <div className="challenge-head">
            <span className="challenge-badge">{level.levelTag} · JAVA</span>
            <span className="challenge-step">
              LEVEL {currentIdx + 1} / {JAVA_LEVELS.length}
            </span>
          </div>

          <p>{level.summary}</p>

          {level.sections?.map((sec) => {
            const isMinecraft = sec.variant === 'minecraft'

            return (
              <div
                key={sec.heading}
                className={`lesson-block-card ${isMinecraft ? 'mc-callout' : ''}`}
              >
                {isMinecraft && (
                  <div className="mc-banner-top" aria-hidden="true">
                    <div className="mc-voxel-strip">
                      <svg viewBox="0 0 32 32" className="mc-cube">
                        <rect width="32" height="32" fill="#6b4423" />
                        <rect width="32" height="11" fill="#5cb85c" />
                        <rect x="4" y="11" width="5" height="5" fill="#5cb85c" />
                        <rect x="20" y="11" width="6" height="4" fill="#5cb85c" />
                      </svg>
                      <svg viewBox="0 0 32 32" className="mc-cube">
                        <rect width="32" height="32" fill="#7a7d82" />
                        <rect x="6" y="7" width="7" height="6" fill="#4ce3f2" />
                        <rect x="18" y="16" width="8" height="7" fill="#4ce3f2" />
                      </svg>
                      <svg viewBox="0 0 32 32" className="mc-cube">
                        <rect width="32" height="32" fill="#c91f1f" />
                        <rect x="5" y="5" width="9" height="9" fill="#ff4d4d" />
                        <rect x="18" y="18" width="8" height="8" fill="#8f1212" />
                      </svg>
                      <svg viewBox="0 0 32 32" className="mc-cube">
                        <rect width="32" height="32" fill="#e6b800" />
                        <rect x="4" y="4" width="24" height="4" fill="#ffe066" />
                        <rect x="4" y="24" width="24" height="4" fill="#b38f00" />
                      </svg>
                    </div>
                    <span className="mc-pill">NOTCH · 2009 · JVM</span>
                  </div>
                )}

                <h3>{sec.heading}</h3>
                <p>{sec.body}</p>
              </div>
            )
          })}

          <div className="lesson-block-card">
            <span className="section-kicker">CHECKPOINTS</span>
            <ul className="duo-checklist">
              {level.checkpoints.map((point) => (
                <li key={point}>
                  <span className="duo-check-badge" aria-hidden="true">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <CodeBlock
            code={level.code}
            filename={`lesson_${level.id}.java`}
            language="Java"
            tryTask={level.tryTask}
            onOpenEditor={onOpenEditor}
          />

          {activeQuestion && (
            <div className="lesson-block-card">
              <div className="challenge-head">
                <span className="section-kicker">UNDERSTANDING CHECK</span>
                <span className="challenge-step">
                  QUESTION {questionIdx + 1} / {levelQuestions.length}
                </span>
              </div>
              <h3>{activeQuestion.prompt}</h3>

              <div className="options-grid">
                {activeQuestion.options.map((opt, i) => {
                  const isSelected = selectedOption === opt
                  const isSolvedQuestion = solvedQuestions.includes(questionIdx)
                  const showCorrect =
                    (attemptState === 'correct' || isSolvedQuestion) &&
                    opt === activeQuestion.answer
                  const showWrong =
                    attemptState === 'wrong' && isSelected && opt !== activeQuestion.answer

                  return (
                    <button
                      type="button"
                      key={opt}
                      className={`option-btn duo-3d ${isSelected ? 'is-selected' : ''} ${
                        showCorrect ? 'is-correct' : ''
                      } ${showWrong ? 'is-wrong' : ''}`}
                      onClick={() => {
                        setSelectedOption(opt)
                        if (attemptState === 'wrong') {
                          setAttemptState('idle')
                          setStatusMessage('')
                        }
                      }}
                    >
                      <span className="opt-key">{String.fromCharCode(65 + i)}</span>
                      <span className="opt-val">{opt}</span>
                      {showCorrect && <span className="opt-feedback-tag">✓</span>}
                      {showWrong && <span className="opt-feedback-tag">✕</span>}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div
            className={`challenge-actions duo-tray ${
              attemptState === 'correct'
                ? 'is-tray-correct'
                : attemptState === 'wrong'
                  ? 'is-tray-wrong'
                  : ''
            }`}
          >
            <span className="challenge-notice" aria-live="polite">
              {statusMessage ||
                'Pick an answer and hit Check to verify before moving on.'}
            </span>

            <div className="pane-actions">
              <button
                type="button"
                className="btn btn-outline duo-3d"
                onClick={handleVerifyAnswer}
                disabled={!selectedOption}
              >
                Check Answer
              </button>

              {questionIdx < levelQuestions.length - 1 && (
                <button
                  type="button"
                  className="btn btn-primary duo-3d"
                  onClick={handleNextQuestion}
                  disabled={!solvedQuestions.includes(questionIdx)}
                >
                  Next Question →
                </button>
              )}

              {currentIdx < JAVA_LEVELS.length - 1 && (
                <button
                  type="button"
                  className="btn btn-primary duo-3d"
                  onClick={handleNextLevel}
                  disabled={!isNextUnlocked}
                >
                  Next Level →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
