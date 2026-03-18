# WebSocket Chat App

A simple real-time chat app built with a static frontend and a Node.js WebSocket server.

## Project Structure

```text
websoket/
├─ client/
│  ├─ index.html       # Chat UI
│  ├─ app.js           # Client-side JS
│  └─ style.css        # Chat styling
├─ server/
│  ├─ src
│  │  └─ server.ts     # WebSocket server
│  ├─ package.json     # Server dependencies
│  └─ tsconfig.json    # TypeScript config
├─ .gitignore
└─ README.md
```

## Features

- Join the chat by entering your name
- Send and receive messages in real time with WebSockets
- See your own messages labeled as `You`
- Simple browser-based UI with no frontend build step

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express, WebSocket (`ws`)
- Language: TypeScript on the server

## How It Works

The browser client connects to `ws://localhost:8080`.

When a user joins:

1. The server asks for the user's name.
2. The first message sent by that client is stored as the username.
3. Every later message is broadcast to all connected clients.
4. The sender sees `You: message`, and other users see `username: message`.

## Getting Started

### 1. Install dependencies

The server dependencies live in the `server` folder:

```bash
cd server
npm install
```

### 2. Run the development server

```bash
npm run dev
```

This starts the TypeScript server with `nodemon` on port `8080`.

### 3. Open the client

Open [client/index.html](/d:/NodeExa/websoket/client/index.html) in your browser.

Then:

1. Enter your name
2. Join the chat
3. Open the same page in another tab or browser window to test messaging

## Production Build

Build the server:

```bash
cd server
npm run build
```

Start the compiled output:

```bash
npm start
```

## Notes

- The WebSocket server currently runs on a fixed port: `8080`
- The client uses a hardcoded connection URL: `ws://localhost:8080`
- `server/node_modules` and compiled output should not be committed

## Future Improvements

- Serve the client from the Express server
- Add join/leave notifications
- Add better message history and timestamps
- Handle connection errors in the frontend
