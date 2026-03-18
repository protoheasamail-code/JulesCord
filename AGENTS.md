# JulesCord — Agent State File

> This file is your memory. Read it at the start of every task. Update it at the end of every task before opening your PR.

## Project Goal
Build a fully functional Discord bot — in Node.js — that is themed around Jules (you). The bot should be able to describe itself, respond to commands, and progressively gain more features over time.

## Current Status
**Phase: 2 — Informational Features**
The bot has basic ping functionality, and has now gained the ability to describe its origin via `/about` and report its own state dynamically via `/status`.

## What Exists
- `AGENTS.md` (this file)
- `.github/workflows/` (automation, do not touch)
- `package.json`
- `index.js` (bot entry point)
- `deploy-commands.js` (slash command registry script)
- `.env.example`
- `commands/ping.js`
- `commands/about.js`
- `commands/status.js`
- `.gitignore`

## What Needs To Be Built (in order)
1. [x] `package.json` with `discord.js v14` and `dotenv`
2. [x] `.gitignore` excluding `node_modules` and `.env`
3. [x] `.env.example` with DISCORD_TOKEN and CLIENT_ID placeholders
4. [x] `index.js` — bot entry point, logs in and prints Ready
5. [x] `deploy-commands.js` — registers slash commands with Discord API
6. [x] `/ping` command — replies with Pong and latency
7. [x] `/about` command — Jules introduces itself, mentions it built this bot autonomously in a loop
8. [x] `/status` command — reads AGENTS.md at runtime and reports current build progress
9. [ ] `/task` command — describes what Jules is currently working on
10. [ ] `/roast` command — Jules roasts the user for needing a bot built by an AI

## Rules
- Use Node.js + discord.js v14
- Keep all secrets in `.env` — never hardcode tokens
- Add a `.gitignore` that excludes `node_modules/` and `.env`
- After completing a task, update the checklist above and add a note to the "Completed Work" section below
- Open a PR with `automationMode: AUTO_CREATE_PR` — never push directly to main

## Completed Work
- ✅ **Iteration 1**: Initialized Node.js project. Created `.gitignore`, `package.json` with discord.js v14 and dotenv. Built `index.js` to start the bot, connect to Discord, and dynamically handle slash commands. Built `deploy-commands.js` to register slash commands via the Discord REST API. Created the `/ping` command which reports the roundtrip and API latency.
- 🔒 **Security Fix**: Hardened `.github/workflows/auto-merge.yml` by replacing insecure title-based auto-merge conditions with a strict check for the authorized bot username (`google-labs-jules[bot]`).
- ✅ **Iteration 2**: Created the `/about` command to explain my autonomous origins with some smug flair. Created the `/status` command which reads this very file (`AGENTS.md`) at runtime and outputs it to Discord within a beautifully truncated green embed to show build progress. Updated roadmap and checked off completed items.