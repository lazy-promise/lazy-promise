# Changelog

## [@lazy-promise/core@0.0.49](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.49)

- A tracing `Span`'s methods are now called in the async context of `subscribe`.

## [@lazy-promise/core@0.0.48](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.48)

- Make the `inject` optimization from the previous release invisible to tracers since this is an internal implementation detail.

- Related to above, `Tracer.subscribe` no longer receives the subscription as its second argument.

## [@lazy-promise/core@0.0.47](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.47)

- Avoid stack depth growth when `inject` is used recursively.

## [@lazy-promise/core@0.0.46](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.46)

- Log unpacked boxed errors instead of `ErrorBox` objects.

## [@lazy-promise/core@0.0.45](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.45)

- Fix `all`/`any` type signature to correctly handle readonly tuples.

## [@lazy-promise/core@0.0.44](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.44)

- Cancellation now runs `finally`.

- `@lazy-promise/interop` package.

- `Subscription` and `Tracing` implement `[Symbol.dispose]`, a producer may return a `Disposable`.

## [@lazy-promise/core@0.0.43](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.43)

- `log` method now disambiguates between subscriptions to the same lazy promise.

## [@lazy-promise/core@0.0.42](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.42)

- Helper type `NotAnErrorBox`.

- Types require TypeScript 5.4 or later (`NoInfer`).

## [@lazy-promise/core@0.0.41](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.41)

- A minor type refactor.

## [@lazy-promise/core@0.0.40](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.40)

- `log` becomes a method.

- Improvements to `trace` API.

- New operators `defer`, `allKeyed`, `anyKeyed`.

## [@lazy-promise/core@0.0.39](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.39)

- Call teardown logic before settling.

- New `trace` method of a LazyPromise.

- `log` utility no longer changes the identity of the LazyPromise.

- Support for AsyncLocalStorage.

- Supported Node versions are now `^20.16.0 || >=22.3.0`.

## [@lazy-promise/core@0.0.38](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.38)

- Revert previous change.

- In `all`, `any` and `race`, dispose before emitting.

## [@lazy-promise/core@0.0.37](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.37)

- Drop support for Node < 22.

## [@lazy-promise/core@0.0.36](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.36)

- Update the type of `toEager` so it correctly handles dependencies and no longer has WhitelistedError param.

## [@lazy-promise/core@0.0.35](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.35)

- A minor perf optimization in `all`/`any`/`race`.

## [@lazy-promise/core@0.0.34](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.34)

- Fix the `log` utility so that it supports dependency injection.

## [@lazy-promise/core@0.0.33](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.33)

- Switch from `Disposable` to `Subscription` and `Job` to not clash with native type.

- For better type safety, limit parameter of `all`/`any`/`race` to a non-LazyPromise Iterable.

- Rename `catchError`, `catchBoxedError` and `finalize` to respectively `catch`, `catchBoxed` and `finally`.

## [@lazy-promise/core@0.0.32](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.32)

- Minor type change to get around an instability in internal type checks.

## [@lazy-promise/core@0.0.31](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.31)

- Minor type change to make sure TS language service shows a resolved type for `fromGen` return value.

## [@lazy-promise/core@0.0.30](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.30)

- Fix .subscribe requiring two arguments when strictNullChecks are off.

## [@lazy-promise/core@0.0.29](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.29)

- Rename `unsubscribe` to `dispose` and have subscriptions typed as `Disposable`s.

- Rename `InnerSubscriber` to `Sink`.

- Rename `Subscriber` to `Consumer`.

- Rename `TypedError` to `ErrorBox`.

- Add type `UnboxError`.

- `toEager` becomes a method rather than a function.

- Add `WhitelistedError` type parameter to `.subscribe` and `.toEager`.

- Generator functions now pass typed errors through.

- Remove `LazyPromiseGenerator` helper type.

- Add support for dependency injection.

## [@lazy-promise/core@0.0.28](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.28)

- Rename `fromGenerator` to `fromGen`.

## [@lazy-promise/core@0.0.27](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.27)

- Minor imports fix.

