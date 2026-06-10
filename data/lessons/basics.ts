import type { Lesson } from "@/types";

export const basicsLessons: Lesson[] = [
  {
    id: "var-variables",
    slug: "variables",
    moduleId: "basics",
    title: "Variables",
    summary: "Declare variables with var, :=, and type inference.",
    difficulty: "beginner",
    estimatedMinutes: 9,
    xp: 60,
    theory: [
      {
        kind: "paragraph",
        text: "A variable is a named storage location for a value. Go gives you several ways to declare one.",
      },
      {
        kind: "code",
        code: 'var age int = 30        // explicit type and value\nvar name = "Ada"        // type inferred from value\nvar active bool         // zero value: false\ncount := 10             // short declaration (inside functions only)',
      },
      {
        kind: "heading",
        text: "The short declaration :=",
      },
      {
        kind: "paragraph",
        text: "Inside functions, `:=` declares and initializes in one step, inferring the type. It's the most common form you'll write.",
      },
      {
        kind: "code",
        code: 'func main() {\n    city := "Berlin"\n    temp := 21.5\n    fmt.Println(city, temp)\n}',
      },
      {
        kind: "heading",
        text: "Zero values",
      },
      {
        kind: "paragraph",
        text: "Every variable declared without an explicit value gets a zero value: 0 for numbers, false for booleans, \"\" for strings, and nil for pointers, slices, maps, and interfaces. There is no 'uninitialized garbage' in Go.",
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Go does not allow unused local variables — they cause a compile error. This keeps code clean but can surprise newcomers.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Which operator both declares and initializes inside a function?",
        options: ["=", ":=", "==", "::"],
        answer: 1,
        explanation: "`:=` is the short variable declaration.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What is the value of x?",
        code: "var x int\nfmt.Println(x)",
        options: ["nil", "0", "undefined", "an error"],
        answer: 1,
        explanation: "The zero value of an int is 0.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "The zero value of a string is the ______ string (two words, e.g. 'empty XXXX' → just type the second word).",
        answer: "string",
        explanation: 'The zero value of a string is the empty string "".',
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "Does this compile?",
        code: 'func main() {\n    msg := "hi"\n}',
        options: ["Yes", "No — msg is declared but not used"],
        answer: 1,
        explanation: "Go rejects unused local variables.",
      },
      {
        id: "q5",
        type: "multiple-choice",
        prompt: "Where can you use `:=`?",
        options: [
          "Anywhere, including package level",
          "Only inside functions",
          "Only at package level",
          "Only inside loops",
        ],
        answer: 1,
        explanation:
          "Short declarations are only valid inside function bodies.",
      },
    ],
    challenge: {
      id: "ch-variables",
      title: "Swap Two Values",
      difficulty: "beginner",
      description:
        "Declare a=1 and b=2, then swap them so a becomes 2 and b becomes 1. Print them on one line separated by a space.",
      exampleInput: "(no input)",
      exampleOutput: "2 1",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    a := 1\n    b := 2\n    // swap a and b\n    fmt.Println(a, b)\n}',
      hints: [
        "Go supports multiple assignment: x, y = y, x.",
        "No temporary variable is needed.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    a := 1\n    b := 2\n    a, b = b, a\n    fmt.Println(a, b)\n}',
      solutionExplanation:
        "Go evaluates the right-hand side first, then assigns, so a, b = b, a swaps the values without a temp variable.",
      xp: 70,
    },
  },
  {
    id: "var-constants",
    slug: "constants",
    moduleId: "basics",
    title: "Constants",
    summary: "Immutable values, typed vs untyped constants, and iota.",
    difficulty: "beginner",
    estimatedMinutes: 9,
    xp: 60,
    theory: [
      {
        kind: "paragraph",
        text: "Constants are values fixed at compile time. They are declared with `const` and cannot be changed at runtime.",
      },
      {
        kind: "code",
        code: 'const Pi = 3.14159\nconst Greeting = "Hello"\n\nconst (\n    StatusOK   = 200\n    StatusNotFound = 404\n)',
      },
      {
        kind: "heading",
        text: "iota: the constant generator",
      },
      {
        kind: "paragraph",
        text: "`iota` is a special counter that starts at 0 in each const block and increments by one per line. It's perfect for enumerations.",
      },
      {
        kind: "code",
        code: "const (\n    Sunday = iota // 0\n    Monday        // 1\n    Tuesday       // 2\n    Wednesday     // 3\n)",
      },
      {
        kind: "callout",
        tone: "info",
        text: "Constants can be untyped, giving them flexible precision until used. `const x = 1 << 40` is fine even though it overflows int32, because the constant is untyped until assigned.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What keyword declares a constant?",
        options: ["let", "const", "final", "static"],
        answer: 1,
        explanation: "`const` declares compile-time constants.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What is the value of Tuesday?",
        code: "const (\n    Sunday = iota\n    Monday\n    Tuesday\n)",
        options: ["0", "1", "2", "3"],
        answer: 2,
        explanation: "iota starts at 0, so Tuesday (third line) is 2.",
      },
      {
        id: "q3",
        type: "code-prediction",
        prompt: "Does this compile?",
        code: "const max = 10\nfunc main() {\n    max = 20\n}",
        options: ["Yes", "No — constants are immutable"],
        answer: 1,
        explanation: "You cannot assign to a constant; it is read-only.",
      },
      {
        id: "q4",
        type: "fill-blank",
        prompt:
          "The special identifier that auto-increments inside a const block is ______.",
        answer: "iota",
        explanation: "iota generates successive constant values.",
      },
    ],
  },
  {
    id: "var-datatypes",
    slug: "data-types",
    moduleId: "basics",
    title: "Data Types",
    summary: "Numbers, booleans, strings, and type conversion.",
    difficulty: "beginner",
    estimatedMinutes: 11,
    xp: 70,
    theory: [
      {
        kind: "paragraph",
        text: "Go is statically typed. Every value has a type known at compile time. The basic built-in types fall into a few families.",
      },
      {
        kind: "diagram",
        title: "Basic Types",
        rows: [
          "Integers   → int, int8, int16, int32, int64, uint, uintptr",
          "Floats     → float32, float64",
          "Complex    → complex64, complex128",
          "Boolean    → bool (true / false)",
          "Text       → string, byte (alias uint8), rune (alias int32)",
        ],
      },
      {
        kind: "heading",
        text: "Type conversions are explicit",
      },
      {
        kind: "paragraph",
        text: "Go never converts between numeric types automatically. You must convert explicitly with T(value). This prevents subtle bugs.",
      },
      {
        kind: "code",
        code: "var i int = 42\nvar f float64 = float64(i)\nvar u uint = uint(f)\n\n// var x float64 = i  // compile error: mismatched types",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Use `int` for general integers and `float64` for general floating-point math unless you have a specific reason to choose a sized type.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Which type is the default for floating-point math?",
        options: ["float16", "float32", "float64", "double"],
        answer: 2,
        explanation: "float64 is the idiomatic default float type.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "Does this compile?",
        code: "var i int = 10\nvar f float64 = i",
        options: ["Yes", "No — needs explicit conversion"],
        answer: 1,
        explanation:
          "Go requires float64(i); it never converts numeric types implicitly.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt: "`byte` is an alias for the type ______.",
        answer: "uint8",
        explanation: "byte == uint8, and rune == int32.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "What is `rune` an alias for?",
        options: ["int8", "int32", "uint16", "string"],
        answer: 1,
        explanation: "rune is an alias for int32 and represents a Unicode code point.",
      },
      {
        id: "q5",
        type: "code-prediction",
        prompt: "What does this print?",
        code: 'fmt.Println(7 / 2)',
        options: ["3.5", "3", "4", "error"],
        answer: 1,
        explanation:
          "Integer division truncates toward zero, so 7 / 2 is 3.",
      },
    ],
  },
  {
    id: "var-io",
    slug: "input-output",
    moduleId: "basics",
    title: "Input & Output",
    summary: "Print formatted output and read user input with fmt.",
    difficulty: "beginner",
    estimatedMinutes: 9,
    xp: 60,
    theory: [
      {
        kind: "paragraph",
        text: "The fmt package is your toolbox for input and output. The main printing functions are Print, Println, and Printf.",
      },
      {
        kind: "code",
        code: 'fmt.Print("no newline")\nfmt.Println("adds a newline")\nfmt.Printf("%s is %d\\n", "Ada", 36)',
      },
      {
        kind: "heading",
        text: "Format verbs",
      },
      {
        kind: "diagram",
        title: "Common Printf verbs",
        rows: [
          "%v  → default format for any value",
          "%+v → struct with field names",
          "%T  → the value's type",
          "%d  → integer (base 10)",
          "%s  → string",
          "%f  → floating-point   (%.2f for 2 decimals)",
          "%t  → boolean",
          "%q  → quoted string",
        ],
      },
      {
        kind: "heading",
        text: "Reading input",
      },
      {
        kind: "code",
        code: 'var name string\nfmt.Print("Enter name: ")\nfmt.Scanln(&name)\nfmt.Printf("Hello, %s!\\n", name)',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Use fmt.Sprintf to build a formatted string without printing it — great for composing messages.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "code-prediction",
        prompt: "What does this print?",
        code: 'fmt.Printf("%d-%s", 7, "up")',
        options: ["7-up", "%d-%s", "7 up", "error"],
        answer: 0,
        explanation: "%d formats the int and %s the string: 7-up.",
      },
      {
        id: "q2",
        type: "fill-blank",
        prompt: "The verb that prints a value's type is %____ (one character).",
        answer: "T",
        explanation: "%T prints the dynamic type of the value.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Which builds a formatted string without printing it?",
        options: ["fmt.Printf", "fmt.Sprintf", "fmt.Println", "fmt.Fprintf"],
        answer: 1,
        explanation: "Sprintf returns the formatted string.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "What does %.2f do with 3.14159?",
        code: 'fmt.Printf("%.2f", 3.14159)',
        options: ["3", "3.14", "3.142", "3.14159"],
        answer: 1,
        explanation: "%.2f rounds to two decimal places: 3.14.",
      },
    ],
    challenge: {
      id: "ch-io",
      title: "Format a Receipt Line",
      difficulty: "beginner",
      description:
        "Given item := \"Coffee\" and price := 3.5, print exactly: Coffee: $3.50",
      exampleInput: 'item="Coffee", price=3.5',
      exampleOutput: "Coffee: $3.50",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    item := "Coffee"\n    price := 3.5\n    // print the receipt line\n}',
      hints: [
        "Use Printf with %s and %.2f.",
        "Remember the literal $ and colon.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    item := "Coffee"\n    price := 3.5\n    fmt.Printf("%s: $%.2f\\n", item, price)\n}',
      solutionExplanation:
        "%s inserts the item name and %.2f formats the price with two decimals, producing 'Coffee: $3.50'.",
      xp: 70,
    },
  },
  {
    id: "var-operators",
    slug: "operators",
    moduleId: "basics",
    title: "Operators",
    summary: "Arithmetic, comparison, logical, and bitwise operators.",
    difficulty: "beginner",
    estimatedMinutes: 9,
    xp: 60,
    theory: [
      {
        kind: "diagram",
        title: "Operator categories",
        rows: [
          "Arithmetic → +  -  *  /  %",
          "Comparison → ==  !=  <  <=  >  >=",
          "Logical    → &&  ||  !",
          "Bitwise    → &  |  ^  <<  >>  &^",
          "Assignment → =  +=  -=  *=  /=  %=",
        ],
      },
      {
        kind: "heading",
        text: "Increment & decrement are statements",
      },
      {
        kind: "paragraph",
        text: "In Go, ++ and -- are statements, not expressions. You write x++ on its own line — you cannot do y := x++.",
      },
      {
        kind: "code",
        code: "x := 5\nx++        // x is now 6\nx -= 2     // x is now 4\nfmt.Println(x % 3) // remainder: 1",
      },
      {
        kind: "callout",
        tone: "warning",
        text: "The logical operators && and || short-circuit: the right side is only evaluated if needed.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "code-prediction",
        prompt: "What is the result?",
        code: "fmt.Println(17 % 5)",
        options: ["2", "3", "3.4", "0"],
        answer: 0,
        explanation: "17 modulo 5 is 2 (the remainder).",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "In Go, x++ is…",
        options: [
          "an expression returning x",
          "a statement, not an expression",
          "the same as x = x + x",
          "invalid syntax",
        ],
        answer: 1,
        explanation: "++ and -- are statements and cannot be used in expressions.",
      },
      {
        id: "q3",
        type: "code-prediction",
        prompt: "What does this print?",
        code: "fmt.Println(true && false || true)",
        options: ["true", "false", "error", "nil"],
        answer: 0,
        explanation: "(true && false) is false; false || true is true.",
      },
      {
        id: "q4",
        type: "fill-blank",
        prompt: "The operator that gives the remainder of a division is ______ (one character).",
        answer: "%",
        explanation: "The modulo operator % yields the remainder.",
      },
    ],
  },
];
