import type { Lesson } from "@/types";

export const errorsLessons: Lesson[] = [
  {
    id: "err-errors",
    slug: "errors",
    moduleId: "errors",
    title: "Errors",
    summary: "Handle failure as ordinary values, the Go way.",
    difficulty: "intermediate",
    estimatedMinutes: 10,
    xp: 90,
    theory: [
      {
        kind: "paragraph",
        text: "Go has no exceptions for ordinary errors. Functions that can fail return an error value as their last result. You check it explicitly.",
      },
      {
        kind: "code",
        code: 'f, err := os.Open("data.txt")\nif err != nil {\n    log.Fatal(err)\n}\ndefer f.Close()',
      },
      {
        kind: "heading",
        text: "error is an interface",
      },
      {
        kind: "paragraph",
        text: "error is a built-in interface with a single method: Error() string. Create simple errors with errors.New or fmt.Errorf.",
      },
      {
        kind: "code",
        code: 'err1 := errors.New("not found")\nerr2 := fmt.Errorf("user %d: %w", id, err1) // %w wraps err1',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Wrap errors with %w to add context while preserving the original, then use errors.Is and errors.As to inspect the chain.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "How does Go report ordinary errors?",
        options: [
          "Throwing exceptions",
          "Returning an error value",
          "Global error flag",
          "Logging only",
        ],
        answer: 1,
        explanation: "Errors are values returned from functions.",
      },
      {
        id: "q2",
        type: "fill-blank",
        prompt:
          "The error interface has one method named ______ that returns a string.",
        answer: "Error",
        explanation: "type error interface { Error() string }.",
      },
      {
        id: "q3",
        type: "code-prediction",
        prompt: "What does a successful operation typically return for its error?",
        code: "result, err := doThing()\n// success",
        options: ["nil", "0", '""', "false"],
        answer: 0,
        explanation: "A nil error means no failure occurred.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Which verb wraps an error inside fmt.Errorf?",
        options: ["%v", "%s", "%w", "%e"],
        answer: 2,
        explanation: "%w wraps the error so it can be unwrapped later.",
      },
    ],
    challenge: {
      id: "ch-errors",
      title: "Validate Age",
      difficulty: "intermediate",
      description:
        'Write checkAge(age int) error that returns an error "age must be positive" when age <= 0, otherwise nil. In main, call checkAge(-3) and print the error.',
      exampleInput: "checkAge(-3)",
      exampleOutput: "age must be positive",
      starterCode:
        'package main\n\nimport (\n    "errors"\n    "fmt"\n)\n\nfunc checkAge(age int) error {\n    // implement\n}\n\nfunc main() {\n    if err := checkAge(-3); err != nil {\n        fmt.Println(err)\n    }\n}',
      hints: ["Return errors.New(...) on bad input.", "Return nil when valid."],
      solution:
        'package main\n\nimport (\n    "errors"\n    "fmt"\n)\n\nfunc checkAge(age int) error {\n    if age <= 0 {\n        return errors.New("age must be positive")\n    }\n    return nil\n}\n\nfunc main() {\n    if err := checkAge(-3); err != nil {\n        fmt.Println(err)\n    }\n}',
      solutionExplanation:
        "The function returns a descriptive error for invalid input and nil otherwise; the caller checks err before proceeding.",
      xp: 100,
    },
  },
  {
    id: "err-custom",
    slug: "custom-errors",
    moduleId: "errors",
    title: "Custom Errors",
    summary: "Define your own error types that carry structured data.",
    difficulty: "intermediate",
    estimatedMinutes: 10,
    xp: 100,
    theory: [
      {
        kind: "paragraph",
        text: "Because error is an interface, any type with an Error() string method is an error. Custom error types can carry extra fields like codes or context.",
      },
      {
        kind: "code",
        code: 'type ValidationError struct {\n    Field string\n    Msg   string\n}\n\nfunc (e *ValidationError) Error() string {\n    return fmt.Sprintf("%s: %s", e.Field, e.Msg)\n}\n\nfunc validate() error {\n    return &ValidationError{Field: "email", Msg: "required"}\n}',
      },
      {
        kind: "heading",
        text: "Inspecting with errors.As",
      },
      {
        kind: "code",
        code: 'var ve *ValidationError\nif errors.As(err, &ve) {\n    fmt.Println("bad field:", ve.Field)\n}',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Use errors.Is to compare against sentinel errors, and errors.As to extract a specific error type from a wrapped chain.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What makes a custom type an error?",
        options: [
          "Embedding error",
          "An Error() string method",
          "A special tag",
          "Naming it FooError",
        ],
        answer: 1,
        explanation: "Implementing Error() string satisfies the error interface.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Which extracts a specific error type from a chain?",
        options: ["errors.Is", "errors.As", "errors.New", "errors.Unwrap"],
        answer: 1,
        explanation: "errors.As finds and assigns a matching error type.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "errors.______ compares an error against a sentinel value. (one word)",
        answer: "Is",
        explanation: "errors.Is checks for a target sentinel in the chain.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "Does this satisfy error?",
        code: "type MyErr struct{}\nfunc (e MyErr) Error() string { return \"boom\" }",
        options: ["Yes", "No"],
        answer: 0,
        explanation: "It has Error() string, so MyErr is an error.",
      },
    ],
  },
  {
    id: "err-panic",
    slug: "panic",
    moduleId: "errors",
    title: "Panic",
    summary: "Stop normal flow for truly exceptional, unrecoverable situations.",
    difficulty: "intermediate",
    estimatedMinutes: 8,
    xp: 80,
    theory: [
      {
        kind: "paragraph",
        text: "panic stops the normal flow of a goroutine. Deferred functions still run, then the program crashes with a stack trace (unless recovered). Use it for programmer errors and truly unrecoverable states — not ordinary failures.",
      },
      {
        kind: "code",
        code: 'func mustPositive(n int) {\n    if n < 0 {\n        panic("n must be positive")\n    }\n}',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Don't use panic for expected errors like a missing file or bad user input. Return an error instead. Panics are for bugs and impossible states.",
      },
      {
        kind: "paragraph",
        text: "Common runtime panics include index out of range, nil pointer dereference, and dividing an integer by zero.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "When should you use panic?",
        options: [
          "For all errors",
          "For truly exceptional / unrecoverable situations",
          "For user input validation",
          "Never",
        ],
        answer: 1,
        explanation: "Reserve panic for bugs and unrecoverable states.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "When a panic unwinds, deferred functions…",
        options: ["are skipped", "still run", "run twice", "cause errors"],
        answer: 1,
        explanation: "Deferred calls execute as the stack unwinds during a panic.",
      },
      {
        id: "q3",
        type: "code-prediction",
        prompt: "What happens at runtime?",
        code: "s := []int{1, 2}\nfmt.Println(s[5])",
        options: ["prints 0", "compile error", "panic: index out of range", "prints nil"],
        answer: 2,
        explanation: "Indexing out of range panics at runtime.",
      },
      {
        id: "q4",
        type: "fill-blank",
        prompt: "Dividing an integer by ______ causes a runtime panic.",
        answer: "zero",
        explanation: "Integer division by zero panics.",
      },
    ],
  },
  {
    id: "err-recover",
    slug: "recover",
    moduleId: "errors",
    title: "Recover",
    summary: "Regain control from a panic inside a deferred function.",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    xp: 90,
    theory: [
      {
        kind: "paragraph",
        text: "recover stops a panic from crashing the program. It only works inside a deferred function. If a panic is in progress, recover returns the panic value and normal execution resumes from the deferred function.",
      },
      {
        kind: "code",
        code: 'func safeDivide(a, b int) (result int, err error) {\n    defer func() {\n        if r := recover(); r != nil {\n            err = fmt.Errorf("recovered: %v", r)\n        }\n    }()\n    result = a / b // panics if b == 0\n    return\n}',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "recover only does something when called directly inside a deferred function during an active panic. Elsewhere it returns nil and does nothing.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Where must recover be called to work?",
        options: [
          "Anywhere",
          "Inside a deferred function",
          "In main only",
          "Inside a goroutine only",
        ],
        answer: 1,
        explanation: "recover only functions within a deferred call.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What does recover return when there's no panic?",
        code: "r := recover()\nfmt.Println(r)",
        options: ["nil", "0", "panic", "an error"],
        answer: 0,
        explanation: "With no active panic, recover returns nil.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "recover is typically paired with a ______ statement. (one word)",
        answer: "defer",
        explanation: "recover must be inside a deferred function.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "After a successful recover, the program…",
        options: [
          "crashes anyway",
          "resumes normally from the deferred function",
          "restarts",
          "loops forever",
        ],
        answer: 1,
        explanation: "Recovery stops the panic and resumes normal flow.",
      },
    ],
    challenge: {
      id: "ch-recover",
      title: "Crash-Proof Divide",
      difficulty: "advanced",
      description:
        "Write safeDivide(a, b int) (int, error). Use defer + recover so that dividing by zero returns an error instead of crashing. Call safeDivide(10, 0) and print the error.",
      exampleInput: "safeDivide(10, 0)",
      exampleOutput: "recovered from panic",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc safeDivide(a, b int) (result int, err error) {\n    // use defer + recover\n    result = a / b\n    return\n}\n\nfunc main() {\n    _, err := safeDivide(10, 0)\n    if err != nil {\n        fmt.Println(err)\n    }\n}',
      hints: [
        "Defer a closure that calls recover().",
        "Assign to the named return err inside the deferred func.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc safeDivide(a, b int) (result int, err error) {\n    defer func() {\n        if r := recover(); r != nil {\n            err = fmt.Errorf("recovered from panic")\n        }\n    }()\n    result = a / b\n    return\n}\n\nfunc main() {\n    _, err := safeDivide(10, 0)\n    if err != nil {\n        fmt.Println(err)\n    }\n}',
      solutionExplanation:
        "Dividing by zero panics, but the deferred closure recovers and assigns to the named return err, turning the crash into a normal error.",
      xp: 130,
    },
  },
];
