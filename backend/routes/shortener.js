// routes/shortener.js
import express from 'express';
import generateRandomCode from '../utils/generateCode.js';
import {
  saveUrl,
  getUrl,
  shortcodeExists,
  recordClick
} from '../store/urlStore.js';
import Log from '../middleware/logger.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { originalUrl, customCode, validityInMinutes = 60 } = req.body;

    if (!originalUrl) {
      await Log("shortener.js:POST", "error", "url-shortener", "Missing originalUrl");
      return res.status(400).json({ error: "originalUrl is required" });
    }

    let shortcode = customCode || generateRandomCode();

    if (shortcodeExists(shortcode)) {
      await Log("shortener.js:POST", "error", "url-shortener", "Shortcode already exists");
      return res.status(409).json({ error: "Shortcode already exists" });
    }

    saveUrl(shortcode, originalUrl, validityInMinutes);

    await Log("shortener.js:POST", "info", "url-shortener", `Shortened URL created for ${originalUrl}`);

    return res.status(201).json({
      shortcode,
      shortUrl: `http://localhost:8000/${shortcode}`,
      validTill: new Date(Date.now() + validityInMinutes * 60000).toISOString()
    });
  } catch (err) {
    await Log("shortener.js:POST", "error", "url-shortener", err.message);
    return res.status(500).json({ error: "Server Error" });
  }
});

export default router;
