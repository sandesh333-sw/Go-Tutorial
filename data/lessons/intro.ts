import type { Lesson } from "@/types";

export const introLessons: Lesson[] = [
  {
    id: "intro-what-is-go",
    slug: "what-is-go",
    moduleId: "intro",
    title: "Introduction to Go",
    summary: "What Go is, who made it, and why it became so popular.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xp: 50,
    theory: [
      {
        kind: "paragraph",
        text: "Go (often called Golang) is an open-source programming language created at Google in 2009 by Robert Griesemer, Rob Pike, and Ken Thompson. It was designed to make building simple, reliable, and efficient software easy — especially at large scale.",
      },
      {
        kind: "heading",
        text: "Why Go exists",
      },
      {
        kind: "paragraph",
        text: "Google's engineers were frustrated with slow build times in C++, the complexity of large codebases, and the difficulty of writing concurrent programs. Go was their answer: a language with the performance of a compiled language, the simplicity of a scripting language, and first-class support for concurrency.",
      },
      {
        kind: "list",
        items: [
          "Compiled to fast native machine code — no virtual machine required.",
          "Statically typed, yet feels lightweight thanks to type inference.",
          "Garbage collected, so you don't manage memory manually.",
          "Built-in concurrency with goroutines and channels.",
          "A powerful standard library and excellent tooling out of the box.",
        ],
      },
      {
        kind: "callout",
        tone: "info",
        text: "Go is used to build Docker, Kubernetes, Terraform, Prometheus, and large parts of Google, Uber, Cloudflare, and Dropbox.",
      },
      {
        kind: "heading",
        text: "Go's philosophy",
      },
      {
        kind: "paragraph",
        text: "Go deliberately leaves out features other languages have (like inheritance, generics until 1.18, exceptions, and macros) in favor of simplicity and readability. The motto is: 'Less is exponentially more.' There is usually one clear, idiomatic way to do something.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Which company originally created Go?",
        options: ["Microsoft", "Google", "Mozilla", "Apple"],
        answer: 1,
        explanation: "Go was created at Google in 2009.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Which of these is NOT a goal of Go's design?",
        options: [
          "Fast compilation",
          "Built-in concurrency",
          "Class-based inheritance",
          "Simplicity and readability",
        ],
        answer: 2,
        explanation:
          "Go intentionally omits class-based inheritance, favoring composition and interfaces.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Go programs are…",
        options: [
          "Interpreted line by line at runtime",
          "Compiled to native machine code",
          "Run on the Java Virtual Machine",
          "Transpiled to JavaScript",
        ],
        answer: 1,
        explanation: "Go compiles directly to fast native machine code.",
      },
      {
        id: "q4",
        type: "fill-blank",
        prompt:
          "Go's automatic memory management is handled by a ______ collector. (one word)",
        answer: "garbage",
        explanation: "Go uses a garbage collector to reclaim unused memory.",
      },
      {
        id: "q5",
        type: "multiple-choice",
        prompt: "Which famous tool is written in Go?",
        options: ["Photoshop", "Kubernetes", "Excel", "Blender"],
        answer: 1,
        explanation:
          "Kubernetes, Docker, and Terraform are all written in Go.",
      },
    ],
  },
  {
    id: "intro-install",
    slug: "installing-go",
    moduleId: "intro",
    title: "Installing Go",
    summary: "Download, install, and verify your Go toolchain.",
    difficulty: "beginner",
    estimatedMinutes: 6,
    xp: 50,
    theory: [
      {
        kind: "paragraph",
        text: "To run Go programs locally you install the Go toolchain from go.dev/dl. Installers exist for Windows, macOS, and Linux. After installing, the `go` command becomes available in your terminal.",
      },
      {
        kind: "heading",
        text: "Verify the installation",
      },
      {
        kind: "code",
        code: "$ go version\ngo version go1.22.0 darwin/arm64",
        caption: "Confirm Go is installed and on your PATH.",
      },
      {
        kind: "paragraph",
        text: "The `go env` command shows your environment configuration, including GOROOT (where Go itself lives) and GOPATH (your workspace for downloaded packages).",
      },
      {
        kind: "code",
        code: "$ go env GOROOT\n/usr/local/go\n\n$ go env GOPATH\n/Users/you/go",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Modern Go (1.16+) uses modules by default, so you no longer need to put your code inside GOPATH. You can keep projects anywhere.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "fill-blank",
        prompt:
          "Which command prints the installed Go version? `go ______`",
        answer: "version",
        explanation: "`go version` prints the installed toolchain version.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Where do you officially download Go?",
        options: ["npmjs.com", "go.dev/dl", "pypi.org", "rust-lang.org"],
        answer: 1,
        explanation: "Official binaries live at go.dev/dl.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "What does GOROOT point to?",
        options: [
          "Your personal projects",
          "The Go installation directory",
          "The internet",
          "Your home folder",
        ],
        answer: 1,
        explanation: "GOROOT is where the Go toolchain itself is installed.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt:
          "Since Go 1.16+, do your projects need to live inside GOPATH?",
        options: ["Yes, always", "No, modules let you work anywhere"],
        answer: 1,
        explanation:
          "Go modules removed the requirement to keep code under GOPATH.",
      },
    ],
  },
  {
    id: "intro-workspace",
    slug: "go-workspace",
    moduleId: "intro",
    title: "Go Workspace & Modules",
    summary: "Initialize a module and understand project layout.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xp: 60,
    theory: [
      {
        kind: "paragraph",
        text: "A Go project is organized as a module. A module is a collection of packages with a go.mod file at its root that declares the module path and its dependencies.",
      },
      {
        kind: "heading",
        text: "Create a new module",
      },
      {
        kind: "code",
        code: "$ mkdir hello && cd hello\n$ go mod init example.com/hello\ngo: creating new go.mod: module example.com/hello",
      },
      {
        kind: "paragraph",
        text: "This creates a go.mod file. The module path (example.com/hello) is how other code imports your packages. For real projects you typically use your repository URL, e.g. github.com/you/project.",
      },
      {
        kind: "code",
        code: "module example.com/hello\n\ngo 1.22",
        caption: "A minimal go.mod file.",
      },
      {
        kind: "list",
        items: [
          "go.mod — declares the module path, Go version, and dependencies.",
          "go.sum — records cryptographic checksums of dependencies.",
          "Each folder is a package; the folder name is usually the package name.",
          "The package named `main` with a `main()` function is the program entry point.",
        ],
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Run `go mod tidy` to add missing dependencies and remove unused ones automatically.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "fill-blank",
        prompt:
          "The file that declares a module's path and dependencies is called ______ (include the extension).",
        answer: "go.mod",
        explanation: "go.mod sits at the root of every module.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Which command initializes a new module?",
        options: [
          "go new",
          "go mod init",
          "go create",
          "go start",
        ],
        answer: 1,
        explanation: "`go mod init <path>` creates the go.mod file.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Which package name marks a program's entry point?",
        options: ["entry", "root", "main", "start"],
        answer: 2,
        explanation:
          "Package `main` with a `main()` function is the executable's entry point.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "What does `go mod tidy` do?",
        options: [
          "Formats your code",
          "Adds missing and removes unused dependencies",
          "Deletes the module",
          "Runs your tests",
        ],
        answer: 1,
        explanation:
          "`go mod tidy` cleans up the dependency list in go.mod and go.sum.",
      },
    ],
  },
  {
    id: "intro-hello-world",
    slug: "hello-world",
    moduleId: "intro",
    title: "Hello, World!",
    summary: "Write, run, and understand your first Go program.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    xp: 70,
    theory: [
      {
        kind: "paragraph",
        text: "Every Go journey starts with Hello, World. Here is the complete program:",
      },
      {
        kind: "code",
        code: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, World!")\n}',
        caption: "hello.go",
      },
      {
        kind: "heading",
        text: "Breaking it down",
      },
      {
        kind: "list",
        items: [
          "`package main` — declares this file belongs to the executable package.",
          "`import \"fmt\"` — brings in the formatting package from the standard library.",
          "`func main()` — the entry point; execution starts here.",
          "`fmt.Println(...)` — prints a line of text to standard output.",
        ],
      },
      {
        kind: "heading",
        text: "Run it",
      },
      {
        kind: "code",
        code: "$ go run hello.go\nHello, World!",
        caption: "`go run` compiles and runs in one step.",
      },
      {
        kind: "callout",
        tone: "info",
        text: "Use `go build` to produce a standalone executable, or `go run` to compile and execute immediately during development.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Which package must an executable program declare?",
        options: ["package app", "package main", "package run", "package go"],
        answer: 1,
        explanation: "Executables use `package main`.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What does this program print?",
        code: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, World!")\n}',
        options: ["Hello", "Hello, World!", "nothing", "an error"],
        answer: 1,
        explanation: "Println outputs the string followed by a newline.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "To print text, this program imports the ______ package. (one word)",
        answer: "fmt",
        explanation: "The fmt package provides formatted I/O.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Which command compiles and runs a file in one step?",
        options: ["go exec", "go run", "go play", "go do"],
        answer: 1,
        explanation: "`go run` compiles and immediately executes.",
      },
      {
        id: "q5",
        type: "code-prediction",
        prompt: "What is wrong with this snippet?",
        code: 'package main\n\nfunc main() {\n    fmt.Println("Hi")\n}',
        options: [
          "Nothing, it works",
          "fmt is used but not imported",
          "main cannot take zero arguments",
          "Println should be lowercase",
        ],
        answer: 1,
        explanation:
          "Using fmt without importing it is a compile error. Unused imports are also errors in Go.",
      },
    ],
    challenge: {
      id: "ch-hello",
      title: "Greet the World",
      difficulty: "beginner",
      description:
        "Write a Go program that prints exactly: Hello, Gopher! on its own line.",
      exampleInput: "(no input)",
      exampleOutput: "Hello, Gopher!",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    // print the greeting here\n}',
      hints: [
        "Use the fmt package.",
        "fmt.Println adds a newline automatically.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, Gopher!")\n}',
      solutionExplanation:
        "fmt.Println writes the string to standard output followed by a newline, producing the exact expected output.",
      xp: 60,
    },
  },
  {
    id: "intro-comments",
    slug: "comments-and-formatting",
    moduleId: "intro",
    title: "Comments & Formatting",
    summary: "Document code with comments and auto-format with gofmt.",
    difficulty: "beginner",
    estimatedMinutes: 6,
    xp: 50,
    theory: [
      {
        kind: "paragraph",
        text: "Comments explain why code does what it does. Go supports two comment styles: line comments and block comments.",
      },
      {
        kind: "code",
        code: "// This is a single-line comment.\n\n/*\n   This is a block comment\n   spanning multiple lines.\n*/",
      },
      {
        kind: "heading",
        text: "Doc comments",
      },
      {
        kind: "paragraph",
        text: "A comment immediately above a declaration becomes its documentation. By convention it starts with the name being documented.",
      },
      {
        kind: "code",
        code: "// Add returns the sum of two integers.\nfunc Add(a, b int) int {\n    return a + b\n}",
      },
      {
        kind: "heading",
        text: "gofmt: one true style",
      },
      {
        kind: "paragraph",
        text: "Go ships with gofmt, which formats code in the canonical style. There are no style debates in Go — you run the formatter and everyone's code looks the same.",
      },
      {
        kind: "code",
        code: "$ gofmt -w hello.go   # format in place\n$ go fmt ./...        # format the whole module",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Most editors run gofmt automatically on save. Embrace it — it eliminates formatting bikeshedding.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Which starts a single-line comment in Go?",
        options: ["#", "//", "--", ";"],
        answer: 1,
        explanation: "`//` begins a line comment; `/* */` is a block comment.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "What does gofmt do?",
        options: [
          "Runs your program",
          "Formats code in the canonical Go style",
          "Compiles to a binary",
          "Downloads dependencies",
        ],
        answer: 1,
        explanation: "gofmt rewrites code into Go's standard formatting.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "A doc comment conventionally begins with the ______ of the thing it documents.",
        answer: "name",
        explanation:
          "Doc comments start with the identifier's name, e.g. 'Add returns…'.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "Is this a valid block comment?",
        code: "/* compute total\n   then return it */",
        options: ["Yes", "No"],
        answer: 0,
        explanation: "Block comments are delimited by /* and */.",
      },
    ],
  },
];
