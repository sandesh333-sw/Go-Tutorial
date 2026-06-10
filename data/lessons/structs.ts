import type { Lesson } from "@/types";

export const structsLessons: Lesson[] = [
  {
    id: "st-structs",
    slug: "structs",
    moduleId: "structs",
    title: "Structs",
    summary: "Group related fields into your own composite types.",
    difficulty: "intermediate",
    estimatedMinutes: 10,
    xp: 80,
    theory: [
      {
        kind: "paragraph",
        text: "A struct is a typed collection of named fields. Structs let you model real-world entities as custom types.",
      },
      {
        kind: "code",
        code: 'type Person struct {\n    Name string\n    Age  int\n}\n\np := Person{Name: "Ada", Age: 36}\nfmt.Println(p.Name)        // Ada\np.Age++                    // mutate a field',
      },
      {
        kind: "heading",
        text: "Pointers to structs",
      },
      {
        kind: "paragraph",
        text: "You often work with pointers to structs to avoid copying and to allow mutation. Go automatically dereferences when you access fields.",
      },
      {
        kind: "code",
        code: 'q := &Person{Name: "Alan"}\nq.Age = 41   // same as (*q).Age = 41\nfmt.Println(q.Age)',
      },
      {
        kind: "callout",
        tone: "info",
        text: "Use struct literals with field names (Person{Name: ...}) rather than positional values — it's clearer and survives field reordering.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "A struct groups together…",
        options: ["functions", "named fields", "goroutines", "packages"],
        answer: 1,
        explanation: "Structs aggregate named, typed fields.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What does this print?",
        code: 'type P struct{ X int }\np := P{X: 5}\np.X = 9\nfmt.Println(p.X)',
        options: ["5", "9", "0", "error"],
        answer: 1,
        explanation: "Fields are mutable; p.X becomes 9.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt: "You declare a new struct type with the ______ keyword.",
        answer: "type",
        explanation: "type Name struct { ... } defines a struct type.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Accessing q.Age where q is *Person…",
        options: [
          "is a compile error",
          "auto-dereferences the pointer",
          "returns the address",
          "copies the struct",
        ],
        answer: 1,
        explanation: "Go auto-dereferences struct pointers for field access.",
      },
    ],
    challenge: {
      id: "ch-structs",
      title: "Rectangle Area",
      difficulty: "intermediate",
      description:
        "Define a struct Rect with Width and Height (float64). Create one 3 x 4 and print its area.",
      exampleInput: "Rect{3, 4}",
      exampleOutput: "12",
      starterCode:
        'package main\n\nimport "fmt"\n\n// define Rect\n\nfunc main() {\n    // create a 3x4 rect and print area\n}',
      hints: ["Area is Width * Height.", "Use a struct literal with field names."],
      solution:
        'package main\n\nimport "fmt"\n\ntype Rect struct {\n    Width  float64\n    Height float64\n}\n\nfunc main() {\n    r := Rect{Width: 3, Height: 4}\n    fmt.Println(r.Width * r.Height)\n}',
      solutionExplanation:
        "We model the rectangle as a struct and multiply its fields to get the area, 12.",
      xp: 90,
    },
  },
  {
    id: "st-methods",
    slug: "methods",
    moduleId: "structs",
    title: "Methods",
    summary: "Attach behavior to types with value and pointer receivers.",
    difficulty: "intermediate",
    estimatedMinutes: 11,
    xp: 90,
    theory: [
      {
        kind: "paragraph",
        text: "A method is a function with a receiver — a special parameter that binds the function to a type. This is how Go types gain behavior.",
      },
      {
        kind: "code",
        code: "type Rect struct{ W, H float64 }\n\nfunc (r Rect) Area() float64 {\n    return r.W * r.H\n}\n\nr := Rect{3, 4}\nfmt.Println(r.Area()) // 12",
      },
      {
        kind: "heading",
        text: "Value vs pointer receivers",
      },
      {
        kind: "paragraph",
        text: "A value receiver gets a copy. A pointer receiver can modify the original and avoids copying large structs. Use pointer receivers when the method mutates or the struct is large.",
      },
      {
        kind: "code",
        code: "func (r *Rect) Scale(f float64) {\n    r.W *= f\n    r.H *= f\n}\n\nr := Rect{3, 4}\nr.Scale(2) // r is now {6, 8}",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Pick one receiver style per type for consistency. If any method needs a pointer receiver, prefer pointer receivers for all of them.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What binds a function to a type, making it a method?",
        options: ["a label", "a receiver", "an interface", "a package"],
        answer: 1,
        explanation: "The receiver parameter makes a function a method.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "To mutate the struct from a method, the receiver should be…",
        options: ["a value", "a pointer", "an interface", "a copy"],
        answer: 1,
        explanation: "Pointer receivers allow in-place mutation.",
      },
      {
        id: "q3",
        type: "code-prediction",
        prompt: "What is r.W after r.Scale(2) with a pointer receiver and r={3,4}?",
        code: "func (r *Rect) Scale(f float64) { r.W *= f; r.H *= f }",
        options: ["3", "6", "4", "8"],
        answer: 1,
        explanation: "Pointer receiver mutates r in place: 3*2 = 6.",
      },
      {
        id: "q4",
        type: "fill-blank",
        prompt:
          "A value receiver operates on a ______ of the struct, so it can't mutate the original. (one word)",
        answer: "copy",
        explanation: "Value receivers receive a copy.",
      },
    ],
    challenge: {
      id: "ch-methods",
      title: "Bank Account Methods",
      difficulty: "intermediate",
      description:
        "Define Account{Balance float64}. Add a pointer-receiver method Deposit(amount float64). Deposit 50 then 25 into an account and print the balance.",
      exampleInput: "Deposit(50), Deposit(25)",
      exampleOutput: "75",
      starterCode:
        'package main\n\nimport "fmt"\n\ntype Account struct {\n    Balance float64\n}\n\n// add Deposit method\n\nfunc main() {\n    a := &Account{}\n    a.Deposit(50)\n    a.Deposit(25)\n    fmt.Println(a.Balance)\n}',
      hints: [
        "Use a pointer receiver so the balance persists.",
        "Add amount to a.Balance.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\ntype Account struct {\n    Balance float64\n}\n\nfunc (a *Account) Deposit(amount float64) {\n    a.Balance += amount\n}\n\nfunc main() {\n    a := &Account{}\n    a.Deposit(50)\n    a.Deposit(25)\n    fmt.Println(a.Balance)\n}',
      solutionExplanation:
        "A pointer receiver lets Deposit mutate the same account, accumulating to 75.",
      xp: 100,
    },
  },
  {
    id: "st-composition",
    slug: "composition",
    moduleId: "structs",
    title: "Composition",
    summary: "Build complex types by combining simpler ones.",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    xp: 80,
    theory: [
      {
        kind: "paragraph",
        text: "Go favors composition over inheritance. Instead of subclassing, you build types by including other types as fields.",
      },
      {
        kind: "code",
        code: 'type Address struct {\n    City string\n}\n\ntype Person struct {\n    Name    string\n    Address Address // named composition\n}\n\np := Person{Name: "Ada", Address: Address{City: "London"}}\nfmt.Println(p.Address.City)',
      },
      {
        kind: "callout",
        tone: "info",
        text: "Composition keeps types loosely coupled. You combine small, focused types into larger ones without rigid class hierarchies.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Go favors composition over…",
        options: ["functions", "inheritance", "interfaces", "constants"],
        answer: 1,
        explanation: "Go has no inheritance; it composes types.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "How do you access the city via named composition?",
        code: "type Person struct { Addr Address }\n// Address has field City",
        options: ["p.City", "p.Addr.City", "p->City", "p.Address.City"],
        answer: 1,
        explanation: "Access the nested field through the field name: p.Addr.City.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "Composition combines small types into ______ ones. (one word, opposite of small)",
        answer: "larger",
        explanation: "You assemble larger types from smaller building blocks.",
      },
    ],
  },
  {
    id: "st-embedding",
    slug: "embedding",
    moduleId: "structs",
    title: "Embedding",
    summary: "Promote fields and methods with anonymous struct fields.",
    difficulty: "intermediate",
    estimatedMinutes: 10,
    xp: 90,
    theory: [
      {
        kind: "paragraph",
        text: "Embedding is composition without a field name. The embedded type's fields and methods are promoted to the outer type, so you can access them directly.",
      },
      {
        kind: "code",
        code: 'type Animal struct{ Name string }\nfunc (a Animal) Speak() string { return a.Name + " makes a sound" }\n\ntype Dog struct {\n    Animal // embedded\n    Breed  string\n}\n\nd := Dog{Animal{"Rex"}, "Lab"}\nfmt.Println(d.Name)      // promoted field\nfmt.Println(d.Speak())   // promoted method',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Embedding is NOT inheritance. The embedded value is a real field; method promotion is just syntactic convenience. The outer type can override by defining a method with the same name.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What does embedding promote to the outer type?",
        options: [
          "Only fields",
          "Only methods",
          "Both fields and methods",
          "Nothing",
        ],
        answer: 2,
        explanation: "Both the embedded type's fields and methods are promoted.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "Does d.Name work if Dog embeds Animal (which has Name)?",
        code: "type Dog struct { Animal; Breed string }\nd := Dog{Animal{\"Rex\"}, \"Lab\"}\nfmt.Println(d.Name)",
        options: ["Yes — prints Rex", "No — must write d.Animal.Name only"],
        answer: 0,
        explanation: "Promoted fields are accessible directly: d.Name == Rex.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "An embedded field has no name — it is declared using only its ______. (one word)",
        answer: "type",
        explanation: "You embed by writing just the type name.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Embedding in Go is…",
        options: [
          "true inheritance",
          "composition with method promotion",
          "a runtime feature",
          "an interface",
        ],
        answer: 1,
        explanation: "It's composition; the embedded value is a real field.",
      },
    ],
  },
];
