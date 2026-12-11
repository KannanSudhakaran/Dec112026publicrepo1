const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// In-memory store (resets when the server restarts)
const friends = ['Kannan', 'Koenig', 'Vatan'];

app.use(express.json());

app.get('/api/friends', (req, res) => res.json(friends));

app.post('/api/friends', (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  if (!name) return res.status(400).json({ error: 'Name is required' });
  if (name.length > 50) return res.status(400).json({ error: 'Name must be 50 characters or fewer' });
  if (friends.some((f) => f.toLowerCase() === name.toLowerCase())) {
    return res.status(409).json({ error: `${name} is already in the list` });
  }
  friends.push(name);
  res.status(201).json(friends);
});

app.delete('/api/friends/:name', (req, res) => {
  const index = friends.findIndex((f) => f.toLowerCase() === req.params.name.toLowerCase());
  if (index === -1) return res.status(404).json({ error: 'Friend not found' });
  friends.splice(index, 1);
  res.json(friends);
});

// Static assets. Locally this serves public/ (including index.html at "/").
// On Vercel, public/ is served from the CDN instead.
app.use(express.static(PUBLIC_DIR));

// Keep the old home page URLs working
app.get(['/home', '/home.html'], (req, res) => res.redirect('/'));

// 404 fallback
app.use((req, res) => res.status(404).send('404 Not Found'));

// Vercel imports the exported app; locally we start the listener ourselves
if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}

module.exports = app;
