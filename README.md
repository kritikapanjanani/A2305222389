# URL Shortener

A full-stack URL shortener application built using **Node.js**, **Express**, and **React**. The application generates shortened URLs and logs metadata about each request. It also features a custom logging middleware that captures structured log data and sends it to a logging endpoint.

---

## 🔧 Features

- Shorten long URLs
- Automatically generate unique shortcodes
- View and access shortened URLs via redirection
- Expiry handling for links
- Logging of:
  - HTTP request metadata
  - Client IP address
  - User agent
  - Timestamps

---

## 🖥️ Tech Stack

- **Frontend:** React, Vanilla CSS
- **Backend:** Node.js, Express (with ES modules)
- **Middleware:** Custom logging middleware (API-based logging)
- **Storage:** In-memory (for simplicity; can be extended to DB)

---

## 🚀 Getting Started

### Backend

1. Navigate to the backend folder:
   cd backend
2 .Install dependencies:
   npm install
3.Start the server:
   npm start
Frontend
Navigate to the frontend folder:
cd frontend
Install dependencies:
npm install

Start the React app:
npm start

React app runs at http://localhost:3000
