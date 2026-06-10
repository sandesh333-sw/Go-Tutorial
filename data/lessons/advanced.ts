import type { Lesson } from "@/types";

export const advancedLessons: Lesson[] = [
  {
    id: "adv-packages",
    slug: "packages",
    moduleId: "advanced",
    title: "Packages",
    summary: "Organize code into packages with clear public APIs.",
    difficulty: "advanced",
    estimatedMinutes: 9,
    xp: 90,
    theory: [
      {
        kind: "paragraph",
        text: "A package is a directory of Go files sharing the same package declaration. Packages are Go's unit of code organization and reuse.",
      },
      {
        kind: "code",
        code: '// file: mathx/mathx.go\npackage mathx\n\n// Square is exported (capitalized).\nfunc Square(n int) int { return n * n }\n\n// helper is unexported (lowercase).\nfunc helper() {}',
      },
      {
        kind: "code",
        code: '// file: main.go\npackage main\n\nimport (\n    "fmt"\n    "example.com/app/mathx"\n)\n\nfunc main() {\n    fmt.Println(mathx.Square(5)) // 25\n}',
      },
      {
        kind: "callout",
        tone: "info",
        text: "Identifiers starting with an uppercase letter are exported (visible to other packages). Lowercase identifiers are private to the package.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What determines whether an identifier is exported?",
        options: [
          "An export keyword",
          "Its first letter's case",
          "Its file name",
          "A comment",
        ],
        answer: 1,
        explanation: "Capitalized = exported; lowercase = package-private.",
      },
      {
        id: "q2",
        type: "fill-blank",
        prompt: "A package is a ______ of Go files with the same package name. (one word)",
        answer: "directory",
        explanation: "Each directory is one package.",
      },
      {
        id: "q3",
        type: "code-prediction",
        prompt: "Can another package call mathx.helper()?",
        code: "func helper() {} // in package mathx",
        options: ["Yes", "No — it's unexported"],
        answer: 1,
        explanation: "Lowercase identifiers are not visible outside their package.",
      },
    ],
  },
  {
    id: "adv-modules",
    slug: "modules",
    moduleId: "advanced",
    title: "Modules & Dependencies",
    summary: "Manage versioned dependencies with Go modules.",
    difficulty: "advanced",
    estimatedMinutes: 9,
    xp: 90,
    theory: [
      {
        kind: "paragraph",
        text: "Modules are how Go manages dependencies. go.mod lists required modules with semantic versions; go.sum locks their checksums for reproducible, verifiable builds.",
      },
      {
        kind: "code",
        code: "$ go get github.com/google/uuid@latest\n$ go mod tidy\n\n# go.mod now contains:\nrequire github.com/google/uuid v1.6.0",
      },
      {
        kind: "diagram",
        title: "Dependency commands",
        rows: [
          "go get pkg@v   → add or update a dependency",
          "go mod tidy    → sync go.mod/go.sum with imports",
          "go mod download→ fetch modules to the cache",
          "go list -m all → list the full dependency graph",
        ],
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Go uses Minimal Version Selection: it picks the lowest version that satisfies all requirements, making builds deterministic.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Which file locks dependency checksums?",
        options: ["go.mod", "go.sum", "go.lock", "package-lock.json"],
        answer: 1,
        explanation: "go.sum records cryptographic checksums.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Which command adds a new dependency?",
        options: ["go add", "go get", "go install dep", "go require"],
        answer: 1,
        explanation: "go get pkg@version adds/updates a dependency.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "Go's algorithm for choosing versions is Minimal Version ______. (one word)",
        answer: "Selection",
        explanation: "MVS = Minimal Version Selection.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Go modules use which versioning scheme?",
        options: ["dates", "semantic versioning", "build numbers", "git hashes only"],
        answer: 1,
        explanation: "Modules use semver tags like v1.6.0.",
      },
    ],
  },
  {
    id: "adv-generics",
    slug: "generics",
    moduleId: "advanced",
    title: "Generics",
    summary: "Write type-safe, reusable code with type parameters.",
    difficulty: "advanced",
    estimatedMinutes: 12,
    xp: 130,
    theory: [
      {
        kind: "paragraph",
        text: "Since Go 1.18, functions and types can take type parameters, letting you write one implementation that works for many types — without losing type safety.",
      },
      {
        kind: "code",
        code: "func Map[T, U any](s []T, f func(T) U) []U {\n    out := make([]U, len(s))\n    for i, v := range s {\n        out[i] = f(v)\n    }\n    return out\n}\n\ndoubled := Map([]int{1, 2, 3}, func(n int) int { return n * 2 })",
      },
      {
        kind: "heading",
        text: "Constraints",
      },
      {
        kind: "paragraph",
        text: "A constraint limits which types a parameter accepts. The built-in comparable constraint allows == and !=; you can also define custom constraints with type sets.",
      },
      {
        kind: "code",
        code: "type Number interface {\n    ~int | ~float64\n}\n\nfunc Sum[T Number](nums []T) T {\n    var total T\n    for _, n := range nums { total += n }\n    return total\n}",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Use generics when you'd otherwise duplicate logic across types or fall back to interface{} and type assertions. Don't over-generalize.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "fill-blank",
        prompt:
          "Type parameters are written inside square ______ after the function name. (one word)",
        answer: "brackets",
        explanation: "e.g. func F[T any](...).",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Which built-in constraint allows == comparisons?",
        options: ["any", "comparable", "ordered", "Number"],
        answer: 1,
        explanation: "comparable permits == and != on the type parameter.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Generics were added in which Go version?",
        options: ["1.11", "1.16", "1.18", "1.21"],
        answer: 2,
        explanation: "Type parameters arrived in Go 1.18.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "What does the ~ in ~int mean in a constraint?",
        code: "type Number interface { ~int | ~float64 }",
        options: [
          "exactly int",
          "any type whose underlying type is int",
          "pointer to int",
          "not int",
        ],
        answer: 1,
        explanation: "~int includes named types with underlying type int.",
      },
    ],
    challenge: {
      id: "ch-generics",
      title: "Generic Max",
      difficulty: "advanced",
      description:
        "Write a generic function Max[T constraints.Ordered](a, b T) T that returns the larger value. Print Max(3, 7) and Max(\"a\", \"b\"). (Use the cmp.Ordered constraint.)",
      exampleInput: "Max(3, 7); Max(\"a\", \"b\")",
      exampleOutput: "7\nb",
      starterCode:
        'package main\n\nimport (\n    "cmp"\n    "fmt"\n)\n\nfunc Max[T cmp.Ordered](a, b T) T {\n    // return the larger value\n}\n\nfunc main() {\n    fmt.Println(Max(3, 7))\n    fmt.Println(Max("a", "b"))\n}',
      hints: [
        "cmp.Ordered allows the > operator.",
        "Return a if a > b else b.",
      ],
      solution:
        'package main\n\nimport (\n    "cmp"\n    "fmt"\n)\n\nfunc Max[T cmp.Ordered](a, b T) T {\n    if a > b {\n        return a\n    }\n    return b\n}\n\nfunc main() {\n    fmt.Println(Max(3, 7))\n    fmt.Println(Max("a", "b"))\n}',
      solutionExplanation:
        "cmp.Ordered constrains T to types supporting >, so one generic Max works for ints and strings alike.",
      xp: 150,
    },
  },
  {
    id: "adv-reflection",
    slug: "reflection",
    moduleId: "advanced",
    title: "Reflection",
    summary: "Inspect and manipulate types at runtime with reflect.",
    difficulty: "advanced",
    estimatedMinutes: 10,
    xp: 110,
    theory: [
      {
        kind: "paragraph",
        text: "Reflection lets a program examine its own values and types at runtime. The reflect package powers libraries like encoding/json. Use it sparingly — it's slower and bypasses compile-time safety.",
      },
      {
        kind: "code",
        code: 'v := reflect.ValueOf(42)\nt := reflect.TypeOf(42)\nfmt.Println(t.Kind()) // int\nfmt.Println(v.Int())  // 42',
      },
      {
        kind: "heading",
        text: "Struct tags",
      },
      {
        kind: "paragraph",
        text: "Reflection reads struct tags — string metadata on fields used by libraries like JSON marshaling.",
      },
      {
        kind: "code",
        code: 'type User struct {\n    Name string `json:"name"`\n    Age  int    `json:"age,omitempty"`\n}',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Reflection trades performance and safety for flexibility. Prefer interfaces and generics when they can do the job.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What does reflection let you do?",
        options: [
          "Examine types and values at runtime",
          "Speed up code",
          "Compile faster",
          "Avoid errors",
        ],
        answer: 0,
        explanation: "reflect inspects/manipulates values dynamically.",
      },
      {
        id: "q2",
        type: "fill-blank",
        prompt:
          "The standard package for reflection is ______. (one word)",
        answer: "reflect",
        explanation: "The reflect package provides TypeOf and ValueOf.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Struct tags are commonly used by…",
        options: ["the compiler", "encoding/json and similar libraries", "the OS", "goroutines"],
        answer: 1,
        explanation: "Tags configure (de)serialization, e.g. JSON field names.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Reflection should be used…",
        options: ["everywhere", "sparingly", "never", "only in tests"],
        answer: 1,
        explanation: "It's powerful but slow and unsafe — use only when needed.",
      },
    ],
  },
  {
    id: "adv-context",
    slug: "context-package",
    moduleId: "advanced",
    title: "The Context Package",
    summary: "Carry deadlines, cancellation, and request values.",
    difficulty: "advanced",
    estimatedMinutes: 11,
    xp: 120,
    theory: [
      {
        kind: "paragraph",
        text: "context.Context propagates cancellation signals, deadlines, and request-scoped values across API boundaries and goroutines. It's pervasive in servers and networked code.",
      },
      {
        kind: "code",
        code: 'ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)\ndefer cancel()\n\nselect {\ncase <-time.After(5 * time.Second):\n    fmt.Println("work finished")\ncase <-ctx.Done():\n    fmt.Println("cancelled:", ctx.Err())\n}',
      },
      {
        kind: "diagram",
        title: "Context constructors",
        rows: [
          "context.Background()      → root context",
          "context.WithCancel(ctx)   → manual cancellation",
          "context.WithTimeout(ctx,d)→ auto-cancel after d",
          "context.WithValue(ctx,k,v)→ attach a request value",
        ],
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Pass ctx as the first parameter of functions that do I/O or long work, and always call cancel() (often via defer) to release resources.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What does context primarily carry?",
        options: [
          "Database rows",
          "Cancellation, deadlines, and request values",
          "Goroutine stacks",
          "Compiled code",
        ],
        answer: 1,
        explanation: "Context carries cancellation/deadline/values across calls.",
      },
      {
        id: "q2",
        type: "fill-blank",
        prompt:
          "ctx.______() returns a channel that closes when the context is cancelled. (one word)",
        answer: "Done",
        explanation: "<-ctx.Done() unblocks on cancellation or timeout.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "By convention, context is passed as…",
        options: [
          "the last parameter",
          "the first parameter",
          "a global variable",
          "a struct field",
        ],
        answer: 1,
        explanation: "ctx is conventionally the first argument.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "What is the root of a context tree?",
        options: [
          "context.Root()",
          "context.Background()",
          "context.Nil()",
          "context.Empty()",
        ],
        answer: 1,
        explanation: "context.Background() is the typical root.",
      },
    ],
  },
  {
    id: "adv-testing",
    slug: "testing",
    moduleId: "advanced",
    title: "Testing",
    summary: "Write tests with the built-in testing package.",
    difficulty: "advanced",
    estimatedMinutes: 11,
    xp: 120,
    theory: [
      {
        kind: "paragraph",
        text: "Go has a built-in testing framework. Test files end in _test.go and contain functions named TestXxx(t *testing.T). Run them with go test.",
      },
      {
        kind: "code",
        code: '// mathx_test.go\npackage mathx\n\nimport "testing"\n\nfunc TestSquare(t *testing.T) {\n    got := Square(4)\n    if got != 16 {\n        t.Errorf("Square(4) = %d; want 16", got)\n    }\n}',
      },
      {
        kind: "heading",
        text: "Table-driven tests",
      },
      {
        kind: "code",
        code: 'func TestSquareTable(t *testing.T) {\n    cases := []struct{ in, want int }{\n        {2, 4}, {3, 9}, {5, 25},\n    }\n    for _, c := range cases {\n        if got := Square(c.in); got != c.want {\n            t.Errorf("Square(%d)=%d want %d", c.in, got, c.want)\n        }\n    }\n}',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Use `go test ./...` to test the whole module and `go test -cover` to see coverage. Table-driven tests are the idiomatic Go style.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "fill-blank",
        prompt: "Test files must end with the suffix ______ (include the extension).",
        answer: "_test.go",
        explanation: "Go recognizes *_test.go as test files.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "What signature must a test function have?",
        options: [
          "func Test(args)",
          "func TestXxx(t *testing.T)",
          "func main()",
          "func check()",
        ],
        answer: 1,
        explanation: "Tests are func TestXxx(t *testing.T).",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Which command runs all tests in a module?",
        options: ["go run", "go test ./...", "go check", "go vet"],
        answer: 1,
        explanation: "go test ./... runs tests across all packages.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "How do you report a test failure?",
        options: [
          "panic()",
          "t.Errorf / t.Fatalf",
          "return false",
          "os.Exit(1)",
        ],
        answer: 1,
        explanation: "Use the *testing.T methods to record failures.",
      },
    ],
    challenge: {
      id: "ch-testing",
      title: "Write a Test",
      difficulty: "advanced",
      description:
        "Given func Add(a, b int) int, write a test TestAdd that fails (via t.Errorf) if Add(2,3) is not 5. Provide the full _test.go body.",
      exampleInput: "Add(2, 3)",
      exampleOutput: "(test passes when Add returns 5)",
      starterCode:
        'package mathx\n\nimport "testing"\n\nfunc Add(a, b int) int { return a + b }\n\nfunc TestAdd(t *testing.T) {\n    // assert Add(2,3) == 5\n}',
      hints: [
        "Call Add(2,3) and compare to 5.",
        "Use t.Errorf with a helpful message on mismatch.",
      ],
      solution:
        'package mathx\n\nimport "testing"\n\nfunc Add(a, b int) int { return a + b }\n\nfunc TestAdd(t *testing.T) {\n    got := Add(2, 3)\n    if got != 5 {\n        t.Errorf("Add(2, 3) = %d; want 5", got)\n    }\n}',
      solutionExplanation:
        "We call the function, compare against the expected value, and report a descriptive failure with t.Errorf when they differ.",
      xp: 140,
    },
  },
  {
    id: "adv-benchmarking",
    slug: "benchmarking",
    moduleId: "advanced",
    title: "Benchmarking",
    summary: "Measure performance with the testing package's benchmarks.",
    difficulty: "advanced",
    estimatedMinutes: 9,
    xp: 110,
    theory: [
      {
        kind: "paragraph",
        text: "Benchmarks measure how fast code runs. They live in _test.go files as functions named BenchmarkXxx(b *testing.B) and loop b.N times.",
      },
      {
        kind: "code",
        code: "func BenchmarkSquare(b *testing.B) {\n    for i := 0; i < b.N; i++ {\n        Square(42)\n    }\n}",
      },
      {
        kind: "code",
        code: "$ go test -bench=.\nBenchmarkSquare-8   1000000000   0.30 ns/op",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "The testing framework chooses b.N automatically to get a stable measurement. Use -benchmem to also report allocations per operation.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What signature does a benchmark have?",
        options: [
          "func BenchmarkXxx(b *testing.B)",
          "func TestXxx(t *testing.T)",
          "func main()",
          "func Bench()",
        ],
        answer: 0,
        explanation: "Benchmarks take *testing.B and loop b.N times.",
      },
      {
        id: "q2",
        type: "fill-blank",
        prompt:
          "A benchmark loops from 0 to b.____ times. (one uppercase letter)",
        answer: "N",
        explanation: "b.N is chosen by the framework for a stable result.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Which command runs benchmarks?",
        options: ["go test -bench=.", "go bench", "go run -b", "go perf"],
        answer: 0,
        explanation: "go test -bench=. runs matching benchmarks.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Which flag reports memory allocations per op?",
        options: ["-mem", "-benchmem", "-alloc", "-trace"],
        answer: 1,
        explanation: "-benchmem adds allocs/op and bytes/op to the output.",
      },
    ],
  },
];
