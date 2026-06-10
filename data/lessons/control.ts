import type { Lesson } from "@/types";

export const controlLessons: Lesson[] = [
  {
    id: "ctrl-if",
    slug: "if-statements",
    moduleId: "control",
    title: "If Statements",
    summary: "Branch on conditions, including the if-with-statement form.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xp: 60,
    theory: [
      {
        kind: "paragraph",
        text: "An if statement runs code only when a condition is true. Go does not use parentheses around the condition, but braces are mandatory.",
      },
      {
        kind: "code",
        code: 'age := 20\nif age >= 18 {\n    fmt.Println("Adult")\n} else if age >= 13 {\n    fmt.Println("Teen")\n} else {\n    fmt.Println("Child")\n}',
      },
      {
        kind: "heading",
        text: "If with a short statement",
      },
      {
        kind: "paragraph",
        text: "You can run a short statement before the condition. The variable it declares is scoped to the if/else block — a very common pattern with error handling.",
      },
      {
        kind: "code",
        code: 'if n, err := strconv.Atoi("42"); err == nil {\n    fmt.Println("Parsed:", n)\n} else {\n    fmt.Println("Bad number")\n}',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "The opening brace { must be on the same line as the if. Go's automatic semicolon insertion will break your code otherwise.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "code-prediction",
        prompt: "What does this print?",
        code: 'x := 7\nif x > 5 {\n    fmt.Println("big")\n} else {\n    fmt.Println("small")\n}',
        options: ["big", "small", "nothing", "error"],
        answer: 0,
        explanation: "7 > 5 is true, so it prints 'big'.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Are parentheses required around an if condition in Go?",
        options: ["Yes, always", "No, but braces are required"],
        answer: 1,
        explanation: "Go omits the parentheses but always requires braces.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "A variable declared in an `if x := ...; cond {}` is scoped to the ______ block. (one word — the keyword)",
        answer: "if",
        explanation:
          "The short-statement variable is visible only within the if/else.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "Does this compile?",
        code: 'if true\n{\n    fmt.Println("hi")\n}',
        options: ["Yes", "No — brace must be on the if line"],
        answer: 1,
        explanation:
          "Automatic semicolon insertion adds a semicolon after `true`, breaking the statement.",
      },
    ],
  },
  {
    id: "ctrl-switch",
    slug: "switch-statements",
    moduleId: "control",
    title: "Switch Statements",
    summary: "Clean multi-way branching with no fallthrough by default.",
    difficulty: "beginner",
    estimatedMinutes: 9,
    xp: 60,
    theory: [
      {
        kind: "paragraph",
        text: "Switch is a cleaner alternative to long if-else chains. In Go, cases do NOT fall through by default — no break needed.",
      },
      {
        kind: "code",
        code: 'switch day {\ncase "Sat", "Sun":\n    fmt.Println("Weekend")\ndefault:\n    fmt.Println("Weekday")\n}',
      },
      {
        kind: "heading",
        text: "Expressionless switch",
      },
      {
        kind: "paragraph",
        text: "A switch with no expression acts like a clean if-else chain — each case is a boolean condition.",
      },
      {
        kind: "code",
        code: 'switch {\ncase score >= 90:\n    grade = "A"\ncase score >= 80:\n    grade = "B"\ndefault:\n    grade = "F"\n}',
      },
      {
        kind: "callout",
        tone: "info",
        text: "Use the fallthrough keyword if you explicitly want execution to continue into the next case — it's rarely needed.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "By default, after a matching case runs, Go switch…",
        options: [
          "falls through to the next case",
          "stops (no break needed)",
          "loops back to the top",
          "throws an error",
        ],
        answer: 1,
        explanation: "Go cases break automatically; use fallthrough to continue.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What prints when day is \"Sun\"?",
        code: 'switch day {\ncase "Sat", "Sun":\n    fmt.Println("Weekend")\ndefault:\n    fmt.Println("Weekday")\n}',
        options: ["Weekend", "Weekday", "both", "nothing"],
        answer: 0,
        explanation: "Sun matches the first case; cases can list multiple values.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "To explicitly continue into the next case, use the ______ keyword.",
        answer: "fallthrough",
        explanation: "fallthrough forces execution into the following case.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "A switch with no expression behaves like…",
        options: [
          "an infinite loop",
          "an if-else chain",
          "a function call",
          "a no-op",
        ],
        answer: 1,
        explanation: "Expressionless switch evaluates boolean cases top to bottom.",
      },
    ],
    challenge: {
      id: "ch-switch",
      title: "Grade Classifier",
      difficulty: "beginner",
      description:
        "Given score := 84, print the letter grade: 90+ = A, 80-89 = B, 70-79 = C, otherwise F. Print just the letter.",
      exampleInput: "score = 84",
      exampleOutput: "B",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    score := 84\n    // determine and print the grade\n}',
      hints: [
        "Use an expressionless switch with boolean cases.",
        "Order matters: check the highest threshold first.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    score := 84\n    var grade string\n    switch {\n    case score >= 90:\n        grade = "A"\n    case score >= 80:\n        grade = "B"\n    case score >= 70:\n        grade = "C"\n    default:\n        grade = "F"\n    }\n    fmt.Println(grade)\n}',
      solutionExplanation:
        "An expressionless switch evaluates each boolean case in order; 84 fails >=90 but passes >=80, so grade is B.",
      xp: 80,
    },
  },
  {
    id: "ctrl-loops",
    slug: "loops",
    moduleId: "control",
    title: "Loops",
    summary: "The for loop in all its forms — Go's only loop keyword.",
    difficulty: "beginner",
    estimatedMinutes: 10,
    xp: 70,
    theory: [
      {
        kind: "paragraph",
        text: "Go has exactly one loop keyword: for. It covers every looping need — counting, while-style, infinite, and range loops.",
      },
      {
        kind: "code",
        code: "// classic counting loop\nfor i := 0; i < 3; i++ {\n    fmt.Println(i)\n}\n\n// while-style loop\nn := 1\nfor n < 100 {\n    n *= 2\n}\n\n// infinite loop\nfor {\n    break\n}",
      },
      {
        kind: "heading",
        text: "Range loops",
      },
      {
        kind: "paragraph",
        text: "for-range iterates over slices, arrays, maps, strings, and channels, giving you the index/key and value.",
      },
      {
        kind: "code",
        code: 'nums := []int{10, 20, 30}\nfor i, v := range nums {\n    fmt.Println(i, v)\n}\n\n// ignore the index with _\nfor _, v := range nums {\n    fmt.Println(v)\n}',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Use the blank identifier _ to discard the index or value you don't need.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "How many loop keywords does Go have?",
        options: ["3 (for, while, do)", "2 (for, while)", "1 (for)", "0"],
        answer: 2,
        explanation: "for is Go's only loop keyword and handles every case.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "How many lines does this print?",
        code: "for i := 0; i < 3; i++ {\n    fmt.Println(i)\n}",
        options: ["2", "3", "4", "infinite"],
        answer: 1,
        explanation: "It prints i = 0, 1, 2 — three lines.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "To iterate over a slice's index and value, use a ______ loop. (one word)",
        answer: "range",
        explanation: "for-range yields index and value for slices.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "What is printed last?",
        code: 'for i, c := range "Go" {\n    fmt.Println(i, string(c))\n}',
        options: ["0 G", "1 o", "2 o", "error"],
        answer: 1,
        explanation:
          'Ranging over "Go" yields (0,G) then (1,o); last is "1 o".',
      },
    ],
    challenge: {
      id: "ch-loops",
      title: "Sum 1 to N",
      difficulty: "beginner",
      description:
        "Given n := 10, compute and print the sum of all integers from 1 to n inclusive.",
      exampleInput: "n = 10",
      exampleOutput: "55",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    n := 10\n    // compute the sum 1..n\n}',
      hints: ["Use a for loop with an accumulator.", "Start the sum at 0."],
      solution:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    n := 10\n    sum := 0\n    for i := 1; i <= n; i++ {\n        sum += i\n    }\n    fmt.Println(sum)\n}',
      solutionExplanation:
        "We accumulate each integer from 1 through n into sum. For n=10 the total is 55.",
      xp: 80,
    },
  },
  {
    id: "ctrl-break-continue",
    slug: "break-and-continue",
    moduleId: "control",
    title: "Break & Continue",
    summary: "Control loop flow, including labeled break and continue.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xp: 60,
    theory: [
      {
        kind: "paragraph",
        text: "break exits the innermost loop immediately. continue skips to the next iteration.",
      },
      {
        kind: "code",
        code: "for i := 0; i < 10; i++ {\n    if i == 5 {\n        break // stop the loop\n    }\n    if i%2 == 0 {\n        continue // skip even numbers\n    }\n    fmt.Println(i) // prints 1, 3\n}",
      },
      {
        kind: "heading",
        text: "Labeled break & continue",
      },
      {
        kind: "paragraph",
        text: "Labels let you break or continue an outer loop from inside a nested loop.",
      },
      {
        kind: "code",
        code: "outer:\nfor i := 0; i < 3; i++ {\n    for j := 0; j < 3; j++ {\n        if i+j == 2 {\n            break outer\n        }\n        fmt.Println(i, j)\n    }\n}",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Labeled breaks are clearer than flag variables when escaping nested loops.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What does continue do?",
        options: [
          "Exits the loop",
          "Skips to the next iteration",
          "Restarts the program",
          "Pauses execution",
        ],
        answer: 1,
        explanation: "continue jumps to the next loop iteration.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What does this print?",
        code: "for i := 0; i < 5; i++ {\n    if i == 3 {\n        break\n    }\n    fmt.Print(i)\n}",
        options: ["012", "0123", "01234", "1234"],
        answer: 0,
        explanation: "break stops before printing 3, so output is 012.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "To break out of an outer loop from a nested loop, use a ______. (one word)",
        answer: "label",
        explanation: "A label like `outer:` lets break/continue target outer loops.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "What does this print?",
        code: "for i := 0; i < 5; i++ {\n    if i%2 == 0 {\n        continue\n    }\n    fmt.Print(i)\n}",
        options: ["024", "13", "135", "01234"],
        answer: 1,
        explanation:
          "Even numbers are skipped; only 1 and 3 are below 5 and odd... and 5 is excluded, so 13.",
      },
    ],
  },
  {
    id: "ctrl-defer",
    slug: "defer",
    moduleId: "control",
    title: "Defer",
    summary: "Schedule cleanup that runs when a function returns.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xp: 60,
    theory: [
      {
        kind: "paragraph",
        text: "defer schedules a function call to run just before the surrounding function returns. It's the idiomatic way to handle cleanup like closing files or unlocking mutexes.",
      },
      {
        kind: "code",
        code: 'f, err := os.Open("data.txt")\nif err != nil {\n    return err\n}\ndefer f.Close() // runs when the function returns',
      },
      {
        kind: "heading",
        text: "LIFO order",
      },
      {
        kind: "paragraph",
        text: "Deferred calls run in last-in, first-out order. Arguments are evaluated when defer is executed, not when the deferred call runs.",
      },
      {
        kind: "code",
        code: 'func main() {\n    for i := 0; i < 3; i++ {\n        defer fmt.Println(i)\n    }\n}\n// prints: 2, 1, 0',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Because defer arguments are captured immediately, defer fmt.Println(i) records the value of i at that moment.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "When does a deferred call run?",
        options: [
          "Immediately",
          "Just before the surrounding function returns",
          "At program exit",
          "Never",
        ],
        answer: 1,
        explanation: "Deferred calls execute as the enclosing function returns.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What does this print?",
        code: 'func main() {\n    defer fmt.Print("A")\n    defer fmt.Print("B")\n    fmt.Print("C")\n}',
        options: ["ABC", "CBA", "CAB", "BCA"],
        answer: 1,
        explanation:
          "C prints first, then deferred calls run LIFO: B then A → CBA.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt: "Deferred calls run in ______ order. (acronym, 4 letters)",
        answer: "LIFO",
        explanation: "Last-in, first-out — like a stack.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "When are a deferred call's arguments evaluated?",
        options: [
          "When the deferred call finally runs",
          "When the defer statement is executed",
          "Randomly",
          "Never",
        ],
        answer: 1,
        explanation:
          "Arguments are captured at the time defer is reached, not at return.",
      },
    ],
  },
];
