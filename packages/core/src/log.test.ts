/* eslint-disable no-console */

import type { Consumer, Sink } from "@lazy-promise/core";
import {
  box,
  ErrorBox,
  inMicrotask,
  LazyPromise,
  rejecting,
} from "@lazy-promise/core";
import { afterEach, expect, test, vi } from "vitest";

const logContents: unknown[] = [];

const readLog = () => {
  try {
    return [...logContents];
  } finally {
    logContents.length = 0;
  }
};

const logConsumer: Consumer<any> = {
  resolve: (value) => {
    console.log("handleValue", value);
  },
  reject: (error) => {
    console.log("handleError", error);
  },
};

afterEach(() => {
  vi.restoreAllMocks();
  try {
    if (logContents.length) {
      throw new Error("Log expected to be empty at the end of each test.");
    }
  } finally {
    logContents.length = 0;
  }
});

test("base case", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  new LazyPromise<number, "dep">((sink, dep) => {
    console.log("subscribing", dep);
    sink.resolve(1);
  })
    .log("base case")
    .subscribe(logConsumer, "dep");
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[base case] [1] [subscribe] dep",
      "· subscribing dep",
      "· [base case] [1] [resolve] 1",
      "· · handleValue 1",
    ]
  `);
});

test("rejection", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  rejecting(1).log("rejection case").subscribe(logConsumer);
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[rejection case] [1] [subscribe] undefined",
      "· [rejection case] [1] [reject] 1",
      "· · handleError 1",
    ]
  `);
});

test("resolve with a boxed error", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  box(new ErrorBox(1)).log("boxed error case").subscribe<1>(logConsumer);
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[boxed error case] [1] [subscribe] undefined",
      "· [boxed error case] [1] [resolve] [boxed error] 1",
      "· · handleValue [object Object]",
    ]
  `);
});

test("unsubscribe", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  new LazyPromise<never>(() => () => {
    console.log("unsubscribing");
  })
    .log("unsubscribe case")
    .subscribe()
    .dispose();
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[unsubscribe case] [1] [subscribe] undefined",
      "[unsubscribe case] [1] [unsubscribe]",
      "· unsubscribing",
    ]
  `);
});

test("unsubscribe (no teardown function)", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  new LazyPromise<never>(() => {
    console.log("subscribing");
  })
    .log("unsubscribe (no teardown function) case")
    .subscribe();
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[unsubscribe (no teardown function) case] [1] [subscribe] undefined",
      "· subscribing",
    ]
  `);
});

test("resolve with a LazyPromise", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );
  const inner = new LazyPromise<number>((sink) => {
    console.log("producing inner");
    sink.resolve(1);
  }).log("inner of flatten");

  new LazyPromise<number>((sink) => {
    sink.resolve(inner);
    return () => {
      console.log("tearing down outer");
    };
  })
    .log("outer sync")
    .subscribe(logConsumer);
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[outer sync] [1] [subscribe] undefined",
      "· [outer sync] [1] [flatten]",
      "· · tearing down outer",
      "· · [inner of flatten] [1] [subscribe] undefined",
      "· · · producing inner",
      "· · · [inner of flatten] [1] [resolve] 1",
      "· · · · [outer sync] [1] [resolve] 1",
      "· · · · · handleValue 1",
    ]
  `);

  let sinkAsync: Sink<number>;
  new LazyPromise<number>((sink) => {
    sinkAsync = sink;
    return () => {
      console.log("tearing down outer");
    };
  })
    .log("outer async")
    .subscribe(logConsumer);
  readLog();
  sinkAsync!.resolve(inner);
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[outer async] [1] [flatten]",
      "· tearing down outer",
      "· [inner of flatten] [2] [subscribe] undefined",
      "· · producing inner",
      "· · [inner of flatten] [2] [resolve] 1",
      "· · · [outer async] [1] [resolve] 1",
      "· · · · handleValue 1",
    ]
  `);
});

test("counter", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  const getPromise = () => box(1).log("counter case");
  getPromise().subscribe();
  getPromise().subscribe();
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[counter case] [1] [subscribe] undefined",
      "· [counter case] [1] [resolve] 1",
      "[counter case] [2] [subscribe] undefined",
      "· [counter case] [2] [resolve] 1",
    ]
  `);
});

