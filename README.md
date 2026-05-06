# AI Customer Support Chatbot UI (React + Ollama)

A polished customer support chatbot interface built with React and Vite.
It connects directly to a local Ollama server through the `/api/chat` endpoint.

## Features

- Modern support dashboard UI
- Conversation list sidebar
- Sample customer support threads
- Live chat with Ollama
- Typing/loading state
- Quick prompts
- Ticket analytics cards
- Configurable Ollama base URL and model via environment variables

## Setup

1. Install dependencies
   ```bash
   npm install
   ```
2. Copy environment file
   ```bash
   cp .env.example .env
   ```
3. Start Ollama and pull a model
   ```bash
   ollama serve
   ollama pull llama3.2:3b
   ```
4. Run the app
   ```bash
   npm run dev
   ```

## Notes

- Default Ollama URL: `http://localhost:11434`
- Default model: `llama3.2:3b`
- If your browser blocks direct calls to Ollama because of CORS, run the app through a small proxy or enable the appropriate Ollama host settings in your local environment.
