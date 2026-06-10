import type { Lesson } from "@/types";

export const interfacesLessons: Lesson[] = [
  {
    id: "if-interfaces",
    slug: "interfaces",
    moduleId: "interfaces",
    title: "Interfaces",
    summary: "Define behavior; satisfy it implicitly.",
    difficulty: "intermediate",
    estimatedMinutes: 12,
    xp: 100,
    theory: [
      {
        kind: "paragraph",
        text: "An interface defines a set of method signatures. Any type that has those methods satisfies the interface — automatically and implicitly. There is no 'implements' keyword.",
      },
      {
        kind: "code",
        code: 'type Shape interface {\n    Area() float64\n}\n\ntype Circle struct{ R float64 }\nfunc (c Circle) Area() float64 { return 3.14159 * c.R * c.R }\n\nvar s Shape = Circle{R: 2}\nfmt.Println(s.Area())',
      },
      {
        kind: "heading",
        text: "The empty interface",
      },
      {
        kind: "paragraph",
        text: "interface{} (or the alias any since Go 1.18) has no methods, so every type satisfies it. It's how you hold values of unknown type.",
      },
      {
        kind: "code",
        code: 'func describe(v any) {\n    fmt.Printf("%v is %T\\n", v, v)\n}\ndescribe(42)      // 42 is int\ndescribe("hi")    // hi is string',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Keep interfaces small. The most powerful Go interfaces have one method, like io.Reader and io.Writer. Accept interfaces, return structs.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "How does a type satisfy an interface in Go?",
        options: [
          "With an `implements` keyword",
          "By having the required methods (implicitly)",
          "By inheriting from it",
          "By registering it",
        ],
        answer: 1,
        explanation: "Interface satisfaction is structural and implicit.",
      },
      {
        id: "q2",
        type: "fill-blank",
        prompt:
          "Since Go 1.18, the alias for interface{} is ______. (one word)",
        answer: "any",
        explanation: "any is a built-in alias for the empty interface.",
      },
      {
        id: "q3",
        type: "code-prediction",
        prompt: "Does Circle satisfy Shape here?",
        code: "type Shape interface { Area() float64 }\ntype Circle struct{ R float64 }\nfunc (c Circle) Area() float64 { return 3.14 * c.R * c.R }",
        options: ["Yes", "No — needs implements Shape"],
        answer: 0,
        explanation: "Circle has Area() float64, so it satisfies Shape automatically.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Idiomatic Go interfaces tend to be…",
        options: ["large with many methods", "small, often one method", "abstract classes", "global"],
        answer: 1,
        explanation: "Small, focused interfaces are idiomatic (io.Reader, io.Writer).",
      },
    ],
    challenge: {
      id: "ch-interfaces",
      title: "Total Area",
      difficulty: "intermediate",
      description:
        "Define a Shape interface with Area() float64. Implement Square{Side float64}. Write totalArea(shapes []Shape) float64 and print the total of a Square{2} and Square{3}.",
      exampleInput: "[Square{2}, Square{3}]",
      exampleOutput: "13",
      starterCode:
        'package main\n\nimport "fmt"\n\ntype Shape interface {\n    Area() float64\n}\n\n// implement Square and totalArea\n\nfunc main() {\n    shapes := []Shape{Square{2}, Square{3}}\n    fmt.Println(totalArea(shapes))\n}',
      hints: [
        "Square's Area is Side*Side.",
        "Range over shapes and sum s.Area().",
      ],
      solution:
        'package main\n\nimport "fmt"\n\ntype Shape interface {\n    Area() float64\n}\n\ntype Square struct{ Side float64 }\n\nfunc (s Square) Area() float64 { return s.Side * s.Side }\n\nfunc totalArea(shapes []Shape) float64 {\n    total := 0.0\n    for _, s := range shapes {\n        total += s.Area()\n    }\n    return total\n}\n\nfunc main() {\n    shapes := []Shape{Square{2}, Square{3}}\n    fmt.Println(totalArea(shapes))\n}',
      solutionExplanation:
        "Square satisfies Shape via Area(). totalArea sums each shape's area polymorphically: 4 + 9 = 13.",
      xp: 120,
    },
  },
  {
    id: "if-assertions",
    slug: "type-assertions",
    moduleId: "interfaces",
    title: "Type Assertions",
    summary: "Recover the concrete type stored in an interface value.",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    xp: 90,
    theory: [
      {
        kind: "paragraph",
        text: "A type assertion extracts the concrete value from an interface. The comma-ok form lets you check safely without panicking.",
      },
      {
        kind: "code",
        code: 'var i any = "hello"\n\ns := i.(string)      // "hello" (panics if wrong type)\n\ns, ok := i.(string)  // safe: ok is true\nn, ok := i.(int)     // ok is false, n is 0',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "A single-value assertion to the wrong type panics. Always use the comma-ok form unless you are certain of the type.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What does i.(string) do?",
        options: [
          "Converts i to a string by formatting",
          "Asserts i holds a string and extracts it",
          "Casts numerically",
          "Creates a new string",
        ],
        answer: 1,
        explanation: "It asserts the dynamic type of the interface value.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What is ok?",
        code: 'var i any = "hi"\nn, ok := i.(int)\nfmt.Println(n, ok)',
        options: ["0 true", "0 false", "hi true", "panic"],
        answer: 1,
        explanation: "i is a string, so the int assertion fails: 0 false.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "A failed single-value assertion (no ok) causes a…",
        options: ["compile error", "panic", "nil", "zero value"],
        answer: 1,
        explanation: "Without the ok form, a wrong assertion panics at runtime.",
      },
      {
        id: "q4",
        type: "fill-blank",
        prompt:
          "The safe form of a type assertion returns a value and an ______. (one word)",
        answer: "ok",
        explanation: "v, ok := i.(T) is the comma-ok idiom.",
      },
    ],
  },
  {
    id: "if-switches",
    slug: "type-switches",
    moduleId: "interfaces",
    title: "Type Switches",
    summary: "Branch on the dynamic type of an interface value.",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    xp: 90,
    theory: [
      {
        kind: "paragraph",
        text: "A type switch handles several possible concrete types of an interface value in one clean construct.",
      },
      {
        kind: "code",
        code: 'func describe(v any) string {\n    switch x := v.(type) {\n    case int:\n        return fmt.Sprintf("int: %d", x)\n    case string:\n        return fmt.Sprintf("string: %q", x)\n    case bool:\n        return fmt.Sprintf("bool: %t", x)\n    default:\n        return "unknown"\n    }\n}',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Inside each case, the variable x has the specific type of that case, so you can use its methods and fields directly.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "fill-blank",
        prompt:
          "A type switch uses the special form v.(______) in its switch header. (one word)",
        answer: "type",
        explanation: "switch x := v.(type) { ... } is a type switch.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "Which case matches when v = 7?",
        code: 'switch x := v.(type) {\ncase int: fmt.Println("int")\ncase string: fmt.Println("string")\n}',
        options: ["int", "string", "neither", "both"],
        answer: 0,
        explanation: "7 is an int, so the int case runs.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Inside a type-switch case, the bound variable has…",
        options: [
          "the interface type",
          "the specific type of that case",
          "no type",
          "type any",
        ],
        answer: 1,
        explanation: "In each case, x takes that case's concrete type.",
      },
    ],
    challenge: {
      id: "ch-typeswitch",
      title: "Stringify Anything",
      difficulty: "intermediate",
      description:
        'Write stringify(v any) string that returns "num" for int, "text" for string, and "other" for anything else. Print stringify(3.14).',
      exampleInput: "stringify(3.14)",
      exampleOutput: "other",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc stringify(v any) string {\n    // use a type switch\n}\n\nfunc main() {\n    fmt.Println(stringify(3.14))\n}',
      hints: [
        "Match case int and case string.",
        "3.14 is a float64, so it hits default.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc stringify(v any) string {\n    switch v.(type) {\n    case int:\n        return "num"\n    case string:\n        return "text"\n    default:\n        return "other"\n    }\n}\n\nfunc main() {\n    fmt.Println(stringify(3.14))\n}',
      solutionExplanation:
        "A type switch routes by dynamic type. 3.14 is a float64, matching neither int nor string, so it returns 'other'.",
      xp: 110,
    },
  },
];