test("counter is bumped on each subscription of the same LazyPromise", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  const sinks: Sink<number>[] = [];
  const lazyPromise = new LazyPromise<number>((sink) => {
    sinks.push(sink);
  }).log("shared");
  lazyPromise.subscribe(logConsumer);
  lazyPromise.subscribe(logConsumer);
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[shared] [1] [subscribe] undefined",
      "[shared] [2] [subscribe] undefined",
    ]
  `);
  sinks[1]!.resolve(2);
  sinks[0]!.resolve(1);
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[shared] [2] [resolve] 2",
      "· handleValue 2",
      "[shared] [1] [resolve] 1",
      "· handleValue 1",
    ]
  `);
});

test("no label", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  const getPromise = () => box(1).log();
  getPromise().subscribe();
  getPromise().subscribe();
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[1] [subscribe] undefined",
      "· [1] [resolve] 1",
      "[2] [subscribe] undefined",
      "· [2] [resolve] 1",
    ]
  `);
});

test("number as label", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  const getPromise = () => box(1).log(42);
  getPromise().subscribe();
  getPromise().subscribe();
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[42] [1] [subscribe] undefined",
      "· [42] [1] [resolve] 1",
      "[42] [2] [subscribe] undefined",
      "· [42] [2] [resolve] 1",
    ]
  `);
});

test("patched console.log", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  box()
    .log("label")
    .subscribe({
      resolve: () => {
        console.log("a", "b");
        console.log(1, "a");
        console.log();
      },
    });

  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[label] [1] [subscribe] undefined",
      "· [label] [1] [resolve] undefined",
      "· · a b",
      "· · 1 a",
      "· ·",
    ]
  `);
});

test("more than 10 dots are abbreviated", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  const nest = (remaining: number): LazyPromise<string> =>
    box(remaining)
      .log("nest")
      .map(() => (remaining === 0 ? "value" : nest(remaining - 1)));
  nest(5).subscribe({
    resolve: () => {
      console.log("handleValue");
      console.log(1);
    },
  });

  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[nest] [1] [subscribe] undefined",
      "· [nest] [1] [resolve] 5",
      "· · [nest] [2] [subscribe] undefined",
      "· · · [nest] [2] [resolve] 4",
      "· · · · [nest] [3] [subscribe] undefined",
      "· · · · · [nest] [3] [resolve] 3",
      "· · · · · · [nest] [4] [subscribe] undefined",
      "· · · · · · · [nest] [4] [resolve] 2",
      "· · · · · · · · [nest] [5] [subscribe] undefined",
      "· · · · · · · · · [nest] [5] [resolve] 1",
      "· · · · · · · · · · [nest] [6] [subscribe] undefined",
      "· * 11 [nest] [6] [resolve] 0",
      "· * 12 handleValue",
      "· * 12 1",
    ]
  `);
});

test("downstream is nested under upstream resolve", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  box(1)
    .log("outer")
    .map(() => box(2).log("inner"))
    .subscribe();

  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[outer] [1] [subscribe] undefined",
      "· [outer] [1] [resolve] 1",
      "· · [inner] [1] [subscribe] undefined",
      "· · · [inner] [1] [resolve] 2",
    ]
  `);
});

test("downstream is nested under upstream reject", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  rejecting(1)
    .log("upstream")
    .map(() => 2)
    .subscribe(logConsumer);

  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[upstream] [1] [subscribe] undefined",
      "· [upstream] [1] [reject] 1",
      "· · handleError 1",
    ]
  `);
});