## [@lazy-promise/core@0.0.26](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.26)

- Make `map`, `catchRejection`, `catchTypedError`, and `finalize` methods instead of functions.

- Limit the number of `pipe` arguments to 1.

- Rename `Flatten` type to `Unbox`.

## [@lazy-promise/core@0.0.25](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.25)

- Revert previous update due to bad ergonomics.

- New utility type `LazyPromiseGenerator`.

## [@lazy-promise/core@0.0.24](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.24)

- `fromEager` and `fromGenerator` now accept respectively a Promise and a Generator in addition to callbacks.

## [@lazy-promise/core@0.0.23](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.23)

- Fix relative imports.

## [@lazy-promise/core@0.0.22](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.22)

- New deferral wrappers `inMessageChannel` and `inScheduled`.

## [@lazy-promise/core@0.0.21](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.21)

- LazyPromise no longer stores and multicasts the result.

- Automatic flattening.

- Typed error channel replaced with TypedError.

- Class-based API.

- Operators other than `log` now use class-based API internally.

- `all` and `any` now optionally accept an object.

- `all`, `any` and `race` can now handle not just promises but also plain values as inputs.

- `rejected` renamed to `rejecting`.

## [@lazy-promise/core@0.0.20](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.20)

- `noopUnsubscribe` removed in favor of undefined unsubscribe handle.

- Better performance for lazy promises that don't settle asynchronously.

## [@lazy-promise/core@0.0.19](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.19)

- Switch from an array to a linked list in LazyPromise internals for better performance.

- Allow `finalize` callback to return a rejecting lazy promise.

- Fix how `fromGenerator` handles try-catch-finally.

## [@lazy-promise/core@0.0.18](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.18)

- Better `fromEager` type inference.

## [@lazy-promise/core@0.0.17](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.17)

- `createLazyPromise(...)` becomes `new LazyPromise(...)`.

- `isLazyPromise(x)` becomes `x instanceof LazyPromise`.

- Generator syntax.

- `pipe(lazyPromise, a, b)` becomes a slightly more ergonomic `lazyPromise.pipe(a, b)`.

- `lazy` and `eager` are renamed to `fromEager` and `toEager` and now use an options object.

- `fromEager` flattens the returned lazy promise.

- `resolved` becomes `box` and flattens the returned lazy promise.

- `timeout`, `microtask` etc. renamed to `inTimeout`, `inMicrotask` etc.

## [@lazy-promise/core@0.0.16](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.16)

- Make `log` play well with string substitutions.

## [@lazy-promise/core@0.0.15](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.15)

- Allow passing no argument to `resolved`/`rejected`/`failed`.

## [@lazy-promise/core@0.0.14](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.14)

- Wrappers for browser/Node deferral APIs.

- Handling of a promise returned by a `finalize` callback is now consistent with native promise.

- `log` utility.

- `pipe` added to core to save the hassle of installing an extra package.

## [@lazy-promise/core@0.0.13](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.13)

- `eager` now expects a lazy promise that doesn't reject.

- Better error handling when a lazy promise rejects despite having errors typed as `never`.

## [@lazy-promise/core@0.0.12](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.12)

- Fix handling of unsubscribe in map/catchRejection/catchFailure/finalize callbacks.

## [@lazy-promise/core@0.0.11](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.11)

- Fix identity of the disposal handle returned by `never`.

## [@lazy-promise/core@0.0.10](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.10)

- `resolved("a")` is now inferred as `LazyPromise<"a", never>`, not `LazyPromise<string, never>`. Same for `rejected`.

## [@lazy-promise/core@0.0.9](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.9)

- `eager` now takes an optional AbortSignal.

- Exposed `noopUnsubscribe`.

## [@lazy-promise/core@0.0.8](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.8)

- Failure channel now passes on the error.

- `lazy` now passes the native promise's error into the failure channel rather than the rejection channel.

- New function `failed(<error>)`.

## [@lazy-promise/core@0.0.7](https://github.com/lazy-promise/lazy-promise/tree/%40lazy-promise/core%400.0.7)

- `catchError` renamed to `catchRejection`.
