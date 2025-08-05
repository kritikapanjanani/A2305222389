// middleware/logger.js
import axios from 'axios';

const LOG_ENDPOINT = 'http://20.244.56.144/evaluation-service/logs';
const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrcml0aWthLnBhbmphbmFuaUBzLmFtaXR5LmVkdSIsImV4cCI6MTc1NDM3NDA2NSwiaWF0IjoxNzU0MzczMTY1LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNGIwYTUzOGQtOThmYS00NDczLThmZTMtOGRkNjE3NGVjNTY0IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia3JpdGlrYSBwYW5qYW5hbmkiLCJzdWIiOiI1NmMzYTM1MC1kMjZhLTQ2YjgtOTE5NC0xZmMyZjMxNjk5NzEifSwiZW1haWwiOiJrcml0aWthLnBhbmphbmFuaUBzLmFtaXR5LmVkdSIsIm5hbWUiOiJrcml0aWthIHBhbmphbmFuaSIsInJvbGxObyI6ImEyMzA1MjIyMzg5IiwiYWNjZXNzQ29kZSI6IkZ6UkdqWSIsImNsaWVudElEIjoiNTZjM2EzNTAtZDI2YS00NmI4LTkxOTQtMWZjMmYzMTY5OTcxIiwiY2xpZW50U2VjcmV0Ijoiemtkc2NnTUN3c0NtU3RSciJ9.7bc2xPgHSlcnWwFVbqTK3dZXZeTbmnv7sydw5tuXuNU'; 

async function Log(stack, level, pkg, message) {
  try {
    const payload = { stack, level, package: pkg, message };

    await axios.post(LOG_ENDPOINT, payload, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`
      }
    });

    console.log(`[Logged] ${level.toUpperCase()} - ${pkg}: ${message}`);
  } catch (error) {
    console.error('Failed to send log:', error.message);
  }
}

export default Log;
