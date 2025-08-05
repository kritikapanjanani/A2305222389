import React, { useState } from 'react';
import './App.css';

function App() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch('http://localhost:8000/shorturls', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrcml0aWthLnBhbmphbmFuaUBzLmFtaXR5LmVkdSIsImV4cCI6MTc1NDM3NDA2NSwiaWF0IjoxNzU0MzczMTY1LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNGIwYTUzOGQtOThmYS00NDczLThmZTMtOGRkNjE3NGVjNTY0IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia3JpdGlrYSBwYW5qYW5hbmkiLCJzdWIiOiI1NmMzYTM1MC1kMjZhLTQ2YjgtOTE5NC0xZmMyZjMxNjk5NzEifSwiZW1haWwiOiJrcml0aWthLnBhbmphbmFuaUBzLmFtaXR5LmVkdSIsIm5hbWUiOiJrcml0aWthIHBhbmphbmFuaSIsInJvbGxObyI6ImEyMzA1MjIyMzg5IiwiYWNjZXNzQ29kZSI6IkZ6UkdqWSIsImNsaWVudElEIjoiNTZjM2EzNTAtZDI2YS00NmI4LTkxOTQtMWZjMmYzMTY5OTcxIiwiY2xpZW50U2VjcmV0Ijoiemtkc2NnTUN3c0NtU3RSciJ9.7bc2xPgHSlcnWwFVbqTK3dZXZeTbmnv7sydw5tuXuNU'
      },
      body: JSON.stringify({ url: longUrl })
    });

    const data = await response.json();
    if (data.shortUrl) {
      setShortUrl(data.shortUrl);
    } else {
      setShortUrl('');
      alert(data.error || 'Something went wrong');
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h1>🌐 URL Shortener</h1>
      </nav>

      <main className="main-container">
        <div className="card-container">
          <div className="image-section">
           <img src="/link.png" alt="URL Visual" />
          </div>

          <form className="url-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter long URL"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
            />
            <button type="submit">Shorten</button>

            {shortUrl && (
              <div className="result-box">
                <p>Your short URL:</p>
                <a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a>
              </div>
            )}
          </form>
        </div>
      </main>
    </div>
  );
}

export default App;
