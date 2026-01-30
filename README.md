# AI-Integrated Web App

A lightweight React app where you enter a prompt, send it to the OpenAI API, and see the response in a chat-style UI. Includes chat history (saved in the browser), a Clear button, and a two-screen flow: an initial “What can I help with?” view, then a chat view with fixed header and input bar.

![AI Chat screenshot](ai_chat.gif)

## Features

- **Prompt input** — Single-line input with “Ask anything” placeholder and send button (paper plane icon)
- **OpenAI integration** — Requests go through a small backend proxy so your API key stays server-side
- **Two-screen flow** — Initial centered prompt; after first send, chat view with fixed top bar and bottom input
- **Dynamic results** — Your message and the model’s response appear as chat bubbles; scroll stays at the bottom
- **Loading & error states** — Input clears on send; your message shows immediately with a loading spinner (“Thinking…”); errors shown inline
- **Chat history (bonus)** — Past prompts and responses saved in `localStorage` and shown in the chat
- **Clear button (bonus)** — Clears input, pending state, and full history

## Stack

- **Frontend:** React 18, Vite, Tailwind CSS, react-icons
- **Backend:** Node.js HTTP server (proxy to OpenAI)

## Setup

### 1. Clone and install

```bash
git clone https://github.com/jacobsclark/AI-integrated-web-app.git
cd AI-integrated-web-app
npm install
```

### 2. API key

Create a `.env` file in the project root (see `.env.example`):

```bash
OPENAI_API_KEY=sk-your-key-here
```

Get a key from [OpenAI API keys](https://platform.openai.com/api-keys).

### 3. Run the app

Start both the API proxy and the Vite dev server:

```bash
npm run dev
```

- **Frontend:** [http://localhost:5173](http://localhost:5173)
- **API proxy:** [http://localhost:3001](http://localhost:3001) (Vite proxies `/api` to it)

Use the input and send button; the response appears in the chat. History is stored in the browser; use Clear to reset.

### If localhost:5173 doesn’t work (e.g. on Windows)

1. **Run client and server in two terminals**  
   - Terminal 1: `npm run dev:server` (leave it running)  
   - Terminal 2: `npm run dev:client`  
   Then open [http://localhost:5173](http://localhost:5173) in your browser.

2. **If 5173 is in use**, Vite will use the next free port; check the terminal for the actual URL (e.g. `http://localhost:5174`).

3. **Allow Node through Windows Firewall** if prompted when you first run the dev server.

## Scripts

| Command           | Description                                                |
|-------------------|------------------------------------------------------------|
| `npm run dev`     | Run API proxy + Vite dev server                            |
| `npm run build`   | Build frontend for production                              |
| `npm run preview` | Preview production build (frontend only; API run separately) |

## Project structure

```
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── server/
│   └── index.js          # API proxy (OpenAI)
├── src/
│   ├── main.jsx
│   ├── index.css         # Tailwind directives + base styles
│   ├── App.jsx
│   ├── api.js            # fetch wrapper for /api/chat
│   └── hooks/
│       └── useChatHistory.js   # localStorage history + clear
└── README.md
```
