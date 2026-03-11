// Simple Express server demonstrating ConfDetect middleware
const express = require('express');
const fs = require('fs');
const path = require('path');

// assume confdetect-web works in node (e.g. via wasm)
let initConfDetect, isConfidential, detectType;

(async () => {
  try {
    // Load confdetect-web module
    ({ initConfDetect, isConfidential, detectType } = require('../../confdetect-web/dist/index.js'));
    
    // Load rules from config file
    const rulesPath = path.join(__dirname, '../../conf-rules.json');
    const rules = fs.readFileSync(rulesPath, 'utf8');
    
    if (!rules) {
      throw new Error('Failed to load rules from conf-rules.json');
    }
    
    // Initialize ConfDetect with rules
    await initConfDetect(rules);
    console.log('ConfDetect initialized successfully');
  } catch (err) {
    console.error('Failed to initialize ConfDetect:', err.message);
    process.exit(1);
  }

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