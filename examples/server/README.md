# Server Example (Node.js/Express)

This folder will contain a simple Node.js server demonstrating how to use
ConfDetect on the server side. Two approaches are possible:

* Compile the Rust core as a Node native addon using `neon` or `napi-rs`.
* Use the WebAssembly build in a Node environment.

The prototype will sketch the middleware required.

## Example Middleware

```js
const express = require('express');
const confdetect = require('confdetect-web'); // assuming wasm works in node

async function requireConfirmation(req, res, next) {
  const body = JSON.stringify(req.body || {});
  const type = confdetect.detectType ? confdetect.detectType(body) : null;
  if (confdetect.isConfidential(body)) {
    console.log('detected', { type });
    if (!req.headers['x-confirm-secret']) {
      return res.status(403).send('Secret detected, please confirm');
    }
  }
  next();
}

const app = express();
app.use(express.json());
app.post('/submit', requireConfirmation, (req, res) => {
  res.send('ok');
});

app.listen(3000);
```

The server's README should instruct building the Rust addon if that path
is chosen, e.g., by creating a `neon` project that links to
`confdetect-core`.

## Docker

To isolate the build environment, a Dockerfile could be provided that
installs Rust and Node and then compiles the addon. For brevity, this is
left as an exercise.
