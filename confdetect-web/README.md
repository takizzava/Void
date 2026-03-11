# confdetect-web

Browser/React wrapper around the core ConfDetect library. The package
loads a WebAssembly build of the Rust core and exposes a small API.

## Usage

```tsx
import React, { useEffect, useState } from "react";
import { initConfDetect, useConfidentialCheck, detectRule } from "confdetect-web";

const rules = await fetch("/conf-rules.json").then(r => r.text());

function App() {
  const { warning, check } = useConfidentialCheck();
  const [value, setValue] = useState("");

  useEffect(() => {
    initConfDetect(rules);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (check(value, "password")) {
      // show dialog or block
    } else {
      // send normally
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={value} onChange={e => setValue(e.target.value)} />
      {warning && <p>{warning}</p>}
      <button type="submit">Send</button>
    </form>
  );
}
```

## Building

The package relies on a WebAssembly build of the `confdetect-wasm` crate.
You can generate it with `wasm-pack`:

```sh
cd ../confdetect-wasm
wasm-pack build --target web --out-dir ../confdetect-web/pkg
```

The `package.json` is already configured to load `confdetect-wasm` from the
`pkg` directory (`"file:./pkg"`) so a subsequent `npm install` will pick up
the local bundle.  Ensure `wasm-pack` is installed beforehand.

Then adjust the import paths in `src/index.ts` or the rollup config so the
wasm file is shipped alongside the JS bundle. A simple rollup config
might look like:

```js
// rollup.config.js
import typescript from 'rollup-plugin-typescript2';

export default {
  input: 'src/index.ts',
  output: {
    file: 'dist/index.js',
    format: 'es'
  },
  plugins: [typescript()]
};
```

Run `npm run build` from the package root after installing dependencies.
