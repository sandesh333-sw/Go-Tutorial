import type { Lesson } from "@/types";

export const functionsLessons: Lesson[] = [
  {
    id: "fn-functions",
    slug: "functions",
    moduleId: "functions",
    title: "Functions",
    summary: "Declare and call functions, Go's basic unit of work.",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    xp: 70,
    theory: [
      {
        kind: "paragraph",
        text: "Functions group reusable logic. They are declared with the func keyword, a name, a parameter list, and an optional return type.",
      },
      {
        kind: "code",
        code: "func greet(name string) string {\n    return \"Hello, \" + name\n}\n\nfunc main() {\n    fmt.Println(greet(\"Ada\"))\n}",
      },
      {
        kind: "heading",
        text: "Functions are first-class values",
      },
      {
        kind: "paragraph",
        text: "In Go, functions are values: you can assign them to variables, pass them as arguments, and return them from other functions.",
      },
      {
        kind: "code",
        code: "apply := func(x int, f func(int) int) int {\n    return f(x)\n}\ndouble := func(n int) int { return n * 2 }\nfmt.Println(apply(5, double)) // 10",
      },
      {
        kind: "callout",
        tone: "info",
        text: "An exported (public) function starts with an uppercase letter. Lowercase names are package-private.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Which keyword declares a function?",
        options: ["function", "fn", "func", "def"],
        answer: 2,
        explanation: "Go uses func.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "How do you make a function exported (public)?",
        options: [
          "Add the `public` keyword",
          "Start its name with an uppercase letter",
          "Put it in a special file",
          "Use export func",
        ],
        answer: 1,
        explanation: "Capitalized identifiers are exported in Go.",
      },
      {
        id: "q3",
        type: "code-prediction",
        prompt: "What does this print?",
        code: 'func add(a, b int) int { return a + b }\nfmt.Println(add(2, 3))',
        options: ["5", "23", "6", "error"],
        answer: 0,
        explanation: "add(2,3) returns 5.",
      },
      {
        id: "q4",
        type: "fill-blank",
        prompt:
          "Functions in Go are ______-class values, meaning they can be passed around. (one word)",
        answer: "first",
        explanation: "Functions are first-class values in Go.",
      },
    ],
  },
  {
    id: "fn-parameters",
    slug: "parameters",
    moduleId: "functions",
    title: "Parameters",
    summary: "Pass values, share grouped types, and understand pass-by-value.",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    xp: 70,
    theory: [
      {
        kind: "paragraph",
        text: "Parameters are the inputs a function declares. When consecutive parameters share a type, you can write the type once.",
      },
      {
        kind: "code",
        code: "func area(width, height float64) float64 {\n    return width * height\n}",
      },
      {
        kind: "heading",
        text: "Go passes by value",
      },
      {
        kind: "paragraph",
        text: "Arguments are copied into the function. Modifying a parameter inside the function does not affect the caller's variable — unless you pass a pointer.",
      },
      {
        kind: "code",
        code: "func inc(n int)     { n++ }       // no effect on caller\nfunc incp(n *int)   { *n++ }      // modifies caller's value\n\nx := 5\ninc(x);  fmt.Println(x)  // 5\nincp(&x); fmt.Println(x)  // 6",
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Slices, maps, and channels are reference-like: copies share the same underlying data, so changes to elements are visible to the caller.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Go passes arguments…",
        options: ["by reference", "by value (copies)", "by name", "lazily"],
        answer: 1,
        explanation: "Go copies arguments; use pointers to mutate the original.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What does this print?",
        code: "func inc(n int) { n++ }\nx := 5\ninc(x)\nfmt.Println(x)",
        options: ["5", "6", "error", "0"],
        answer: 0,
        explanation: "inc receives a copy; x is unchanged at 5.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "To let a function modify the caller's int, pass a ______ to it. (one word)",
        answer: "pointer",
        explanation: "Passing *int (a pointer) allows mutation.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "Does func area(w, h float64) compile?",
        code: "func area(w, h float64) float64 { return w * h }",
        options: ["Yes", "No — each param needs its own type"],
        answer: 0,
        explanation:
          "Consecutive params of the same type can share one type annotation.",
      },
    ],
  },
  {
    id: "fn-returns",
    slug: "return-values",
    moduleId: "functions",
    title: "Return Values",
    summary: "Multiple returns, named returns, and the comma-ok idiom.",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    xp: 70,
    theory: [
      {
        kind: "paragraph",
        text: "Go functions can return multiple values — used everywhere for returning a result alongside an error.",
      },
      {
        kind: "code",
        code: 'func divide(a, b float64) (float64, error) {\n    if b == 0 {\n        return 0, errors.New("divide by zero")\n    }\n    return a / b, nil\n}\n\nresult, err := divide(10, 2)',
      },
      {
        kind: "heading",
        text: "Named return values",
      },
      {
        kind: "paragraph",
        text: "You can name the return values. They act as variables initialized to their zero value, and a bare return returns their current values.",
      },
      {
        kind: "code",
        code: "func split(sum int) (x, y int) {\n    x = sum * 4 / 9\n    y = sum - x\n    return // returns x and y\n}",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Keep named returns for short functions. In long functions they can hurt readability.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Can a Go function return multiple values?",
        options: ["No", "Yes", "Only two", "Only with a struct"],
        answer: 1,
        explanation: "Go supports multiple return values natively.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What does a bare `return` do in a function with named returns?",
        code: "func f() (a, b int) {\n    a, b = 1, 2\n    return\n}",
        options: [
          "Returns 0, 0",
          "Returns the current a and b (1, 2)",
          "Compile error",
          "Returns nil",
        ],
        answer: 1,
        explanation: "A bare return returns the named results' current values.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "The idiomatic second return value for failable operations is of type ______. (one word)",
        answer: "error",
        explanation: "Returning (result, error) is the Go convention.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "What does this print?",
        code: 'func minmax(a, b int) (int, int) {\n    if a < b { return a, b }\n    return b, a\n}\nlo, hi := minmax(8, 3)\nfmt.Println(lo, hi)',
        options: ["8 3", "3 8", "3 3", "8 8"],
        answer: 1,
        explanation: "Since 8 < 3 is false, it returns b, a → 3 8.",
      },
    ],
    challenge: {
      id: "ch-returns",
      title: "Safe Divide",
      difficulty: "intermediate",
      description:
        "Write a function divide(a, b int) (int, error) that returns a/b, or an error when b is 0. In main, call divide(9, 0) and print the error message if there is one, otherwise the result.",
      exampleInput: "divide(9, 0)",
      exampleOutput: "cannot divide by zero",
      starterCode:
        'package main\n\nimport (\n    "errors"\n    "fmt"\n)\n\nfunc divide(a, b int) (int, error) {\n    // implement\n}\n\nfunc main() {\n    res, err := divide(9, 0)\n    if err != nil {\n        fmt.Println(err)\n        return\n    }\n    fmt.Println(res)\n}',
      hints: [
        "Use errors.New to build the error.",
        "Return 0 and the error when b == 0.",
      ],
      solution:
        'package main\n\nimport (\n    "errors"\n    "fmt"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New("cannot divide by zero")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    res, err := divide(9, 0)\n    if err != nil {\n        fmt.Println(err)\n        return\n    }\n    fmt.Println(res)\n}',
      solutionExplanation:
        "Guarding against b == 0 lets us return a descriptive error; the caller checks err before using the result.",
      xp: 90,
    },
  },
  {
    id: "fn-variadic",
    slug: "variadic-functions",
    moduleId: "functions",
    title: "Variadic Functions",
    summary: "Accept any number of arguments with the ... syntax.",
    difficulty: "intermediate",
    estimatedMinutes: 8,
    xp: 70,
    theory: [
      {
        kind: "paragraph",
        text: "A variadic function accepts a variable number of arguments of a given type. Inside the function the parameter is a slice.",
      },
      {
        kind: "code",
        code: "func sum(nums ...int) int {\n    total := 0\n    for _, n := range nums {\n        total += n\n    }\n    return total\n}\n\nfmt.Println(sum(1, 2, 3))    // 6\nfmt.Println(sum())          // 0",
      },
      {
        kind: "heading",
        text: "Spreading a slice",
      },
      {
        kind: "paragraph",
        text: "To pass an existing slice to a variadic function, spread it with ... after the slice.",
      },
      {
        kind: "code",
        code: "values := []int{4, 5, 6}\nfmt.Println(sum(values...)) // 15",
      },
      {
        kind: "callout",
        tone: "info",
        text: "fmt.Println is itself variadic: func Println(a ...any). That's why it accepts any number of arguments.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "fill-blank",
        prompt: "The syntax that makes a parameter variadic is ______ before the type.",
        answer: "...",
        explanation: "e.g. nums ...int makes nums variadic.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Inside a variadic function, the parameter is a…",
        options: ["array", "map", "slice", "channel"],
        answer: 2,
        explanation: "Variadic params are received as a slice.",
      },
      {
        id: "q3",
        type: "code-prediction",
        prompt: "What does sum() return?",
        code: "func sum(nums ...int) int {\n    t := 0\n    for _, n := range nums { t += n }\n    return t\n}\nfmt.Println(sum())",
        options: ["0", "nil", "error", "panic"],
        answer: 0,
        explanation: "With no args, nums is an empty slice and the sum is 0.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "How do you pass a slice s to sum?",
        code: "s := []int{1,2,3}\n// call sum with s",
        options: ["sum(s)", "sum(s...)", "sum(...s)", "sum(&s)"],
        answer: 1,
        explanation: "Spread the slice with s... at the call site.",
      },
    ],
  },
  {
    id: "fn-closures",
    slug: "closures",
    moduleId: "functions",
    title: "Closures",
    summary: "Functions that capture and remember their surrounding state.",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    xp: 80,
    theory: [
      {
        kind: "paragraph",
        text: "A closure is a function value that references variables from outside its body. The closure 'closes over' those variables, keeping them alive and shared between calls.",
      },
      {
        kind: "code",
        code: "func counter() func() int {\n    count := 0\n    return func() int {\n        count++\n        return count\n    }\n}\n\nnext := counter()\nfmt.Println(next()) // 1\nfmt.Println(next()) // 2\nfmt.Println(next()) // 3",
      },
      {
        kind: "paragraph",
        text: "Each call to counter() creates a fresh count variable, so independent counters don't interfere.",
      },
      {
        kind: "callout",
        tone: "warning",
        text: "A classic gotcha: capturing a loop variable. Before Go 1.22 all closures in a loop shared one variable. Since 1.22 each iteration gets its own.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "A closure captures…",
        options: [
          "only global variables",
          "variables from its surrounding scope",
          "nothing",
          "only constants",
        ],
        answer: 1,
        explanation: "Closures capture variables from the enclosing scope.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What does the third call print?",
        code: "next := counter() // returns a closure that increments count\nfmt.Println(next())\nfmt.Println(next())\nfmt.Println(next())",
        options: ["1", "2", "3", "0"],
        answer: 2,
        explanation: "The closure remembers count across calls: 1, 2, 3.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt: "A closure is said to ______ over the variables it captures. (one word)",
        answer: "close",
        explanation: "Hence the name 'closure' — it closes over its environment.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Two closures from separate counter() calls share state?",
        options: ["Yes, always", "No, each has its own captured variables"],
        answer: 1,
        explanation: "Each invocation creates a new set of captured variables.",
      },
    ],
    challenge: {
      id: "ch-closures",
      title: "Make an Adder",
      difficulty: "intermediate",
      description:
        "Write adder(start int) that returns a closure func(int) int. Each call adds its argument to a running total (initialized to start) and returns the new total. Demonstrate: a := adder(10); print a(5) then a(3).",
      exampleInput: "adder(10), then a(5), a(3)",
      exampleOutput: "15\n18",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc adder(start int) func(int) int {\n    // return a closure\n}\n\nfunc main() {\n    a := adder(10)\n    fmt.Println(a(5))\n    fmt.Println(a(3))\n}',
      hints: [
        "Declare the running total in adder and capture it.",
        "The returned function mutates and returns the total.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc adder(start int) func(int) int {\n    total := start\n    return func(n int) int {\n        total += n\n        return total\n    }\n}\n\nfunc main() {\n    a := adder(10)\n    fmt.Println(a(5))\n    fmt.Println(a(3))\n}',
      solutionExplanation:
        "total is captured by the returned closure and persists between calls, so 10+5=15 then 15+3=18.",
      xp: 100,
    },
  },
  {
    id: "fn-recursion",
    slug: "recursion",
    moduleId: "functions",
    title: "Recursion",
    summary: "Functions that call themselves to solve problems.",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    xp: 80,
    theory: [
      {
        kind: "paragraph",
        text: "A recursive function calls itself. Every recursion needs a base case that stops it, and a recursive case that moves toward the base case.",
      },
      {
        kind: "code",
        code: "func factorial(n int) int {\n    if n <= 1 {       // base case\n        return 1\n    }\n    return n * factorial(n-1) // recursive case\n}\n\nfmt.Println(factorial(5)) // 120",
      },
      {
        kind: "heading",
        text: "The Fibonacci example",
      },
      {
        kind: "code",
        code: "func fib(n int) int {\n    if n < 2 {\n        return n\n    }\n    return fib(n-1) + fib(n-2)\n}",
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Missing or unreachable base cases cause infinite recursion and a stack overflow. Always ensure progress toward the base case.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Every recursive function needs a…",
        options: ["loop", "base case", "goroutine", "pointer"],
        answer: 1,
        explanation: "A base case stops the recursion.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What is factorial(4)?",
        code: "func factorial(n int) int {\n    if n <= 1 { return 1 }\n    return n * factorial(n-1)\n}",
        options: ["12", "16", "24", "120"],
        answer: 2,
        explanation: "4*3*2*1 = 24.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "Infinite recursion without a base case causes a stack ______. (one word)",
        answer: "overflow",
        explanation: "Unbounded recursion exhausts the call stack.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "What is fib(6)?",
        code: "func fib(n int) int {\n    if n < 2 { return n }\n    return fib(n-1) + fib(n-2)\n}",
        options: ["5", "8", "13", "21"],
        answer: 1,
        explanation: "Sequence: 0,1,1,2,3,5,8 → fib(6) = 8.",
      },
    ],
    challenge: {
      id: "ch-recursion",
      title: "Recursive Power",
      difficulty: "intermediate",
      description:
        "Write power(base, exp int) int that computes base^exp using recursion (assume exp >= 0). Print power(2, 10).",
      exampleInput: "power(2, 10)",
      exampleOutput: "1024",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc power(base, exp int) int {\n    // recursive implementation\n}\n\nfunc main() {\n    fmt.Println(power(2, 10))\n}',
      hints: [
        "Base case: exp == 0 returns 1.",
        "Recursive case: base * power(base, exp-1).",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc power(base, exp int) int {\n    if exp == 0 {\n        return 1\n    }\n    return base * power(base, exp-1)\n}\n\nfunc main() {\n    fmt.Println(power(2, 10))\n}',
      solutionExplanation:
        "Anything to the power 0 is 1 (base case); otherwise multiply base by base^(exp-1). 2^10 = 1024.",
      xp: 100,
    },
  },
];
