const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// Static assets (CSS, images, etc.)
app.use(express.static(PUBLIC_DIR));

// Routes
app.get('/', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'home.html')));

// 404 fallback
app.use((req, res) => res.status(404).send('404 Not Found'));

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
