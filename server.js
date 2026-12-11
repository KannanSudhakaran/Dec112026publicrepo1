const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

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
