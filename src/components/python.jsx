import { useEffect, useState } from 'react'
import CodeBlock from './CodeBlock'

const PYTHON_LEVELS = [
  {
    id: 1,
    levelTag: 'LEVEL 01',
    title: 'History, Early Uses & Why Python Leads in AI/ML',
    summary:
      'Created by Guido van Rossum in 1989–1991, Python started as a clear scripting tool and grew into a top language for web apps, automation, data, and AI/Machine Learning.',
    sections: [
      {
        heading: 'Guido van Rossum & Python’s Start',
        body: 'Dutch programmer Guido van Rossum began building Python in December 1989 and released the first public version in February 1991. He named it after Monty Python—not the snake—and designed it so code is easy to read and write.',
      },
      {
        heading: 'Early Uses vs. Today',
        body: 'At first, Python was mostly used to automate daily tasks, glue scripts together, and write simple helper tools. Today, developers use it for web backends, data analysis, automation, and AI/Machine Learning.',
      },
      {
        heading: 'Why Python Is Huge in AI & Machine Learning',
        body: 'AI and ML require fast experiments and heavy math. Python lets you test ideas quickly, use libraries like NumPy, Pandas, scikit-learn, PyTorch, and TensorFlow, and run heavy calculations on fast C/C++ code working under the hood.',
      },
    ],
    checkpoints: [
      'Guido van Rossum created Python and released it publicly in 1991 with readability first.',
      'Python began mainly as a scripting and automation language before expanding into full software and data work.',
      'In AI and ML, Python stands out because you can test models fast, use strong libraries, and run heavy math efficiently underneath.',
    ],
    code: `# Level 01: Your first Python check-in\ncreator = "Guido van Rossum"\nmain_use = "AI and Machine Learning"\n\nprint("Created by:", creator)\nprint("Popular today for:", main_use)`,
    tryTask: 'Change main_use to another area you like (such as "Web APIs") and click "Open in Editor".',
    question: {
      prompt: 'Why is Python so widely used in Artificial Intelligence (AI) and Machine Learning (ML)?',
      options: [
        'It only runs without any external libraries',
        'It allows fast experimentation and has strong AI/ML libraries backed by fast underlying code',
        'It replaced HTML and CSS inside web browsers',
        'It was created specifically to replace C++ in hardware chips',
      ],
      answer:
        'It allows fast experimentation and has strong AI/ML libraries backed by fast underlying code',
    },
  },
  {
    id: 2,
    levelTag: 'LEVEL 02',
    title: 'Variables & Basic Data Types',
    summary:
      'A variable stores a value under a name using =. Common types are strings (str), integers (int), floats (float), and booleans (bool).',
    sections: [
      {
        heading: 'Storing Values in Variables',
        body: 'Think of a variable as a labeled box in memory. You put a value inside it using =, such as course_name = "Python Basics".',
      },
      {
        heading: 'Core Data Types',
        body: 'Strings (str) hold text in quotes, integers (int) hold whole numbers without decimals, floats (float) hold decimal numbers, and booleans (bool) hold True or False.',
      },
    ],
    checkpoints: [
      'Use = to store a value inside a variable name.',
      'Strings hold text in quotes; ints hold whole numbers without decimals.',
      'Booleans hold True or False values.',
    ],
    code: `course_name = "Python Basics"\nlessons_count = 12\nis_free = True\n\nprint(course_name)\nprint(lessons_count)`,
    tryTask: 'Create a variable called my_goal with a short text value and print it.',
    question: {
      prompt: 'What data type is the value 25 in Python?',
      options: ['str', 'int', 'bool', 'list'],
      answer: 'int',
    },
  },
  {
    id: 3,
    levelTag: 'LEVEL 03',
    title: 'Making Decisions (if, elif, else)',
    summary:
      'Programs use if, elif, and else to pick different paths based on a condition. Indentation (spaces) groups code inside each block.',
    sections: [
      {
        heading: 'Branching Logic',
        body: 'Use if for the first check, elif for extra conditions, and else as the fallback when earlier checks are False.',
      },
      {
        heading: 'Indentation Matters',
        body: 'Python uses spaces at the start of a line to group statements inside if, elif, and else blocks.',
      },
    ],
    checkpoints: [
      'if runs when its condition is True.',
      'elif checks another condition if earlier checks were False.',
      'Indent code inside a block consistently so Python knows what belongs to it.',
    ],
    code: `score = 75\n\nif score >= 70:\n    print("Great job! You passed.")\nelif score >= 50:\n    print("Good start. Keep practicing.")\nelse:\n    print("Try again. You will get it.")`,
    tryTask: 'Change score to 45 and trace which message gets printed.',
    question: {
      prompt: 'What does Python use to group statements inside an if block?',
      options: ['Curly braces {}', 'Semicolons ;', 'Indentation (spaces)', 'Parentheses ()'],
      answer: 'Indentation (spaces)',
    },
  },
  {
    id: 4,
    levelTag: 'LEVEL 04',
    title: 'Math & Operators',
    summary:
      'Python turns numbers into useful results using arithmetic operators, special division tools for whole numbers and remainders, and shorthand assignment.',
    sections: [
      {
        heading: 'Basic Math & Order of Operations',
        body: 'Python uses + (add), - (subtract), * (multiply), and ** (exponents). Just like standard math, Python follows PEMDAS—running parentheses and exponents before multiplication, division, addition, and subtraction.',
      },
      {
        heading: 'True Division, Floor Division & Modulo',
        body: 'Single slash / always gives a decimal result (like 10 / 2 = 5.0). Double slash // performs floor division to drop the decimal, while % (modulo) gives only the leftover remainder after dividing.',
      },
      {
        heading: 'Shorthand Variable Updates',
        body: 'Instead of writing score = score + 10, Python lets you write score += 10. This works with -=, *=, and /= to keep counters and totals clean and easy to read.',
      },
    ],
    checkpoints: [
      'Use / for exact decimal division, // for whole-number floor division, and % to get the remainder.',
      'Use ** for exponents and parentheses () whenever you want to control which calculation runs first.',
      'Shorthand operators like += and -= update an existing variable without repeating its name.',
    ],
    code: `# Level 04: Math & Operators\ncoins = 17\nplayers = 5\n\nwhole_share = coins // players\nleftover = coins % players\nbonus = (2 + 3) ** 2\n\nscore = 100\nscore += bonus\n\nprint("Coins per player:", whole_share)\nprint("Coins left over:", leftover)\nprint("Total score:", score)`,
    tryTask: 'Change coins to 23 and players to 4, then click "Open in Editor" to see how whole_share and leftover change.',
    question: {
      prompt: 'What value does the expression 19 % 4 return in Python?',
      options: ['4.75', '4', '3', '1'],
      answer: '3',
    },
  },
  {
    id: 5,
    levelTag: 'LEVEL 05',
    title: 'Loops: Repeating Actions with for & while',
    summary:
      'Loops let Python repeat code automatically instead of copying and pasting lines—using for loops over sequences or ranges, and while loops while a condition stays true.',
    sections: [
      {
        heading: 'The for Loop & range()',
        body: 'A for loop steps through items one by one, such as each item in a list or numbers generated by range(5) (which produces 0, 1, 2, 3, 4). Indentation shows which lines repeat inside the loop.',
      },
      {
        heading: 'The while Loop & Stop Conditions',
        body: 'A while loop keeps running as long as its condition evaluates to True. Make sure the condition eventually becomes False—otherwise the loop runs forever (an infinite loop).',
      },
      {
        heading: 'Controlling Loops with break & continue',
        body: 'Use break to exit a loop early when you find what you need, and use continue to skip the rest of the current pass and jump straight to the next cycle.',
      },
    ],
    checkpoints: [
      'Use for loops when repeating over a known sequence or a set range of steps.',
      'Use while loops when repeating until a condition changes, and always update the state so it can finish.',
      'break exits the loop immediately, while continue skips just the current iteration.',
    ],
    code: `# Level 05: Loops with for & while\nfor step in range(1, 4):\n    print("Step:", step)\n\nenergy = 3\nwhile energy > 0:\n    print("Energy left:", energy)\n    energy -= 1\n\nprint("Loop complete!")`,
    tryTask: 'Change range(1, 4) to range(1, 6) and set energy = 4, then click "Open in Editor" to trace the output.',
    questions: [
      {
        prompt: 'Which numbers does range(4) generate in a Python for loop?',
        options: ['1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4', '1, 2, 3'],
        answer: '0, 1, 2, 3',
      },
      {
        prompt: 'What happens if a while loop condition never becomes False?',
        options: [
          'Python automatically skips the loop',
          'It creates an infinite loop that keeps repeating',
          'It runs once and throws a SyntaxError',
          'It converts the while loop into a for loop',
        ],
        answer: 'It creates an infinite loop that keeps repeating',
      },
      {
        prompt: 'What does the continue statement do inside a loop?',
        options: [
          'Stops the entire program',
          'Exits the loop completely',
          'Skips the rest of the current iteration and moves to the next one',
          'Resets all variables back to zero',
        ],
        answer: 'Skips the rest of the current iteration and moves to the next one',
      },
    ],
  },
  {
    id: 6,
    levelTag: 'LEVEL 06',
    title: 'Strings, String Formatting & String Methods',
    summary:
      'Strings store text in Python, and learning how to slice characters, clean up messy input with string methods, and build clear messages with f-strings makes your output crisp and readable.',
    sections: [
      {
        heading: 'Strings, Indexing, Length & Slicing',
        body: 'Every character in a string sits at a numbered index starting from 0 on the left (and -1 from the right for counting backward). You can check how many characters a string has using len(text), read one character with text[index], or slice a range of characters with text[start:end]—which starts at start and stops right before end. Because strings in Python are immutable, operations like slicing or methods never change the original string directly; they create and return a new string.',
      },
      {
        heading: 'Cleaning & Transforming Text with String Methods',
        body: 'Real user input is often messy, with extra spaces, mixed letter cases, or unwanted words. Python gives strings built-in methods you call with a dot: .strip() trims spaces from the start and end, .lower() and .upper() convert letters to lowercase or UPPERCASE, .title() capitalizes the first letter of each word, .replace(old, new) swaps matching text, and .split() chops a string into a list of pieces (by spaces if no separator is given).',
      },
      {
        heading: 'String Formatting with f-Strings & Escape Characters',
        body: 'Instead of gluing text together with + and converting numbers with str(), place an f before your quotes—like f"Score: {score}"—to embed variables, math, or method calls straight inside { } braces. You can also format numbers inside f-strings, such as {price:.2f} to show two decimal places. When you need special characters inside text, escape sequences help: \\n starts a new line, \\t adds a tab, and \\" or \\\' lets you put quotes inside a string without ending it early.',
      },
    ],
    checkpoints: [
      'Indexing starts at 0, negative indexes count from the end (-1 is the last character), and [start:end] stops before end.',
      'Strings are immutable: methods like .strip(), .lower(), .upper(), .replace(), and .split() return new values without altering the original string.',
      'f-strings (f"...{expr}...") cleanly insert variables and format numbers, while escape sequences like \\n and \\" handle special characters.',
    ],
    code: `# Level 06: Pizza order receipt\npizza_topping = "  pepperoni  "\nclean_topping = pizza_topping.strip().capitalize()\nslices = 8\nprice_per_slice = 2.5\n\nreceipt = (\n    f"Order Summary:\\n"\n    f"Topping: {clean_topping} (first letter: {clean_topping[0]})\\n"\n    f"Slices: {slices} | Total: \${slices * price_per_slice:.2f}"\n)\n\nprint(receipt)\nprint("Shout mode:", clean_topping.upper())`,
    tryTask: 'Change pizza_topping to "  extra cheese  " and slices to 6, then click "Open in Editor" to see the updated pizza order.',
    questions: [
      {
        prompt: 'What does an f-string like f"Total: \${amount:.2f}" do when amount is 12.5?',
        options: [
          'It inserts 12.50 formatted to two decimal places inside the text',
          'It deletes the amount variable after printing',
          'It turns the string into a list of numbers',
          'It only works if amount is a whole integer',
        ],
        answer: 'It inserts 12.50 formatted to two decimal places inside the text',
      },
      {
        prompt: 'Which string method removes extra spaces from the beginning and end of a string?',
        options: ['.trim()', '.strip()', '.clean()', '.split()'],
        answer: '.strip()',
      },
      {
        prompt: 'If code_word = "PYTHON", what does code_word[1:4] return?',
        options: ['"PYT"', '"YTH"', '"YTHO"', '"HON"'],
        answer: '"YTH"',
      },
    ],
  },
  {
    id: 7,
    levelTag: 'LEVEL 07',
    title: 'Lists, Tuples & Sets',
    summary:
      'Collections let you store multiple items in one place—lists hold ordered, changeable items, tuples keep fixed data safe, and sets store unique items with no duplicates.',
    sections: [
      {
        heading: 'Lists: Ordered & Changeable Collections',
        body: 'A list uses square brackets [ ] to store items in order, like inventory = ["sword", "shield", "potion"]. You can access items by index (inventory[0] is "sword"), add items with .append(), insert or remove items with .remove() or .pop(), and loop through them with a for loop.',
      },
      {
        heading: 'Tuples: Fixed, Read-Only Data',
        body: 'A tuple uses parentheses ( )—for example, spawn_point = (10, 20). Unlike lists, tuples cannot be modified after creation, which makes them handy for coordinates, RGB colors, or settings you want to protect from accidental changes.',
      },
      {
        heading: 'Sets: Unique Items & Fast Membership',
        body: 'A set uses curly braces { } (use set() for an empty set) and automatically removes duplicate values. Sets are great when you only care whether an item exists (using in) or want to compare groups without repeats.',
      },
    ],
    checkpoints: [
      'Lists [ ] are ordered and mutable: use .append() to add items and indexing/slicing to read or update them.',
      'Tuples ( ) are ordered but immutable—great for fixed pairs or constants that should not change.',
      'Sets { } keep only unique elements and do not guarantee index order.',
    ],
    code: `# Level 07: RPG backpack & loot\nbackpack = ["sword", "potion", "map"]\nbackpack.append("shield")\nbackpack.remove("potion")\n\nspawn_coords = (120, 45)\nunlocked_badges = {"first_win", "speedrun", "first_win"}\n\nprint("Backpack items:", backpack)\nprint("Spawn at:", spawn_coords)\nprint("Unique badges:", unlocked_badges)`,
    tryTask: 'Append a new item like "torch" to backpack and add another badge to unlocked_badges, then click "Open in Editor".',
    questions: [
      {
        prompt: 'Which collection type in Python can be changed in place using .append() and .remove()?',
        options: ['Tuple ( )', 'List [ ]', 'String "..."', 'Integer'],
        answer: 'List [ ]',
      },
      {
        prompt: 'What happens when you put duplicate values like ["a", "b", "a"] into a set?',
        options: [
          'Python raises a TypeError',
          'Duplicate values are removed so only unique items remain',
          'The set turns into a sorted list',
          'Each duplicate gets multiplied by 2',
        ],
        answer: 'Duplicate values are removed so only unique items remain',
      },
      {
        prompt: 'Why might you use a tuple instead of a list for coordinates like (100, 250)?',
        options: [
          'Tuples cannot hold numbers',
          'Tuples are immutable, helping prevent accidental changes to fixed data',
          'Tuples automatically sort items alphabetically',
          'Tuples only work inside while loops',
        ],
        answer: 'Tuples are immutable, helping prevent accidental changes to fixed data',
      },
    ],
  },
  {
    id: 8,
    levelTag: 'LEVEL 08',
    title: 'Functions: Reusable Code Blocks (def & return)',
    summary:
      'Functions let you package a task under a clear name so you can reuse it anywhere without repeating yourself—taking inputs through parameters and sending results back with return.',
    sections: [
      {
        heading: 'Defining & Calling a Function',
        body: 'Start a function with the def keyword, a descriptive name, parentheses (), and a colon :. Everything indented inside belongs to that function. Code inside a function does not run until you call it by name, like order_burger().',
      },
      {
        heading: 'Parameters, Arguments & Default Values',
        body: 'Parameters are placeholders listed inside the function parentheses, while arguments are the real values you pass in when calling it. You can also give parameters default values—like size="medium"—so callers only override them when needed.',
      },
      {
        heading: 'Sending Results Back with return',
        body: 'While print() only displays text on the screen, return sends a real value back to wherever the function was called so you can store it in a variable or use it in math. As soon as Python hits return, the function finishes.',
      },
    ],
    checkpoints: [
      'Use def function_name(): to define a reusable block of code, then call it with function_name().',
      'Parameters accept input values, and default values make arguments optional.',
      'Use return to send a computed result back to the caller; print() only shows output in the console.',
    ],
    code: `# Level 08: Burger combo calculator\ndef calculate_total(price, qty=1, tax_rate=0.08):\n    subtotal = price * qty\n    total = subtotal + (subtotal * tax_rate)\n    return round(total, 2)\n\nmeal_one = calculate_total(8.50, 2)\nmeal_two = calculate_total(12.00)\n\nprint(f"Two burgers total: \${meal_one}")\nprint(f"Single special total: \${meal_two}")`,
    tryTask: 'Call calculate_total with your own price and qty, then click "Open in Editor" to see the returned total.',
    questions: [
      {
        prompt: 'What is the main difference between print() and return inside a Python function?',
        options: [
          'print() stops the function immediately, while return keeps looping',
          'print() displays text on screen, while return sends a usable value back to the caller',
          'return only works with strings, while print() only works with numbers',
          'There is no difference; they are interchangeable',
        ],
        answer: 'print() displays text on screen, while return sends a usable value back to the caller',
      },
      {
        prompt: 'When does the code inside a def function actually execute?',
        options: [
          'Immediately when Python reads the def line',
          'Only when the function is called using its name and parentheses',
          'Automatically at the very end of the file',
          'Only inside an if statement',
        ],
        answer: 'Only when the function is called using its name and parentheses',
      },
      {
        prompt: 'Given def greet(name, greeting="Hello"):, what happens if you call greet("Sam")?',
        options: [
          'Python raises a TypeError for missing arguments',
          'greeting uses its default value "Hello"',
          'Both name and greeting become "Sam"',
          'The function returns None without running',
        ],
        answer: 'greeting uses its default value "Hello"',
      },
    ],
  },
  {
    id: 9,
    levelTag: 'LEVEL 09',
    title: 'Dictionaries: Storing Data as Key-Value Pairs',
    summary:
      'Dictionaries store data in labeled key-value pairs inside curly braces { }, letting you look up values by name instead of guessing numeric positions.',
    sections: [
      {
        heading: 'Keys, Values & Fast Lookups',
        body: 'A dictionary connects each key to a value using a colon :, such as player = {"name": "Kai", "level": 9, "hp": 100}. Instead of remembering an index number like 0 or 1, you grab data straight by key—like player["hp"]—or safely with player.get("hp", 0) so missing keys do not crash your program.',
      },
      {
        heading: 'Adding, Updating & Removing Entries',
        body: 'Dictionaries are mutable, so you can add a new key or update an existing one with dict[key] = value, such as player["hp"] = 85 or player["mana"] = 40. Use .pop(key) or del dict[key] when you need to remove an entry.',
      },
      {
        heading: 'Looping Through Keys, Values & Items',
        body: 'You can iterate cleanly over a dictionary with .keys(), .values(), or .items()—where .items() gives both the key and value together in a for loop.',
      },
    ],
    checkpoints: [
      'Dictionaries {key: value} pair unique keys with values for clear, named lookups.',
      'Use .get(key, default) when a key might not exist so your code avoids KeyError crashes.',
      'Loop with .items() when you want both the key and value on each pass.',
    ],
    code: `# Level 09: Player load-out dictionary\nloadout = {\n    "hero": "Nova",\n    "weapon": "Plasma Bow",\n    "gold": 250,\n}\n\nloadout["gold"] += 75\nloadout["pet"] = "Mini Drone"\n\nfor stat, detail in loadout.items():\n    print(f"{stat}: {detail}")\n\nprint("Shield check:", loadout.get("shield", "None equipped"))`,
    tryTask: 'Add a "rank" key to loadout and change "gold" in the editor, then click "Open in Editor" to see the updated output.',
    questions: [
      {
        prompt: 'Why is dict.get("score", 0) often safer than writing dict["score"] directly?',
        options: [
          'It automatically deletes "score" after reading it',
          'It returns 0 instead of raising a KeyError if "score" is missing',
          'It sorts the dictionary keys in reverse order',
          'It converts all values in the dictionary to integers',
        ],
        answer: 'It returns 0 instead of raising a KeyError if "score" is missing',
      },
      {
        prompt: 'Which dictionary method gives you both the key and the value when looping with a for loop?',
        options: ['.keys()', '.values()', '.items()', '.pairs()'],
        answer: '.items()',
      },
      {
        prompt: 'What happens if you assign loadout["gold"] = 500 on an existing key?',
        options: [
          'It creates a second "gold" key with a different value',
          'It updates the existing "gold" value to 500',
          'It removes "gold" from the dictionary',
          'It raises a TypeError because keys cannot be changed',
        ],
        answer: 'It updates the existing "gold" value to 500',
      },
    ],
  },
  {
    id: 10,
    levelTag: 'LEVEL 10',
    title: 'Error Handling: Catching Crashes with try & except',
    summary:
      'Unexpected inputs or bad data can crash a program mid-run—try and except blocks let Python catch specific errors gracefully and keep your app running.',
    sections: [
      {
        heading: 'Why Errors Happen & How try / except Works',
        body: 'When Python hits a problem—like dividing by zero or turning "abc" into an int()—it raises an exception and stops the program unless handled. Code inside try runs normally, and if a matching error happens, Python jumps straight to except instead of crashing.',
      },
      {
        heading: 'Catching Specific Errors Cleanly',
        body: 'Catching specific exceptions like ValueError or ZeroDivisionError is much clearer than catching everything blindly. You can even stack multiple except blocks to give tailored feedback for different mistakes.',
      },
      {
        heading: 'else & finally for Clean Wrap-Ups',
        body: 'An optional else block runs only when the try block succeeds without any errors, while a finally block runs no matter what—great for cleanup messages or closing resources.',
      },
    ],
    checkpoints: [
      'Put code that might fail inside try and handle predictable problems in except instead of letting the program crash.',
      'Target specific error types like ValueError or ZeroDivisionError when you know what mistake to expect.',
      'Use else for success-only steps and finally for cleanup code that always runs.',
    ],
    code: `# Level 10: Safe potion split calculator\ndef split_potions(total_potions, party_size):\n    try:\n        potions = int(total_potions)\n        members = int(party_size)\n        share = potions / members\n    except ValueError:\n        return "Please enter valid whole numbers!"\n    except ZeroDivisionError:\n        return "Party size cannot be zero!"\n    else:\n        return f"Each hero gets {share:.1f} potions."\n    finally:\n        print("Potion check finished.")\n\nprint(split_potions("9", "3"))\nprint(split_potions("9", "0"))\nprint(split_potions("abc", "2"))`,
    tryTask: 'Change split_potions("9", "0") to split_potions("10", "4") and run it in the editor to see how else and finally behave.',
    questions: [
      {
        prompt: 'What happens when an error occurs inside a try block that has a matching except block?',
        options: [
          'The program immediately deletes the broken file',
          'Python jumps to the matching except block instead of crashing with an unhandled traceback',
          'Python skips the rest of the entire script permanently',
          'The except block is ignored unless a while loop is used',
        ],
        answer: 'Python jumps to the matching except block instead of crashing with an unhandled traceback',
      },
      {
        prompt: 'Which exception is typically raised when dividing a number by 0 in Python?',
        options: ['ValueError', 'ZeroDivisionError', 'KeyError', 'IndexError'],
        answer: 'ZeroDivisionError',
      },
      {
        prompt: 'When does code inside a finally block run?',
        options: [
          'Only when an error happens',
          'Only when no error happens',
          'Always, whether an error occurred or not',
          'Only inside functions that do not use return',
        ],
        answer: 'Always, whether an error occurred or not',
      },
    ],
  },
  {
    id: 11,
    levelTag: 'LEVEL 11',
    title: 'File Handling: Reading & Writing Files with with open',
    summary:
      'Variables only live in memory while a program runs—opening files with a with block lets Python save data to disk and read it back safely without leaving files open.',
    sections: [
      {
        heading: 'Why Use with open()?',
        body: 'Using open("notes.txt", "r") inside a with statement creates a context manager that automatically closes the file when the indented block finishes—even if an error happens halfway through. That prevents locked files and lost data.',
      },
      {
        heading: 'File Modes: "r", "w", and "a"',
        body: 'The mode string tells Python how you want to use the file: "r" reads an existing file, "w" writes a new file (or overwrites existing contents if the file already exists), and "a" appends new lines to the end without wiping what is already there.',
      },
      {
        heading: 'Reading Lines Cleanly & Handling Missing Files',
        body: 'You can loop directly over a file object with for line in f: to process one line at a time, and use .strip() to clean off trailing newline characters (\\n). Pairing with open() inside a try / except FileNotFoundError block keeps missing files from crashing your program.',
      },
    ],
    checkpoints: [
      'Always prefer with open(...) as f: so Python closes the file automatically when the block ends.',
      'Be careful with "w" mode—it overwrites existing content—while "a" adds new text to the end.',
      'Wrap file reads in try / except FileNotFoundError when a file might not exist yet.',
    ],
    code: `# Level 11: High-score log & safe reader\nlog_file = "high_scores.txt"\n\nwith open(log_file, "w", encoding="utf-8") as f:\n    f.write("PLAYER_ONE: 1200\\n")\n\nwith open(log_file, "a", encoding="utf-8") as f:\n    f.write("SPEED_RUNNER: 1540\\n")\n\ntry:\n    with open(log_file, "r", encoding="utf-8") as f:\n        for line in f:\n            print("Saved entry:", line.strip())\nexcept FileNotFoundError:\n    print("Score file not found yet.")`,
    tryTask: 'Add another .write() line with your own gamer tag and score in append ("a") mode, then run it in the editor.',
    questions: [
      {
        prompt: 'What is the biggest advantage of using "with open(...) as f:" instead of calling open() alone?',
        options: [
          'It automatically closes the file when the block finishes, even if an error occurs',
          'It converts text files into JSON automatically',
          'It compresses large files into zip archives',
          'It lets you edit files without specifying a mode',
        ],
        answer: 'It automatically closes the file when the block finishes, even if an error occurs',
      },
      {
        prompt: 'What happens when you open an existing file using mode "w" (write)?',
        options: [
          'Python appends new text to the bottom without changing existing lines',
          'Python overwrites the file’s existing contents (or creates it if missing)',
          'Python opens the file in read-only mode',
          'Python immediately deletes the file from disk',
        ],
        answer: 'Python overwrites the file’s existing contents (or creates it if missing)',
      },
      {
        prompt: 'Which mode should you use to add new log lines to the end of an existing file without erasing past entries?',
        options: ['"r"', '"w"', '"a"', '"x"'],
        answer: '"a"',
      },
    ],
  },
  {
    id: 12,
    levelTag: 'LEVEL 12',
    title: 'Modules, Imports & the Standard Library',
    summary:
      'Instead of building every tool from scratch, Python lets you import ready-made code from modules and its built-in standard library—like math, random, and datetime—or split your own project into clean files.',
    sections: [
      {
        heading: 'Importing Modules & Specific Functions',
        body: 'A module is simply a Python file containing reusable functions, variables, or classes. You can bring in a whole module with import random and call random.choice(items), or import just what you need with from math import sqrt so you can call sqrt(16) directly.',
      },
      {
        heading: 'Using Aliases with "as"',
        body: 'When a module name is long or you want extra clarity, use as to give it a short nickname—like import datetime as dt. Aliases keep code tidy and help avoid name clashes between different modules.',
      },
      {
        heading: 'Organizing Your Own Code & __name__ == "__main__"',
        body: 'As your program grows, moving helper functions into their own .py file keeps your main file clean. Adding if __name__ == "__main__": around test or run code ensures it executes when you run that file directly, without accidentally running when another file imports it.',
      },
    ],
    checkpoints: [
      'Use import module_name to load a module, or from module_name import item to grab specific pieces.',
      'Use as to create clean aliases (like import random as rnd) when helpful.',
      'Guard direct-run code with if __name__ == "__main__": so importing a file stays side-effect free.',
    ],
    code: `# Level 12: Mystery loot spinner with standard library modules\nimport random\nfrom datetime import datetime\n\nloot_pool = ["Turbo Boots", "Laser Shield", "XP Magnet", "Mystery Key"]\npicked_item = random.choice(loot_pool)\nrolled_at = datetime.now().strftime("%H:%M:%S")\n\nprint(f"[{rolled_at}] You unlocked: {picked_item}!")`,
    tryTask: 'Add two new items to loot_pool and use random.randint(1, 100) to print a bonus roll number, then run it in the editor.',
    questions: [
      {
        prompt: 'What is the difference between "import math" and "from math import sqrt"?',
        options: [
          'import math deletes built-in functions, while from math import sqrt keeps all of them',
          'import math loads the module so you access functions via math.sqrt(), while from math import sqrt lets you call sqrt() directly',
          'from math import sqrt only works for external third-party packages',
          'There is no difference in how you call the function',
        ],
        answer: 'import math loads the module so you access functions via math.sqrt(), while from math import sqrt lets you call sqrt() directly',
      },
      {
        prompt: 'Why do developers put run code inside "if __name__ == \'__main__\':"?',
        options: [
          'To make loops run ten times faster',
          'To prevent code from running automatically when the file is imported as a module by another file',
          'To convert strings into integers automatically',
          'To skip syntax checking in Python',
        ],
        answer: 'To prevent code from running automatically when the file is imported as a module by another file',
      },
      {
        prompt: 'Which standard library module would you typically import to pick random items or numbers?',
        options: ['random', 'math', 'string', 'sys'],
        answer: 'random',
      },
    ],
  },
  {
    id: 13,
    levelTag: 'BONUS LEVEL',
    title: "What's next?",
    summary:
      'You now have the core Python building blocks down—variables, decisions, loops, strings, collections, functions, dictionaries, error handling, files, and modules. Next comes picking a direction that excites you and building real projects.',
    vectorScenes: [
      {
        id: 'ai-quantum',
        label: 'AI / ML, Data & Quantum',
        caption: 'Model training loops, data pipelines & quantum states',
      },
      {
        id: 'backend-fintech',
        label: 'Backend, APIs & FinTech',
        caption: 'Fast endpoints, app logic & reliable transaction checks',
      },
      {
        id: 'devops-sec',
        label: 'DevOps, Security & Wildcards',
        caption: 'Automated pipelines, threat checks & creative tech',
      },
    ],
    sections: [
      {
        heading: 'AI/ML, Data Science & Quantum Computing',
        body: 'If you love patterns, predictions, and big questions, Python is the launchpad for AI and Machine Learning (with tools like NumPy, Pandas, scikit-learn, and PyTorch), Data Science and analytics, and even Quantum Computing (using Python-based frameworks like Qiskit or Cirq to experiment with quantum circuits). Start with clean data and small models before chasing huge systems.',
      },
      {
        heading: 'Backend, APIs, App Development & FinTech',
        body: 'If you like building software that powers real products, look into Backend and API building (with frameworks like FastAPI, Flask, or Django), App Development (desktop tools, mobile backends, or cross-platform apps), and FinTech—where Python helps build payment workflows, ledger checks, fraud detection, and automated financial tools where accuracy and security matter.',
      },
      {
        heading: 'DevOps, Cybersecurity & Anything Else You Love',
        body: 'If you enjoy automation, infrastructure, or defending systems, DevOps uses Python to automate deployments, cloud scripts, and monitoring, while Cybersecurity uses Python for log analysis, scripting checks, automation, and security tooling. You can also explore game dev, robotics, web scraping, or creative coding—the best rule is to pick one topic, build a small project, and learn by fixing real bugs.',
      },
    ],
    checkpoints: [
      'Your core Python fundamentals transfer to every path—pick one exciting area first instead of trying to learn ten at once.',
      'Build small, real projects (like an API, a data tracker, a security script, or a mini tool) to turn syntax into real skill.',
      'Stay curious: whether it is AI/ML, FinTech, DevOps, cybersecurity, quantum computing, or creative tech, consistency beats rushing.',
    ],
    code: `# Bonus Level: Pick your next adventure\npath_options = {\n    "1": ("AI / ML & Data Science", "Explore Pandas, scikit-learn, and PyTorch on real datasets."),\n    "2": ("Backend & APIs", "Build fast web endpoints and databases with FastAPI or Django."),\n    "3": ("FinTech & App Dev", "Create reliable payment logic, calculators, and user apps."),\n    "4": ("DevOps & Cybersecurity", "Automate workflows, inspect logs, and write security scripts."),\n    "5": ("Quantum & Wildcards", "Try quantum SDKs, games, automation, or whatever sparks you."),\n}\n\nchosen_path = "2"\ntrack_name, next_step = path_options[chosen_path]\n\nprint(f"Chosen Track: {track_name}")\nprint(f"First Move: {next_step}")\nprint("Rule of thumb: Build one small project every week!")`,
    tryTask: 'Change chosen_path to "1", "3", "4", or "5" (or add your own custom track!) and run it in the editor.',
    questions: [
      {
        prompt: 'After finishing core Python basics, what is one of the best ways to grow your skills?',
        options: [
          'Pick one area that interests you and build small, practical projects using relevant libraries or tools',
          'Memorize every single module in existence before writing any more code',
          'Stop using functions and files so programs stay simple',
          'Only copy code without ever reading errors or testing changes',
        ],
        answer: 'Pick one area that interests you and build small, practical projects using relevant libraries or tools',
      },
      {
        prompt: 'Which path focuses on building server routes, endpoints, and data connections for apps?',
        options: [
          'Backend and API building',
          'Only changing CSS colors',
          'Avoiding all external libraries',
          'Disabling error handling',
        ],
        answer: 'Backend and API building',
      },
      {
        prompt: 'Where does Python fit into fields like DevOps, FinTech, AI/ML, and Cybersecurity?',
        options: [
          'It is only used for basic calculator demos and cannot scale',
          'It serves as a practical, readable language for automation, data work, APIs, scripting, and tooling across many industries',
          'It replaces all databases and networks automatically',
          'It can only run inside a single static text file',
        ],
        answer: 'It serves as a practical, readable language for automation, data work, APIs, scripting, and tooling across many industries',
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

function getHighestUnlockedIndex(completedLevels) {
  const completedIds = new Set(completedLevels)
  let index = 0
  while (index < PYTHON_LEVELS.length - 1 && completedIds.has(PYTHON_LEVELS[index].id)) {
    index += 1
  }
  return index
}

export default function PythonTrack({ onOpenEditor, onCompleteLevel, completedLevels = [] }) {
  const [currentIdx, setCurrentIdx] = useState(() => getHighestUnlockedIndex(completedLevels))
  const [highestUnlocked, setHighestUnlocked] = useState(() =>
    getHighestUnlockedIndex(completedLevels)
  )
  const [questionIdx, setQuestionIdx] = useState(0)
  const [solvedQuestions, setSolvedQuestions] = useState([])
  const [selectedOption, setSelectedOption] = useState('')
  const [attemptState, setAttemptState] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [vectorSceneId, setVectorSceneId] = useState('ai-quantum')

  const level = PYTHON_LEVELS[currentIdx]
  const levelQuestions = getLevelQuestions(level)
  const activeQuestion = levelQuestions[questionIdx] || levelQuestions[0]
  const allLevelQuestionsSolved =
    levelQuestions.length > 0 &&
    levelQuestions.every((_, idx) => solvedQuestions.includes(idx))
  const isNextUnlocked = allLevelQuestionsSolved || currentIdx < highestUnlocked

  useEffect(() => {
    document.getElementById('python-track')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [currentIdx])

  function resetLevelState() {
    setQuestionIdx(0)
    setSolvedQuestions([])
    setSelectedOption('')
    setStatusMessage('')
    setAttemptState('idle')
    setVectorSceneId('ai-quantum')
  }

  function handleSelectLevel(idx) {
    if (idx > highestUnlocked) {
      setAttemptState('wrong')
      setStatusMessage(
        `Pass Level ${PYTHON_LEVELS[idx - 1].id} first to unlock Level ${PYTHON_LEVELS[idx].id}.`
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
          Math.min(PYTHON_LEVELS.length - 1, currentIdx + 1)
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
    if (currentIdx < PYTHON_LEVELS.length - 1) {
      resetLevelState()
      setCurrentIdx((prev) => prev + 1)
    }
  }

  return (
    <section className="section duo-pop" id="python-track">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-kicker">PYTHON LESSON MODULE · CLEAR, SIMPLE ENGLISH</span>
            <h2>{level.title}</h2>
          </div>

          <div className="holomat-lang-tabs" role="tablist" aria-label="Python Levels">
            {PYTHON_LEVELS.map((item, idx) => {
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
            <span className="challenge-badge">{level.levelTag} · PYTHON</span>
            <span className="challenge-step">
              LEVEL {currentIdx + 1} / {PYTHON_LEVELS.length}
            </span>
          </div>

          <p>{level.summary}</p>

          {level.sections?.map((sec) => (
            <div key={sec.heading} className="lesson-block-card">
              <h3>{sec.heading}</h3>
              <p>{sec.body}</p>
            </div>
          ))}

          {Array.isArray(level.vectorScenes) && level.vectorScenes.length > 0 && (
            <div className="lesson-block-card vector-stage-card">
              <div className="vector-stage-head">
                <div>
                  <span className="section-kicker">ANIMATED VECTOR MAP</span>
                  <h3>Explore Where Python Can Take You</h3>
                </div>

                <div className="vector-scene-tabs" role="tablist" aria-label="Future Python Tracks">
                  {level.vectorScenes.map((scene) => (
                    <button
                      type="button"
                      key={scene.id}
                      role="tab"
                      aria-selected={vectorSceneId === scene.id}
                      className={`vector-scene-btn duo-3d ${
                        vectorSceneId === scene.id ? 'active' : ''
                      }`}
                      onClick={() => setVectorSceneId(scene.id)}
                    >
                      {scene.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="vector-canvas-wrap">
                {vectorSceneId === 'ai-quantum' && (
                  <svg
                    viewBox="0 0 640 210"
                    className="vector-svg scene-ai"
                    role="img"
                    aria-label="Animated vector diagram for AI, Machine Learning, Data Science, and Quantum Computing"
                  >
                    <path
                      className="vec-draw-path vec-path-1"
                      d="M 90 105 L 235 55 L 385 105 L 530 65"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      className="vec-draw-path vec-path-2"
                      d="M 90 105 L 235 155 L 385 105 L 530 145"
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    <g className="vec-float-slow">
                      <circle cx="90" cy="105" r="24" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
                      <text x="90" y="109" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace">
                        DATA
                      </text>
                    </g>

                    <g className="vec-float-alt">
                      <circle cx="235" cy="55" r="22" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
                      <text x="235" y="59" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace">
                        ML
                      </text>
                    </g>

                    <g className="vec-float-slow">
                      <circle cx="235" cy="155" r="22" fill="#1e293b" stroke="#22c55e" strokeWidth="2.5" />
                      <text x="235" y="159" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily="monospace">
                        PANDAS
                      </text>
                    </g>

                    <g className="vec-pulse-node">
                      <circle cx="385" cy="105" r="28" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
                      <text x="385" y="109" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace">
                        AI/PYTORCH
                      </text>
                    </g>

                    <g transform="translate(530, 105)">
                      <circle
                        className="vec-orbit-ring"
                        cx="0"
                        cy="0"
                        r="34"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="2"
                        strokeDasharray="8 6"
                      />
                      <ellipse
                        cx="0"
                        cy="0"
                        rx="38"
                        ry="14"
                        fill="none"
                        stroke="#a78bfa"
                        strokeWidth="2"
                      />
                      <circle cx="0" cy="0" r="8" fill="#38bdf8" />
                      <text x="0" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
                        QUANTUM
                      </text>
                    </g>
                  </svg>
                )}

                {vectorSceneId === 'backend-fintech' && (
                  <svg
                    viewBox="0 0 640 210"
                    className="vector-svg scene-api"
                    role="img"
                    aria-label="Animated vector diagram for Backend APIs, App Development, and FinTech"
                  >
                    <path
                      className="vec-draw-path vec-path-1"
                      d="M 110 105 H 295 H 495"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="3.5"
                      strokeDasharray="10 8"
                    />
                    <path
                      className="vec-draw-path vec-path-2"
                      d="M 295 105 V 48 M 295 105 V 162"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                    />

                    <g className="vec-float-slow">
                      <rect x="55" y="72" width="110" height="66" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
                      <text x="110" y="102" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace">
                        APP / UI
                      </text>
                      <text x="110" y="119" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                        GET / POST
                      </text>
                    </g>

                    <g className="vec-pulse-node">
                      <rect x="235" y="70" width="120" height="70" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
                      <text x="295" y="102" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace">
                        API SERVER
                      </text>
                      <text x="295" y="120" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                        FastAPI / Django
                      </text>
                    </g>

                    <g className="vec-float-alt">
                      <rect x="440" y="72" width="130" height="66" rx="12" fill="#1e293b" stroke="#22c55e" strokeWidth="2.5" />
                      <text x="505" y="102" textAnchor="middle" fill="#86efac" fontSize="11" fontFamily="monospace">
                        FINTECH LEDGER
                      </text>
                      <text x="505" y="119" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
                        BALANCES &amp; RULES
                      </text>
                    </g>

                    <circle className="vec-packet" cx="110" cy="105" r="6" fill="#38bdf8" />
                  </svg>
                )}

                {vectorSceneId === 'devops-sec' && (
                  <svg
                    viewBox="0 0 640 210"
                    className="vector-svg scene-sec"
                    role="img"
                    aria-label="Animated vector diagram for DevOps, Cybersecurity, and Creative Wildcards"
                  >
                    <path
                      className="vec-draw-path vec-path-1"
                      d="M 85 105 C 165 45, 235 165, 320 105 C 405 45, 475 165, 555 105"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    <g className="vec-float-slow" transform="translate(175, 105)">
                      <path
                        d="M 0 -28 L 24 -18 V 4 C 24 20, 12 31, 0 36 C -12 31, -24 20, -24 4 V -18 Z"
                        fill="#0f172a"
                        stroke="#38bdf8"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M -9 3 L -2 10 L 11 -5"
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text x="0" y="52" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
                        CYBERSEC
                      </text>
                    </g>

                    <g transform="translate(320, 105)">
                      <circle
                        className="vec-orbit-ring"
                        cx="0"
                        cy="0"
                        r="26"
                        fill="#1e293b"
                        stroke="#38bdf8"
                        strokeWidth="3"
                        strokeDasharray="10 6"
                      />
                      <circle cx="0" cy="0" r="9" fill="#38bdf8" />
                      <text x="0" y="48" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace">
                        DEVOPS
                      </text>
                    </g>

                    <g className="vec-float-alt" transform="translate(475, 105)">
                      <polygon
                        points="0,-26 8,-8 26,0 8,8 0,26 -8,8 -26,0 -8,-8"
                        fill="#1e293b"
                        stroke="#f59e0b"
                        strokeWidth="2.5"
                      />
                      <text x="0" y="48" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace">
                        WILDCARDS
                      </text>
                    </g>
                  </svg>
                )}
              </div>

              <p className="vector-caption">
                {level.vectorScenes.find((s) => s.id === vectorSceneId)?.caption}
              </p>
            </div>
          )}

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
            filename={`lesson_${level.id}.py`}
            language="Python"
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

              {currentIdx < PYTHON_LEVELS.length - 1 && (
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
