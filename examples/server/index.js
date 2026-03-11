// Simple Express server demonstrating ConfDetect middleware
const express = require('express');
// assume confdetect-web works in node (e.g. via wasm)
const { initConfDetect, isConfidential, detectType } = require('../../confdetect-web/dist/index.js');

(async () => {
  const rules = require('fs').readFileSync(__dirname + '/../../conf-rules.json', 'utf8');
  await initConfDetect(rules);

  const app = express();
  app.use(express.json());

  function requireConfirmation(req, res, next) {
    const body = JSON.stringify(req.body || {});
    const secretType = detectType ? detectType(body) : null;
    if (isConfidential(body)) {
      console.log('secret detected', { type: secretType });
      if (!req.headers['x-confirm-secret']) {
        return res.status(403).send('Secret detected, please confirm');
      }
    }
    next();
  }

  app.post('/submit', requireConfirmation, (req, res) => {
    res.send('ok');
  });

  app.post('/submit-confirm', (req, res) => {
    res.send('confirmed');
  });

  app.listen(3000, () => console.log('server started on 3000'));
})();