import express from 'express';
import shortenerRoutes from './routes/shortener.js';
import { getUrl, recordClick } from './store/urlStore.js';
import Log from './middleware/logger.js';
import cors from 'cors';

app.use(cors());

const app = express();
app.use(express.json());

app.use('/shorturls', shortenerRoutes);

// Redirect route
app.get('/:code', async (req, res) => {
  const shortcode = req.params.code;
  const urlData = getUrl(shortcode);

  if (!urlData) {
  await Log("backend", "error", "url-shortener", `Shortcode ${shortcode} not found`);
  return res.status(404).json({ error: "Shortcode not found" });
}


  // Optional: handle expiry
  const now = new Date();
  if (urlData.expiresAt < now) {
  await Log("backend", "error", "url-shortener", `Shortcode ${shortcode} expired`);
  return res.status(410).json({ error: "Shortcode expired" });
 }
  await Log("backend", "info", "url-shortener", `Redirecting for shortcode ${shortcode}`);

  // Log the click
  const clickDetails = {
    timestamp: now.toISOString(),
    userAgent: req.headers['user-agent'],
    ip: req.ip
  };
  recordClick(shortcode, clickDetails);

  res.redirect(urlData.originalUrl);
});

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
