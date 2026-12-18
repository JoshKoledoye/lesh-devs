import { useEffect, useState } from 'react'
import CodeBlock from './CodeBlock'

const JAVA_LEVELS = [
  {
    id: 1,
    levelTag: 'LEVEL 01',
    title: 'History, JVM & Why Java Powers Intro Courses & Industry',
    summary:
      'Created in the mid-1990s by James Gosling and team at Sun Microsystems, Java runs on the Java Virtual Machine (JVM) so compiled code can run across platforms—making it a staple in intro CS classes, banks, and backend systems.',
    sections: [
      {
        heading: 'From Oak to Java & the JVM',
        body: 'Java began around 1991 at Sun Microsystems (led by James Gosling) and was officially released in 1995. Its big breakthrough was compiling source code into platform-neutral bytecode that runs inside the Java Virtual Machine (JVM), rather than locking straight into one chip or operating system.',
      },
      {
        heading: 'Why Courses & Employers Use Java',
        body: 'Intro programming courses love Java because static typing catches mistakes early, teaches explicit structure, and prepares you for object-oriented design. In industry, it powers FinTech ledgers, Spring Boot APIs, Android apps, and large enterprise systems.',
      },
      {
        heading: 'Anatomy of a Basic Java Program',
        body: 'In classic Java, code lives inside a class (like Main), statements end with a semicolon (;), curly braces { } group blocks of code, and execution starts at the main method.',
      },
    ],
    checkpoints: [
      'Java compiles into bytecode that runs on the Java Virtual Machine (JVM) across operating systems.',
      'Static types and clear structure make Java common in both intro CS courses and large backend systems.',
      'Statements end with semicolons (;) and code blocks are grouped with curly braces { }.',
    ],
    code: `// Level 01: First Java check-in\npublic class Main {\n    public static void main(String[] args) {\n        String creator = "James Gosling";\n        String trackGoal = "Intro CS & OOP";\n\n        System.out.println("Created by: " + creator);\n        System.out.println("Focus: " + trackGoal);\n    }\n}`,
    tryTask: 'Change trackGoal to "Backend APIs" or "Android" in the editor and trace what gets printed.',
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
        prompt: 'Why do many intro programming courses and companies use Java?',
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

          {level.sections?.map((sec) => (
            <div key={sec.heading} className="lesson-block-card">
              <h3>{sec.heading}</h3>
              <p>{sec.body}</p>
            </div>
          ))}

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
