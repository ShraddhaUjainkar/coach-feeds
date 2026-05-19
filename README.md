# 🚀 SyncUp Coaching Feed App - Submission Information

This repository contains the full-stack real-time **Coaching Feed App** built for the SyncUp Machine Test. It consists of a Next.js (App Router) frontend and a Node.js/Express backend integrated with Socket.IO, MongoDB, and Redis.

---

## 🔗 Links

- **Frontend Deployment (Public Live Feed):**  
  [https://coach-feeds.vercel.app/](https://coach-feeds.vercel.app/)

- **Admin Dashboard (Create/Publish Feed Updates):**  
  [https://coach-feeds.vercel.app/admin](https://coach-feeds.vercel.app/admin)

- **Backend Deployment (REST API & WebSockets):**  
  [https://coach-feeds.onrender.com/](https://coach-feeds.onrender.com/)

---

## 🔐 Admin

To log into the protected admin panel and publish live posts use provided credentials.

---

## 🛠️ Tech Stack & Key Features

- **Frontend (Next.js 15, React, Tailwind CSS):**
  - Segregated, modular client components (`FeedHeader`, `FeedCard`, `FeedList`, `FeedStats`, etc.).
  - Real-time Socket.IO synchronization client.
  - Modern, responsive glassmorphic UI using Tailwind CSS utility classes.
  - Dynamic statistics sidebar (time-based "New now" tracker and category counts).
  - Next.js Server Actions (`actions.ts`) for secure data mutations.
  - Dedicated Static Authentication Wrapper (`AdminAuth.tsx`) to guard the content creation route.

- **Backend (Node.js, Express, Socket.IO, MongoDB, Redis):**
  - Event-driven live streaming via WebSockets.
  - Database persistence with Mongoose/MongoDB.
  - Server-side caching using Redis to maintain fast, low-latency lookups.
  - Clean RESTful API routing and controller architecture.
