# project/

This folder contains all project source code, tests, mocks, and benchmarks. It
is preconfigured for TypeScript. To use JavaScript instead, replace
`tsconfig.json` with the contents of `js.tsconfig.json`, use `index.js` as your
export barrel and rename all `index.ts` references to `index.js`.

## \_\_tests\_\_/

This folder mirrors the `src/` directory and contains Jest tests for the
project. Each test file corresponds to a source file in `src/` and is suffixed
with `.test.ts` or `.spec.ts`.

```ts
// project/__tests__/http/client.test.ts
import { describe, it, expect } from "@jest/globals";
import { get } from "../../src/http/client";

describe("http/client", () => {
  it("returns a response with a status code", async () => {
    const response = await get("/users");
    expect(response.status).toBe(200);
  });
});
```

## bench/

This folder contains benchmarks for the project using
[tinybench](https://github.com/tinylibs/tinybench). Each benchmark file is
suffixed with `.bench.ts` and imported from `bench.ts`. Run benchmarks with
`npm run bench`.

```ts
// project/bench/bench.ts
import "./http.bench";
```

```ts
// project/bench/http.bench.ts
import { Bench } from "tinybench";
import { get } from "../src/http/client";

const bench = new Bench({ time: 1000 })
  .add("get /users", async () => {
    await get("/users");
  })
  .add("get /users/1", async () => {
    await get("/users/1");
  });

await bench.run();
console.table(bench.table());
```

## src/

This folder contains the source code for the project. The public entrypoint is
`src/index.ts` which re-exports all public modules. Only symbols exported from
`index.ts` are part of the public API and will be included in the generated type
declarations.

Custom types live next to their implementation files with the `.type.ts` suffix.

```ts
// project/src/index.ts
export * from "./http/client";
export type { RequestOptions } from "./http/client.type";
```