test("producer resolving with a LazyPromise", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  new LazyPromise<number>((sink) => {
    sink.resolve(box(2).log("flatten inner"));
  })
    .log("flatten outer")
    .subscribe(logConsumer);

  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[flatten outer] [1] [subscribe] undefined",
      "· [flatten outer] [1] [flatten]",
      "· · [flatten inner] [1] [subscribe] undefined",
      "· · · [flatten inner] [1] [resolve] 2",
      "· · · · [flatten outer] [1] [resolve] 2",
      "· · · · · handleValue 2",
    ]
  `);
});

test("inject", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  new LazyPromise<number, number>((sink, dep) => {
    sink.resolve(dep * 2);
  })
    .log("source")
    .inject((dep: number) => dep + 1)
    .log("injected")
    .subscribe(logConsumer, 1);

  // To avoid growing stack depth and for better perf, .inject uses flattening
  // instead of a new subscription, but this is an internal implementation
  // detail that does not affect the log.
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[injected] [1] [subscribe] 1",
      "· [source] [1] [subscribe] 2",
      "· · [source] [1] [resolve] 4",
      "· · · [injected] [1] [resolve] 4",
      "· · · · handleValue 4",
    ]
  `);
});

test("dots reset at an async boundary", async () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );

  inMicrotask()
    .log("microtask outer")
    .map(() => box(2).log("microtask inner"))
    .subscribe(logConsumer);

  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[microtask outer] [1] [subscribe] undefined",
    ]
  `);
  await Promise.resolve();
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[microtask outer] [1] [resolve] undefined",
      "· [microtask inner] [1] [subscribe] undefined",
      "· · [microtask inner] [1] [resolve] 2",
      "· · · handleValue 2",
    ]
  `);
});

test("log called twice on the same LazyPromise", () => {
  vi.spyOn(console, "log").mockImplementation((...args) =>
    logContents.push(args.map(String).join(" ")),
  );
  const unhandledErrors: unknown[] = [];
  vi.spyOn(Promise, "reject").mockImplementation((error) => {
    unhandledErrors.push(error);
    return new Promise<never>(() => {});
  });
  const getErrorMessage = () => {
    expect(unhandledErrors.length).toBe(1);
    return (unhandledErrors.pop() as Error).message;
  };

  const labeled = box(1).log("a");
  expect(labeled.log("b")).toBe(labeled);
  expect(getErrorMessage()).toMatchInlineSnapshot(
    `"The .log(...) call (label "b") was ignored because the LazyPromise is already being logged (label "a")."`,
  );
  expect(labeled.log("a")).toBe(labeled);
  expect(getErrorMessage()).toMatchInlineSnapshot(
    `"The .log(...) call (label "a") was ignored because the LazyPromise is already being logged (same label)."`,
  );
  expect(labeled.log()).toBe(labeled);
  expect(getErrorMessage()).toMatchInlineSnapshot(
    `"The .log(...) call (no label) was ignored because the LazyPromise is already being logged (label "a")."`,
  );
  labeled.subscribe();
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[a] [1] [subscribe] undefined",
      "· [a] [1] [resolve] 1",
    ]
  `);

  const unlabeled = box(1).log();
  expect(unlabeled.log(2)).toBe(unlabeled);
  expect(getErrorMessage()).toMatchInlineSnapshot(
    `"The .log(...) call (label 2) was ignored because the LazyPromise is already being logged (no label)."`,
  );
  expect(unlabeled.log()).toBe(unlabeled);
  expect(getErrorMessage()).toMatchInlineSnapshot(
    `"The .log(...) call (no label) was ignored because the LazyPromise is already being logged (also no label)."`,
  );
  unlabeled.subscribe();
  expect(readLog()).toMatchInlineSnapshot(`
    [
      "[3] [subscribe] undefined",
      "· [3] [resolve] 1",
    ]
  `);
});

/* eslint-enable no-console */
