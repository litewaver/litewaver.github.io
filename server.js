const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./db');

const app = express();

// To read form data
app.use(bodyParser.urlencoded({ extended: true }));

// To serve the HTML file
app.use(express.static(path.join(__dirname, 'public')));

// Route for form submission
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  console.log('Form received:');
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Message: ${message}`);

  // For now, just show a thank you message
  res.send(`<h2>Thank you, ${name}! We got your message.</h2>`);
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
``

const sleep = ms => new Promise(r => setTimeout(r, ms));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let runId = 0;                                   // bumped on every restart so the old loop stops

  async function bootUp(btn, flickers = 8) {
    const run = ++runId;
    const alive = () => run === runId;
    btn.style.setProperty('--glow', 0);              // start dead
    if (reduceMotion) { btn.style.setProperty('--glow', 1); return; }

    await sleep(400);                                // a beat of darkness first

    for (let i = 0; i < flickers; i++) {
      const progress = i / flickers;                 // 0 → 1 as we stabilize

      // lit pulse: brighter and longer the further along we are
      btn.style.setProperty('--glow', 0.35 + Math.random() * 0.4 + progress * 0.25);
      await sleep(25 + Math.random() * 60 + progress * 120);
      if (!alive()) return;

      // dropout: sometimes fully dead, sometimes just dim
      btn.style.setProperty('--glow', Math.random() < 0.5 ? 0 : 0.15);
      await sleep(40 + Math.random() * 140 * (1 - progress));
      if (!alive()) return;
    }

    btn.style.setProperty('--glow', 1);              // settle fully on
    await sleep(1200);

    // Idle loop: stay lit, then glitch briefly, forever (until a restart)
    while (alive()) {
      const dips = 1 + Math.floor(Math.random() * 3);   // 1–3 quick dips per burst
      for (let i = 0; i < dips && alive(); i++) {
        btn.style.setProperty('--glow', Math.random() < 0.4 ? 0 : 0.2 + Math.random() * 0.3);
        await sleep(30 + Math.random() * 90);
        btn.style.setProperty('--glow', 0.8 + Math.random() * 0.2);
        await sleep(30 + Math.random() * 80);
      }
      if (alive()) btn.style.setProperty('--glow', 1);
      await sleep(900 + Math.random() * 3500);          // calm stretch before the next burst
    }
  }

  const btn = document.getElementById('power');
  document.getElementById('replay').addEventListener('click', () => bootUp(btn));
  bootUp(btn);
</script>