import { useEffect, useState } from 'react'
import CodeBlock from './CodeBlock'

const JAVA_LEVELS = [
  {
    id: 1,
    levelTag: 'LEVEL 01',
    title: 'History, JVM & Why Java Powers Enterprise & FinTech',
    summary:
      'Created in the mid-1990s by James Gosling and team at Sun Microsystems, Java runs on the Java Virtual Machine (JVM) so compiled code can run across platforms while powering banks, backend APIs, and large systems.',
    sections: [
      {
        heading: 'From Oak to Java & the JVM',
        body: 'Java began around 1991 at Sun Microsystems (led by James Gosling) and was officially released in 1995. Its big breakthrough was compiling source code into platform-neutral bytecode that runs inside the Java Virtual Machine (JVM), rather than locking straight into one chip or operating system.',
      },
      {
        heading: 'Why Java Is in High Demand',
        body: 'Large organizations love Java for strong static typing, clear structure, mature tooling, and long-term stability. You see it everywhere in banking and FinTech ledgers, high-throughput backend services (like Spring Boot), Android apps, and enterprise systems.',
      },
      {
        heading: 'Anatomy of a Basic Java Program',
        body: 'In classic Java, code lives inside a class (like Main), statements end with a semicolon (;), curly braces { } group blocks of code, and execution starts at the main method.',
      },
    ],
    checkpoints: [
      'Java compiles into bytecode that runs on the Java Virtual Machine (JVM) across operating systems.',
      'Java is heavily used in enterprise backends, FinTech/banking, and large-scale systems that value reliability and type safety.',
      'Statements end with semicolons (;) and code blocks are grouped with curly braces { }.',
    ],
    code: `// Level 01: First Java check-in\npublic class Main {\n    public static void main(String[] args) {\n        String creator = "James Gosling";\n        String demandArea = "Enterprise & FinTech";\n\n        System.out.println("Created by: " + creator);\n        System.out.println("High demand in: " + demandArea);\n    }\n}`,
    tryTask: 'Change demandArea to "Backend APIs" or "Android" in the editor and trace what gets printed.',
    questions: [
      {
        prompt: 'What allows Java programs to run across different operating systems via the JVM?',
        options: [
          'Java compiles code into bytecode executed by the Java Virtual Machine',
          'Java skips compilation and only runs inside CSS files',
          'Every Java file must be rewritten in assembly for each OS',
          'Java disables all type checking at runtime',
        ],
        answer: 'Java compiles code into bytecode executed by the Java Virtual Machine',
      },
      {
        prompt: 'Which character typically ends a statement in Java?',
        options: ['A colon (:)', 'A semicolon (;)', 'A comma (,)', 'A tilde (~)'],
        answer: 'A semicolon (;)',
      },
      {
        prompt: 'Why is Java widely trusted in FinTech and large backend systems?',
        options: [
          'It has no type checking and never compiles code',
          'It offers strong static typing, mature tooling, performance, and long-term maintainability',
          'It can only run single-line scripts',
          'It replaces SQL databases automatically',
        ],
        answer: 'It offers strong static typing, mature tooling, performance, and long-term maintainability',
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
]
