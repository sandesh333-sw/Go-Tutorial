import type { Lesson } from "@/types";

export const projectsLessons: Lesson[] = [
  {
    id: "proj-cli",
    slug: "cli-app",
    moduleId: "projects",
    title: "Project: CLI App",
    summary: "Build a command-line tool that parses flags and arguments.",
    difficulty: "advanced",
    estimatedMinutes: 15,
    xp: 150,
    theory: [
      {
        kind: "paragraph",
        text: "Go is excellent for CLI tools — they compile to a single static binary. The standard flag package parses command-line flags; os.Args holds raw arguments.",
      },
      {
        kind: "code",
        code: 'package main\n\nimport (\n    "flag"\n    "fmt"\n    "strings"\n)\n\nfunc main() {\n    name := flag.String("name", "World", "name to greet")\n    shout := flag.Bool("shout", false, "uppercase output")\n    flag.Parse()\n\n    msg := fmt.Sprintf("Hello, %s!", *name)\n    if *shout {\n        msg = strings.ToUpper(msg)\n    }\n    fmt.Println(msg)\n}',
      },
      {
        kind: "code",
        code: "$ go run main.go -name Ada -shout\nHELLO, ADA!",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "flag returns pointers, so dereference with *name. For richer CLIs, the community favors libraries like cobra, but the standard flag package handles most needs.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Which standard package parses command-line flags?",
        options: ["os", "flag", "args", "cli"],
        answer: 1,
        explanation: "The flag package defines and parses flags.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "flag.String returns…",
        options: ["a string", "a *string (pointer)", "an error", "a slice"],
        answer: 1,
        explanation: "Flag functions return pointers; you read *name after Parse.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "After defining flags, you must call flag.______() to populate them. (one word)",
        answer: "Parse",
        explanation: "flag.Parse() processes the command line.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Why are Go CLIs easy to distribute?",
        options: [
          "They need a runtime installed",
          "They compile to a single static binary",
          "They are interpreted",
          "They require Docker",
        ],
        answer: 1,
        explanation: "A single self-contained binary is trivial to ship.",
      },
    ],
    challenge: {
      id: "ch-cli",
      title: "Greeting Flag",
      difficulty: "advanced",
      description:
        'Write a program with a -name flag (default "World") that prints "Hello, <name>!". Show the code for default behavior printing Hello, World!.',
      exampleInput: "(no flags)",
      exampleOutput: "Hello, World!",
      starterCode:
        'package main\n\nimport (\n    "flag"\n    "fmt"\n)\n\nfunc main() {\n    // define -name flag, parse, print greeting\n}',
      hints: [
        'flag.String("name", "World", "...") returns a *string.',
        "Dereference with *name in the Printf.",
      ],
      solution:
        'package main\n\nimport (\n    "flag"\n    "fmt"\n)\n\nfunc main() {\n    name := flag.String("name", "World", "name to greet")\n    flag.Parse()\n    fmt.Printf("Hello, %s!\\n", *name)\n}',
      solutionExplanation:
        "We define a string flag with a default, parse the command line, and print the greeting using the dereferenced pointer.",
      xp: 150,
    },
  },
  {
    id: "proj-rest",
    slug: "rest-api",
    moduleId: "projects",
    title: "Project: REST API",
    summary: "Serve JSON over HTTP with net/http.",
    difficulty: "advanced",
    estimatedMinutes: 16,
    xp: 160,
    theory: [
      {
        kind: "paragraph",
        text: "The standard net/http package is a production-grade HTTP server. Combined with encoding/json, you can build a REST API with zero external dependencies.",
      },
      {
        kind: "code",
        code: 'package main\n\nimport (\n    "encoding/json"\n    "net/http"\n)\n\ntype Task struct {\n    ID    int    `json:"id"`\n    Title string `json:"title"`\n}\n\nfunc tasksHandler(w http.ResponseWriter, r *http.Request) {\n    tasks := []Task{{1, "Learn Go"}, {2, "Build API"}}\n    w.Header().Set("Content-Type", "application/json")\n    json.NewEncoder(w).Encode(tasks)\n}\n\nfunc main() {\n    http.HandleFunc("/tasks", tasksHandler)\n    http.ListenAndServe(":8080", nil)\n}',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Since Go 1.22, the standard mux supports method+path patterns like \"GET /tasks/{id}\", reducing the need for third-party routers.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "Which package serves HTTP in the standard library?",
        options: ["net/http", "http/server", "web", "gin"],
        answer: 0,
        explanation: "net/http is the built-in HTTP package.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Which package encodes structs to JSON?",
        options: ["encoding/json", "json/encode", "fmt", "strconv"],
        answer: 0,
        explanation: "encoding/json (Marshal / Encoder) handles JSON.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "A handler's signature is func(w http.ResponseWriter, r *http.______).",
        answer: "Request",
        explanation: "Handlers receive a ResponseWriter and *http.Request.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Which starts the server listening on a port?",
        options: [
          "http.Serve()",
          "http.ListenAndServe(\":8080\", nil)",
          "http.Start()",
          "server.Run()",
        ],
        answer: 1,
        explanation: "ListenAndServe binds the address and serves requests.",
      },
    ],
  },
  {
    id: "proj-downloader",
    slug: "concurrent-downloader",
    moduleId: "projects",
    title: "Project: Concurrent Downloader",
    summary: "Fetch many URLs in parallel with goroutines and WaitGroups.",
    difficulty: "advanced",
    estimatedMinutes: 15,
    xp: 160,
    theory: [
      {
        kind: "paragraph",
        text: "A concurrent downloader fetches multiple resources at once. Each download runs in its own goroutine; a WaitGroup waits for them all, and a channel collects results.",
      },
      {
        kind: "code",
        code: 'func download(url string, wg *sync.WaitGroup, results chan<- string) {\n    defer wg.Done()\n    resp, err := http.Get(url)\n    if err != nil {\n        results <- fmt.Sprintf("%s: error", url)\n        return\n    }\n    defer resp.Body.Close()\n    results <- fmt.Sprintf("%s: %d", url, resp.StatusCode)\n}\n\nfunc main() {\n    urls := []string{"https://go.dev", "https://example.com"}\n    var wg sync.WaitGroup\n    results := make(chan string, len(urls))\n    for _, u := range urls {\n        wg.Add(1)\n        go download(u, &wg, results)\n    }\n    wg.Wait()\n    close(results)\n    for r := range results {\n        fmt.Println(r)\n    }\n}',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Always close response bodies (defer resp.Body.Close()) to avoid leaking connections. For very large URL lists, bound concurrency with a worker pool or a semaphore channel.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What waits for all download goroutines to finish?",
        options: ["a mutex", "a sync.WaitGroup", "time.Sleep", "a for loop"],
        answer: 1,
        explanation: "WaitGroup.Wait blocks until all Done calls happen.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Why defer resp.Body.Close()?",
        options: [
          "To speed up the request",
          "To avoid leaking connections",
          "It's required syntax",
          "To parse JSON",
        ],
        answer: 1,
        explanation: "Unclosed bodies leak network resources.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "Results from each goroutine are collected via a ______. (one word)",
        answer: "channel",
        explanation: "A buffered channel safely gathers results.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "To limit how many downloads run at once, use…",
        options: [
          "more memory",
          "a worker pool or semaphore channel",
          "a global variable",
          "recursion",
        ],
        answer: 1,
        explanation: "Bounding concurrency prevents overwhelming the network/host.",
      },
    ],
  },
  {
    id: "proj-shortener",
    slug: "url-shortener",
    moduleId: "projects",
    title: "Project: URL Shortener",
    summary: "Map short codes to URLs with an HTTP service and a map.",
    difficulty: "advanced",
    estimatedMinutes: 16,
    xp: 170,
    theory: [
      {
        kind: "paragraph",
        text: "A URL shortener stores a mapping from short codes to long URLs and redirects on lookup. A map guarded by a mutex is enough for an in-memory version.",
      },
      {
        kind: "code",
        code: 'type Store struct {\n    mu    sync.RWMutex\n    links map[string]string\n}\n\nfunc (s *Store) Save(code, url string) {\n    s.mu.Lock()\n    defer s.mu.Unlock()\n    s.links[code] = url\n}\n\nfunc (s *Store) Get(code string) (string, bool) {\n    s.mu.RLock()\n    defer s.mu.RUnlock()\n    url, ok := s.links[code]\n    return url, ok\n}',
      },
      {
        kind: "code",
        code: 'func (s *Store) redirect(w http.ResponseWriter, r *http.Request) {\n    code := r.PathValue("code")\n    if url, ok := s.Get(code); ok {\n        http.Redirect(w, r, url, http.StatusFound)\n        return\n    }\n    http.NotFound(w, r)\n}',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Use an RWMutex so concurrent reads (redirects) don't block each other. http.Redirect with StatusFound (302) performs the redirect.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What data structure naturally maps codes to URLs?",
        options: ["a slice", "a map", "a channel", "an array"],
        answer: 1,
        explanation: "A map[string]string maps short codes to URLs.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "Why use a sync.RWMutex for the store?",
        options: [
          "It's faster to write",
          "It allows concurrent reads with exclusive writes",
          "Maps require it",
          "It saves memory",
        ],
        answer: 1,
        explanation: "RWMutex lets many redirects read concurrently.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "http.______ sends the client to another URL. (one word, the function)",
        answer: "Redirect",
        explanation: "http.Redirect issues an HTTP redirect.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Which status code is a temporary redirect (Found)?",
        options: ["200", "301", "302", "404"],
        answer: 2,
        explanation: "302 Found is StatusFound, a temporary redirect.",
      },
    ],
  },
  {
    id: "proj-chat",
    slug: "chat-server",
    moduleId: "projects",
    title: "Project: Chat Server",
    summary: "Broadcast messages to many clients using channels.",
    difficulty: "advanced",
    estimatedMinutes: 18,
    xp: 180,
    theory: [
      {
        kind: "paragraph",
        text: "A chat server manages many connected clients and broadcasts each message to all of them. A central hub goroutine owns the client set and uses channels to register, unregister, and broadcast — avoiding shared-memory locks.",
      },
      {
        kind: "code",
        code: "type Hub struct {\n    clients    map[chan string]bool\n    register   chan chan string\n    unregister chan chan string\n    broadcast  chan string\n}\n\nfunc (h *Hub) Run() {\n    for {\n        select {\n        case c := <-h.register:\n            h.clients[c] = true\n        case c := <-h.unregister:\n            delete(h.clients, c)\n            close(c)\n        case msg := <-h.broadcast:\n            for c := range h.clients {\n                c <- msg\n            }\n        }\n    }\n}",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Letting one goroutine own the shared state and serializing access through channels is a classic Go pattern: 'share memory by communicating.'",
      },
      {
        kind: "diagram",
        title: "Hub message flow",
        rows: [
          "client connects   → register channel  → added to set",
          "client sends msg  → broadcast channel → fan-out to all",
          "client disconnects→ unregister channel→ removed from set",
        ],
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "How does the hub avoid locks on the client set?",
        options: [
          "It uses a mutex anyway",
          "A single goroutine owns the set; access goes through channels",
          "It uses global variables",
          "It doesn't share state",
        ],
        answer: 1,
        explanation: "Serializing access via channels removes the need for locks.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "What does the broadcast case do?",
        options: [
          "Closes all clients",
          "Sends the message to every client channel",
          "Registers a client",
          "Logs the message",
        ],
        answer: 1,
        explanation: "It fans the message out to all connected clients.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "The Go proverb: share memory by ______. (one word)",
        answer: "communicating",
        explanation: "'Share memory by communicating' via channels.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Which construct lets the hub wait on register/unregister/broadcast at once?",
        options: ["a for loop", "select", "a mutex", "WaitGroup"],
        answer: 1,
        explanation: "select multiplexes the three channels in one loop.",
      },
    ],
  },
];
