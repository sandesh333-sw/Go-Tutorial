import type { Lesson } from "@/types";

export const concurrencyLessons: Lesson[] = [
  {
    id: "con-goroutines",
    slug: "goroutines",
    moduleId: "concurrency",
    title: "Goroutines",
    summary: "Lightweight concurrent functions started with the go keyword.",
    difficulty: "advanced",
    estimatedMinutes: 11,
    xp: 110,
    theory: [
      {
        kind: "paragraph",
        text: "A goroutine is a lightweight thread managed by the Go runtime. Start one by putting the go keyword before a function call. Goroutines are cheap — you can run thousands.",
      },
      {
        kind: "code",
        code: 'func say(s string) { fmt.Println(s) }\n\nfunc main() {\n    go say("world") // runs concurrently\n    say("hello")\n    time.Sleep(time.Millisecond) // give the goroutine time\n}',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "When main() returns, the program exits immediately — even if goroutines are still running. You need synchronization (channels or WaitGroups) to wait for them, not Sleep.",
      },
      {
        kind: "diagram",
        title: "Goroutines vs OS threads",
        rows: [
          "Goroutine → ~2KB initial stack, grows as needed",
          "OS thread → ~1MB stack, expensive to create",
          "The runtime multiplexes many goroutines onto few threads",
        ],
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "fill-blank",
        prompt: "You start a goroutine with the ______ keyword.",
        answer: "go",
        explanation: "go f() runs f concurrently.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "What happens to running goroutines when main returns?",
        options: [
          "They keep running",
          "The program exits, abandoning them",
          "They are paused",
          "They restart",
        ],
        answer: 1,
        explanation: "Program exit kills all remaining goroutines.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Compared to OS threads, goroutines are…",
        options: ["heavier", "much lighter weight", "the same", "always slower"],
        answer: 1,
        explanation: "Goroutines start with tiny stacks and are very cheap.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "The proper way to wait for goroutines is…",
        options: [
          "time.Sleep",
          "channels or sync.WaitGroup",
          "a global flag",
          "a for loop",
        ],
        answer: 1,
        explanation: "Use real synchronization, not Sleep.",
      },
    ],
  },
  {
    id: "con-channels",
    slug: "channels",
    moduleId: "concurrency",
    title: "Channels",
    summary: "Communicate between goroutines by passing values.",
    difficulty: "advanced",
    estimatedMinutes: 12,
    xp: 120,
    theory: [
      {
        kind: "paragraph",
        text: "Channels are typed conduits that let goroutines communicate. 'Do not communicate by sharing memory; share memory by communicating.' Send with ch <- v and receive with v := <-ch.",
      },
      {
        kind: "code",
        code: 'ch := make(chan int)\n\ngo func() {\n    ch <- 42 // send\n}()\n\nv := <-ch // receive (blocks until a value arrives)\nfmt.Println(v) // 42',
      },
      {
        kind: "heading",
        text: "Closing and ranging",
      },
      {
        kind: "paragraph",
        text: "Close a channel to signal no more values. Ranging over a channel receives until it's closed.",
      },
      {
        kind: "code",
        code: "ch := make(chan int)\ngo func() {\n    for i := 0; i < 3; i++ { ch <- i }\n    close(ch)\n}()\nfor v := range ch {\n    fmt.Println(v) // 0, 1, 2\n}",
      },
      {
        kind: "callout",
        tone: "warning",
        text: "An unbuffered channel send blocks until another goroutine receives. Sending on a closed channel panics; receiving from a closed channel returns the zero value immediately.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "fill-blank",
        prompt: "Send a value v into channel ch with: ch ____ v",
        answer: "<-",
        explanation: "ch <- v sends; <-ch receives.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "An unbuffered channel send blocks until…",
        options: [
          "the buffer fills",
          "another goroutine receives",
          "1 second passes",
          "never blocks",
        ],
        answer: 1,
        explanation: "Unbuffered sends and receives rendezvous.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Sending on a closed channel…",
        options: ["is ignored", "panics", "blocks forever", "reopens it"],
        answer: 1,
        explanation: "It causes a runtime panic.",
      },
      {
        id: "q4",
        type: "code-prediction",
        prompt: "What does ranging over a closed channel of [0,1,2] print?",
        code: "for v := range ch { fmt.Print(v) }",
        options: ["012", "210", "0", "infinite loop"],
        answer: 0,
        explanation: "range receives all buffered values then stops at close: 012.",
      },
    ],
    challenge: {
      id: "ch-channels",
      title: "Sum via Channel",
      difficulty: "advanced",
      description:
        "Start a goroutine that computes the sum of []int{1,2,3,4,5} and sends it on a channel. Receive and print the sum in main.",
      exampleInput: "[1 2 3 4 5]",
      exampleOutput: "15",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    nums := []int{1, 2, 3, 4, 5}\n    ch := make(chan int)\n    // start goroutine, receive, print\n}',
      hints: [
        "Inside the goroutine, sum the slice then send on ch.",
        "Receive with <-ch in main.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    nums := []int{1, 2, 3, 4, 5}\n    ch := make(chan int)\n    go func() {\n        sum := 0\n        for _, n := range nums {\n            sum += n\n        }\n        ch <- sum\n    }()\n    fmt.Println(<-ch)\n}',
      solutionExplanation:
        "The goroutine sums the slice and sends the result; main blocks on <-ch until the value arrives, then prints 15.",
      xp: 130,
    },
  },
  {
    id: "con-buffered",
    slug: "buffered-channels",
    moduleId: "concurrency",
    title: "Buffered Channels",
    summary: "Channels with capacity that decouple senders and receivers.",
    difficulty: "advanced",
    estimatedMinutes: 9,
    xp: 100,
    theory: [
      {
        kind: "paragraph",
        text: "A buffered channel holds a fixed number of values. Sends only block when the buffer is full; receives only block when it's empty.",
      },
      {
        kind: "code",
        code: 'ch := make(chan int, 2) // capacity 2\nch <- 1 // does not block\nch <- 2 // does not block\n// ch <- 3 // would block: buffer full\nfmt.Println(<-ch, <-ch) // 1 2',
      },
      {
        kind: "callout",
        tone: "info",
        text: "len(ch) reports how many values are currently buffered; cap(ch) reports the buffer size.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "code-prediction",
        prompt: "How do you make a buffered channel with capacity 3?",
        code: "// make a buffered int channel of size 3",
        options: [
          "make(chan int)",
          "make(chan int, 3)",
          "make(chan, 3 int)",
          "buffer(chan int, 3)",
        ],
        answer: 1,
        explanation: "The second argument to make is the buffer capacity.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "A buffered channel send blocks only when…",
        options: ["always", "the buffer is full", "the buffer is empty", "never"],
        answer: 1,
        explanation: "Sends block when there is no room in the buffer.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt: "______(ch) returns the channel's buffer capacity. (one word)",
        answer: "cap",
        explanation: "cap(ch) is the buffer size; len(ch) is the current count.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Receiving from an empty buffered channel…",
        options: ["returns zero immediately", "blocks until a value arrives", "panics", "errors"],
        answer: 1,
        explanation: "Receives block when the buffer is empty (unless closed).",
      },
    ],
  },
  {
    id: "con-select",
    slug: "select",
    moduleId: "concurrency",
    title: "Select",
    summary: "Wait on multiple channel operations at once.",
    difficulty: "advanced",
    estimatedMinutes: 10,
    xp: 110,
    theory: [
      {
        kind: "paragraph",
        text: "select lets a goroutine wait on multiple channel operations. It blocks until one case can proceed; if several are ready, it picks one at random.",
      },
      {
        kind: "code",
        code: 'select {\ncase v := <-ch1:\n    fmt.Println("from ch1:", v)\ncase ch2 <- 10:\n    fmt.Println("sent to ch2")\ncase <-time.After(time.Second):\n    fmt.Println("timeout")\n}',
      },
      {
        kind: "heading",
        text: "Non-blocking with default",
      },
      {
        kind: "code",
        code: 'select {\ncase v := <-ch:\n    fmt.Println(v)\ndefault:\n    fmt.Println("nothing ready")\n}',
      },
      {
        kind: "callout",
        tone: "tip",
        text: "time.After in a select case is the idiomatic way to add timeouts to channel operations.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What does select do when no case is ready and there's no default?",
        options: ["errors", "blocks", "runs all cases", "returns nil"],
        answer: 1,
        explanation: "select blocks until a case can proceed.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "If multiple select cases are ready, Go…",
        options: [
          "runs the first",
          "runs them all",
          "picks one at random",
          "panics",
        ],
        answer: 2,
        explanation: "A ready case is chosen pseudo-randomly.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "Add a ______ case to make a select non-blocking. (one word)",
        answer: "default",
        explanation: "default runs when no other case is ready.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Which adds a timeout to a select?",
        options: ["time.Sleep", "time.After", "time.Now", "time.Tick only"],
        answer: 1,
        explanation: "case <-time.After(d) fires after the duration.",
      },
    ],
  },
  {
    id: "con-workerpools",
    slug: "worker-pools",
    moduleId: "concurrency",
    title: "Worker Pools",
    summary: "Distribute work across a fixed set of goroutines.",
    difficulty: "advanced",
    estimatedMinutes: 12,
    xp: 130,
    theory: [
      {
        kind: "paragraph",
        text: "A worker pool runs a fixed number of goroutines that pull tasks from a jobs channel and push results to a results channel. It bounds concurrency and reuses goroutines.",
      },
      {
        kind: "code",
        code: "func worker(jobs <-chan int, results chan<- int) {\n    for j := range jobs {\n        results <- j * j\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 5)\n    results := make(chan int, 5)\n    for w := 0; w < 3; w++ {\n        go worker(jobs, results)\n    }\n    for j := 1; j <= 5; j++ { jobs <- j }\n    close(jobs)\n    for a := 0; a < 5; a++ { fmt.Println(<-results) }\n}",
      },
      {
        kind: "callout",
        tone: "tip",
        text: "Note the directional channel types: <-chan int (receive-only) and chan<- int (send-only) document and enforce a channel's role.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "A worker pool is used to…",
        options: [
          "run unlimited goroutines",
          "bound concurrency with a fixed set of workers",
          "avoid channels",
          "replace functions",
        ],
        answer: 1,
        explanation: "Pools limit and reuse a fixed number of workers.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        prompt: "What does <-chan int mean as a parameter type?",
        options: [
          "send-only channel",
          "receive-only channel",
          "buffered channel",
          "closed channel",
        ],
        answer: 1,
        explanation: "<-chan T is receive-only; chan<- T is send-only.",
      },
      {
        id: "q3",
        type: "fill-blank",
        prompt:
          "Workers stop their range loop when the jobs channel is ______. (one word)",
        answer: "closed",
        explanation: "Ranging over a closed channel ends after draining it.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "Why close the jobs channel after sending all jobs?",
        options: [
          "To free memory",
          "So workers' range loops terminate",
          "To restart workers",
          "It's optional and pointless",
        ],
        answer: 1,
        explanation: "Closing signals workers there is no more work.",
      },
    ],
    challenge: {
      id: "ch-workerpool",
      title: "Square with Workers",
      difficulty: "advanced",
      description:
        "Using 3 worker goroutines, square the numbers 1..4 and print the total of all squares (order doesn't matter).",
      exampleInput: "1..4 squared",
      exampleOutput: "30",
      starterCode:
        'package main\n\nimport "fmt"\n\nfunc main() {\n    jobs := make(chan int, 4)\n    results := make(chan int, 4)\n    // start 3 workers, feed jobs, sum results\n}',
      hints: [
        "Worker: for j := range jobs { results <- j*j }.",
        "1+4+9+16 = 30.",
      ],
      solution:
        'package main\n\nimport "fmt"\n\nfunc worker(jobs <-chan int, results chan<- int) {\n    for j := range jobs {\n        results <- j * j\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 4)\n    results := make(chan int, 4)\n    for w := 0; w < 3; w++ {\n        go worker(jobs, results)\n    }\n    for j := 1; j <= 4; j++ {\n        jobs <- j\n    }\n    close(jobs)\n    total := 0\n    for i := 0; i < 4; i++ {\n        total += <-results\n    }\n    fmt.Println(total)\n}',
      solutionExplanation:
        "Three workers consume jobs concurrently and emit squares; main sums the four results: 1+4+9+16 = 30.",
      xp: 150,
    },
  },
  {
    id: "con-mutexes",
    slug: "mutexes",
    moduleId: "concurrency",
    title: "Mutexes",
    summary: "Protect shared state from concurrent access with sync.Mutex.",
    difficulty: "advanced",
    estimatedMinutes: 10,
    xp: 110,
    theory: [
      {
        kind: "paragraph",
        text: "When multiple goroutines access shared data, you need mutual exclusion. sync.Mutex provides Lock and Unlock to ensure only one goroutine touches the data at a time.",
      },
      {
        kind: "code",
        code: "type Counter struct {\n    mu sync.Mutex\n    n  int\n}\n\nfunc (c *Counter) Inc() {\n    c.mu.Lock()\n    defer c.mu.Unlock()\n    c.n++\n}",
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Without locking, concurrent c.n++ is a data race — undefined behavior. Run `go test -race` or `go run -race` to detect races.",
      },
      {
        kind: "paragraph",
        text: "sync.RWMutex is an optimization that allows many concurrent readers but only one writer.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "A mutex provides…",
        options: [
          "faster goroutines",
          "mutual exclusion for shared data",
          "channels",
          "memory allocation",
        ],
        answer: 1,
        explanation: "Mutexes ensure exclusive access to shared state.",
      },
      {
        id: "q2",
        type: "fill-blank",
        prompt:
          "Pair Lock() with ______ to release the mutex when the function returns. (the keyword)",
        answer: "defer",
        explanation: "defer c.mu.Unlock() is the safe idiom.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "Which flag detects data races?",
        options: ["-debug", "-race", "-vet", "-sync"],
        answer: 1,
        explanation: "go run/test -race enables the race detector.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "sync.RWMutex allows…",
        options: [
          "one reader at a time",
          "many readers OR one writer",
          "unlimited writers",
          "no readers",
        ],
        answer: 1,
        explanation: "RWMutex permits concurrent reads but exclusive writes.",
      },
    ],
  },
  {
    id: "con-waitgroups",
    slug: "waitgroups",
    moduleId: "concurrency",
    title: "WaitGroups",
    summary: "Wait for a collection of goroutines to finish.",
    difficulty: "advanced",
    estimatedMinutes: 9,
    xp: 110,
    theory: [
      {
        kind: "paragraph",
        text: "sync.WaitGroup waits for a set of goroutines to complete. Add(n) sets the counter, Done() decrements it, and Wait() blocks until it reaches zero.",
      },
      {
        kind: "code",
        code: 'var wg sync.WaitGroup\nfor i := 0; i < 3; i++ {\n    wg.Add(1)\n    go func(id int) {\n        defer wg.Done()\n        fmt.Println("worker", id)\n    }(i)\n}\nwg.Wait()\nfmt.Println("all done")',
      },
      {
        kind: "callout",
        tone: "warning",
        text: "Call wg.Add before starting the goroutine, and always wg.Done (usually with defer) inside it. Passing the loop variable as an argument avoids capture bugs in older Go versions.",
      },
    ],
    quiz: [
      {
        id: "q1",
        type: "multiple-choice",
        prompt: "What does wg.Wait() do?",
        options: [
          "Starts goroutines",
          "Blocks until the counter is zero",
          "Adds to the counter",
          "Sleeps one second",
        ],
        answer: 1,
        explanation: "Wait blocks until all goroutines have called Done.",
      },
      {
        id: "q2",
        type: "fill-blank",
        prompt:
          "Each goroutine should call wg.______() when it finishes. (one word)",
        answer: "Done",
        explanation: "Done decrements the WaitGroup counter.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        prompt: "When should you call wg.Add(1)?",
        options: [
          "Inside the goroutine",
          "Before starting the goroutine",
          "After Wait()",
          "Never",
        ],
        answer: 1,
        explanation: "Add before launching to avoid a race with Wait.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        prompt: "The idiomatic way to call Done is…",
        options: ["manually at the end", "defer wg.Done()", "in main", "via a channel"],
        answer: 1,
        explanation: "defer wg.Done() guarantees it runs even on early return.",
      },
    ],
    challenge: {
      id: "ch-waitgroup",
      title: "Wait for Workers",
      difficulty: "advanced",
      description:
        'Launch 5 goroutines, each printing "done" (any order). Use a WaitGroup so main prints "finished" only after all 5 complete.',
      exampleInput: "5 goroutines",
      exampleOutput: "finished",
      starterCode:
        'package main\n\nimport (\n    "fmt"\n    "sync"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    // launch 5 goroutines, wait, then print finished\n    fmt.Println("finished")\n}',
      hints: [
        "wg.Add(1) before each goroutine.",
        "defer wg.Done() inside each; wg.Wait() before the final print.",
      ],
      solution:
        'package main\n\nimport (\n    "fmt"\n    "sync"\n)\n\nfunc main() {\n    var wg sync.WaitGroup\n    for i := 0; i < 5; i++ {\n        wg.Add(1)\n        go func() {\n            defer wg.Done()\n            fmt.Println("done")\n        }()\n    }\n    wg.Wait()\n    fmt.Println("finished")\n}',
      solutionExplanation:
        "Each goroutine signals completion with Done; wg.Wait blocks until the counter hits zero, guaranteeing 'finished' prints last.",
      xp: 140,
    },
  },
];
