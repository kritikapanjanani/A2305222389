// store/urlStore.js

const urlDatabase = {};  // { shortcode: { originalUrl, createdAt, expiresAt, clicks: [] } }

export function saveUrl(shortcode, originalUrl, validityInMinutes) {
  const createdAt = new Date();
  const expiresAt = new Date(createdAt.getTime() + validityInMinutes * 60000);

  urlDatabase[shortcode] = {
    originalUrl,
    createdAt,
    expiresAt,
    clicks: []
  };
}

export function getUrl(shortcode) {
  return urlDatabase[shortcode];
}

export function shortcodeExists(shortcode) {
  return !!urlDatabase[shortcode];
}

export function recordClick(shortcode, clickDetails) {
  if (urlDatabase[shortcode]) {
    urlDatabase[shortcode].clicks.push(clickDetails);
  }
}
