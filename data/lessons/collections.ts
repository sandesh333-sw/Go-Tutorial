import type { Lesson } from "@/types";

export const collectionsLessons: Lesson[] = [
  {
    id: "col-arrays",
    slug: "arrays",
    moduleId: "collections",
    title: "Arrays",
    summary: "Fixed-size sequences and how their length is part of the type.",
    difficulty: "intermediate",
    estimatedMinutes: 8,
    xp: 70,
    theory: [
      {
        kind: "paragraph",
        text: "An array is a fixed-size sequence of elements of the same type. The length is part of the type: [3]int and [4]int are different types.",
      },
      {
        kind: "code",
        code: "var a [3]int          // [0 0 0]\nb := [3]int{1, 2, 3}\nc := [...]int{4, 5}   // compiler counts the length → [2]int\nfmt.Println(len(b))   // 3",
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Arrays are values. Assigning one array to another copies all elements. Because of fixed size, slices are used far more often in practice.",
      },
      {
        kind: "code",
        code: "x := [2]int{1, 2}\ny := x      // full copy\ny[0] = 99\nfmt.Println(x[0]) // still 1",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Is the length part of an array's type?",
        options: ["Yes — [3]int and [4]int differ", "No, all arrays are the same type"],
        answer: 0,
        explanation: "Array length is encoded in the type.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What does this print?",
        code: "x := [2]int{1, 2}\ny := x\ny[0] = 99\nfmt.Println(x[0])",
        options: ["99", "1", "0", "error"],
        answer: 1,
        explanation: "Arrays copy on assignment, so x is unaffected.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt: "Use [____]int{...} to let the compiler count the array length.",
        answer: "...",
        explanation: "[...]int{} infers the length from the literal.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Which function returns an array's length?",
        options: ["size()", "count()", "len()", "length()"],
        answer: 2,
        explanation: "len() returns the number of elements.",
      },
    ],
  },
  {
    id: "col-slices",
    slug: "slices",
    moduleId: "collections",
    title: "Slices",
    summary: "Dynamic, growable views over arrays — Go's workhorse collection.",
    difficulty: "intermediate",
    estimatedMinutes: 12,
    xp: 90,
    theory: [
      {
        kind: "paragraph",
        text: "A slice is a flexible, growable view into an underlying array. It has a length (len) and a capacity (cap). Slices are the most common collection in Go.",
      },
      {
        kind: "code",
        code: 's := []int{1, 2, 3}\ns = append(s, 4)        // [1 2 3 4]\nfmt.Println(len(s), cap(s))\n\nsub := s[1:3]           // [2 3] — shares the backing array',
      },
      {
        kind: "heading",
        text: "append and make",
      },
      {
        kind: "paragraph",
        text: "append adds elements, growing the backing array when needed. make pre-allocates a slice with a given length and capacity.",
      },
      {
        kind: "code",
        code: "buf := make([]int, 0, 10) // len 0, cap 10\nbuf = append(buf, 1, 2, 3)",
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Slicing shares memory. Modifying sub[i] can change the original slice. Use copy() or append to a new slice when you need an independent copy.",
      },
      {
        kind: "diagram",
        title: "Slice header",
        rows: [
          "pointer → start of backing array",
          "len     → number of accessible elements",
          "cap     → elements available before reallocation",
        ],
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Which built-in adds elements to a slice?",
        options: ["push", "add", "append", "insert"],
        answer: 2,
        explanation: "append(s, ...) returns the (possibly grown) slice.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What is len(s) after this?",
        code: "s := []int{1, 2, 3}\ns = append(s, 4, 5)\nfmt.Println(len(s))",
        options: ["3", "4", "5", "2"],
        answer: 2,
        explanation: "Two elements were appended to a length-3 slice → 5.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "______ pre-allocates a slice with a length and capacity. (one word, the built-in)",
        answer: "make",
        explanation: "make([]T, len, cap) allocates the backing array.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "What does sub contain?",
        code: "s := []int{10, 20, 30, 40}\nsub := s[1:3]\nfmt.Println(sub)",
        options: ["[10 20]", "[20 30]", "[20 30 40]", "[10 20 30]"],
        answer: 1,
        explanation: "s[1:3] includes indices 1 and 2 → [20 30].",
      },
      {
        id: "q5",
        type: "multiple-choice",
        prompt: "Why can modifying a sub-slice affect the original?",
        options: [
          "Slices are deep copies",
          "They can share the same backing array",
          "Go uses global memory",
          "It cannot happen",
        ],
        answer: 1,
        explanation: "Slices from the same array share underlying storage.",
      },
    ],
    challenge: {
      id: "ch-slices",
      title: "Filter Evens",
      difficulty: "intermediate",
      description:
        "Given nums := []int{1,2,3,4,5,6}, build a new slice containing only the even numbers and print it.",
      exampleInput: "[1 2 3 4 5 6]",
      exampleOutput: "[2 4 6]",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    nums := []int{1, 2, 3, 4, 5, 6}\n    // build a slice of evens\n}',
      hints: [
        "Start with an empty slice: var evens []int.",
        "Use append when n%2 == 0.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    nums := []int{1, 2, 3, 4, 5, 6}\n    var evens []int\n    for _, n := range nums {\n        if n%2 == 0 {\n            evens = append(evens, n)\n        }\n    }\n    fmt.Println(evens)\n}',
      solutionExplanation:
        "We range over nums and append only values divisible by 2, producing [2 4 6].",
      xp: 100,
    },
  },
  {
    id: "col-maps",
    slug: "maps",
    moduleId: "collections",
    title: "Maps",
    summary: "Key-value associations with the comma-ok lookup idiom.",
    difficulty: "intermediate",
    estimatedMinutes: 11,
    xp: 90,
    theory: [
      {
        kind: "paragraph",
        text: "A map associates keys with values, like a dictionary. Create one with make or a literal.",
      },
      {
        kind: "code",
        code: 'ages := map[string]int{\n    "Ada":  36,\n    "Alan": 41,\n}\nages["Grace"] = 45\nfmt.Println(ages["Ada"]) // 36',
      },
      {
        kind: "heading",
        text: "The comma-ok idiom",
      },
      {
        kind: "paragraph",
        text: "Looking up a missing key returns the value type's zero value. To distinguish 'missing' from 'present but zero', use the two-value form.",
      },
      {
        kind: "code",
        code: 'v, ok := ages["Bob"]\nif !ok {\n    fmt.Println("Bob not found")\n}\n\ndelete(ages, "Alan") // remove a key',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Map iteration order is randomized on purpose. Never rely on the order of a range over a map.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "code-prediction",
        prompt: "What does m[\"x\"] return if \"x\" is absent?",
        code: 'm := map[string]int{}\nfmt.Println(m["x"])',
        options: ["nil", "0", "panic", "-1"],
        answer: 1,
        explanation: "Missing keys return the value type's zero value (0 for int).",
      },
      {
        id: "q2",
        type: "fill-blank",
        prompt:
          "To remove a key from a map, call the ______ built-in. (one word)",
        answer: "delete",
        explanation: "delete(m, key) removes an entry.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "How do you check whether a key exists?",
        options: [
          "m.has(key)",
          "v, ok := m[key]",
          "exists(m, key)",
          "m.contains(key)",
        ],
        answer: 1,
        explanation: "The comma-ok form reports presence via ok.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Is map iteration order guaranteed?",
        options: ["Yes, insertion order", "Yes, sorted", "No, it is randomized"],
        answer: 2,
        explanation: "Go randomizes map iteration order intentionally.",
      },
    ],
    challenge: {
      id: "ch-maps",
      title: "Word Frequency",
      difficulty: "intermediate",
      description:
        'Given words := []string{"go","rust","go","go","rust"}, count occurrences in a map and print the count for "go".',
      exampleInput: '["go" "rust" "go" "go" "rust"]',
      exampleOutput: "3",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    words := []string{"go", "rust", "go", "go", "rust"}\n    // count and print counts["go"]\n}',
      hints: [
        "Use map[string]int.",
        "counts[w]++ works even when w is missing (zero value).",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    words := []string{"go", "rust", "go", "go", "rust"}\n    counts := map[string]int{}\n    for _, w := range words {\n        counts[w]++\n    }\n    fmt.Println(counts["go"])\n}',
      solutionExplanation:
        "Indexing a missing key yields 0, so counts[w]++ safely tallies each word. 'go' appears 3 times.",
      xp: 100,
    },
  },
  {
    id: "col-strings",
    slug: "strings",
    moduleId: "collections",
    title: "Strings",
    summary: "Immutable UTF-8 byte sequences and the strings package.",
    difficulty: "intermediate",
    estimatedMinutes: 10,
    xp: 80,
    theory: [
      {
        kind: "paragraph",
        text: "A Go string is an immutable sequence of bytes, conventionally holding UTF-8 encoded text. You cannot change a string in place.",
      },
      {
        kind: "code",
        code: 's := "Hello"\nfmt.Println(len(s))     // 5 (bytes)\nfmt.Println(s[0])       // 72 (byte value of \'H\')\nfmt.Println(string(s[0])) // "H"',
      },
      {
        kind: "heading",
        text: "The strings package",
      },
      {
        kind: "code",
        code: 'strings.ToUpper("go")          // "GO"\nstrings.Contains("golang", "go") // true\nstrings.Split("a,b,c", ",")    // ["a" "b" "c"]\nstrings.Replace("aaa", "a", "b", 2) // "bba"',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Build large strings efficiently with strings.Builder instead of repeated + concatenation, which allocates each time.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Go strings are…",
        options: [
          "mutable arrays of chars",
          "immutable byte sequences",
          "linked lists",
          "always ASCII",
        ],
        answer: 1,
        explanation: "Strings are immutable, UTF-8 byte sequences.",
      },
      {
        id: "q2",
        type: "code-prediction",
        prompt: "What does len(\"héllo\") return? (é is 2 bytes in UTF-8)",
        code: 'fmt.Println(len("héllo"))',
        options: ["5", "6", "4", "error"],
        answer: 1,
        explanation: "len counts bytes; é is 2 bytes, so 6.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "To build strings efficiently, use strings.______. (one word, the type)",
        answer: "Builder",
        explanation: "strings.Builder avoids repeated allocations.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "What does this print?",
        code: 'fmt.Println(strings.ToUpper("go"))',
        options: ["go", "GO", "Go", "error"],
        answer: 1,
        explanation: 'ToUpper uppercases the whole string → "GO".',
      },
    ],
  },
  {
    id: "col-runes",
    slug: "rune-handling",
    moduleId: "collections",
    title: "Rune Handling",
    summary: "Iterate over Unicode characters correctly with runes.",
    difficulty: "intermediate",
    estimatedMinutes: 9,
    xp: 80,
    theory: [
      {
        kind: "paragraph",
        text: "A rune is a Unicode code point (alias for int32). Because strings are UTF-8 bytes, indexing gives bytes — but ranging gives runes.",
      },
      {
        kind: "code",
        code: 'for i, r := range "Gô" {\n    fmt.Printf("%d: %c\\n", i, r)\n}\n// 0: G\n// 1: ô   (index jumps because ô is 2 bytes)',
      },
      {
        kind: "heading",
        text: "Counting characters",
      },
      {
        kind: "paragraph",
        text: "To count characters (not bytes), convert to a []rune or use utf8.RuneCountInString.",
      },
      {
        kind: "code",
        code: 's := "héllo"\nfmt.Println(len(s))                      // 6 bytes\nfmt.Println(utf8.RuneCountInString(s))   // 5 runes\nrunes := []rune(s)\nfmt.Println(len(runes))                  // 5',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Range over a string when you need characters; index into it when you need raw bytes.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "fill-blank",
        prompt: "A rune is an alias for the type ______.",
        answer: "int32",
        explanation: "rune == int32 and represents a Unicode code point.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Ranging over a string yields…",
        options: ["bytes", "runes (code points)", "words", "lines"],
        answer: 1,
        explanation: "for-range over a string decodes UTF-8 into runes.",
      },
      {
        id: "q3",
        type: "code-prediction",
        prompt: "What does len([]rune(\"héllo\")) return?",
        code: 'fmt.Println(len([]rune("héllo")))',
        options: ["5", "6", "4", "error"],
        answer: 0,
        explanation: "Converting to []rune counts characters → 5.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Which counts characters in a string?",
        options: [
          "len(s)",
          "utf8.RuneCountInString(s)",
          "cap(s)",
          "size(s)",
        ],
        answer: 1,
        explanation: "len counts bytes; RuneCountInString counts runes.",
      },
    ],
    challenge: {
      id: "ch-runes",
      title: "Reverse a String",
      difficulty: "intermediate",
      description:
        'Reverse the string "Gophér" by runes (so accents stay intact) and print the result.',
      exampleInput: '"Gophér"',
      exampleOutput: "réhpoG",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    s := "Gophér"\n    // reverse by runes\n}',
      hints: [
        "Convert to []rune first to handle multibyte characters.",
        "Swap from both ends toward the middle.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    s := "Gophér"\n    r := []rune(s)\n    for i, j := 0, len(r)-1; i < j; i, j = i+1, j-1 {\n        r[i], r[j] = r[j], r[i]\n    }\n    fmt.Println(string(r))\n}',
      solutionExplanation:
        "Converting to []rune lets us reverse whole characters. We swap symmetric positions until the pointers meet.",
      xp: 110,
    },
  },
];
