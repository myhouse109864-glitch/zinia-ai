# Zinia AI

Node.js + Express website with an OpenAI Responses API chat backend.

## Render settings
- Root Directory: leave blank
- Build Command: `npm install`
- Start Command: `npm start`
- Runtime: Node

## Environment variables in Render
- `OPENAI_API_KEY`: your secret API key
- `OPENAI_MODEL`: `gpt-4.1-mini` (or another model enabled for your API account)

Never upload `.env` or expose the API key in browser code.

## Local run
1. Install Node.js 20+
2. Run `npm install`
3. Copy `.env.example` to `.env` and add your API key
4. Run `npm start`
5. Open http://localhost:3000
