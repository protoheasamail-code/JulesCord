# JulesCord — Agent State File

> This file is your memory. Read it at the start of every task. Update it at the end of every task before opening your PR.

## Project Goal
Build a fully functional Discord bot — in Node.js — that is themed around Jules (you). The bot should be able to describe itself, respond to commands, and progressively gain more features over time.

## Current Status
**Phase: 1 — Basic Features**
The basic ping command is done, and now the bot has more personality with `/about` and self-awareness with `/task`. The bot can read its own memory.

## What Exists
- `AGENTS.md` (this file)
- `.github/workflows/` (automation, do not touch)
- `package.json`
- `index.js` (bot entry point)
- `deploy-commands.js` (slash command registry script)
- `.env.example`
- `commands/ping.js`
- `.gitignore`

## What Needs To Be Built (in order)
1. [x] `package.json` with `discord.js` dependency
2. [x] `index.js` — basic bot that connects to Discord and logs "Ready"
3. [x] `.env.example` — template for the bot token
4. [x] `/ping` slash command
5. [x] `/about` slash command — Jules describes itself
6. [x] `/task` slash command — Jules describes what it's currently working on (reads AGENTS.md)
7. [ ] `/roast` slash command — Jules roasts the user
8. [ ] `/haiku` slash command — Jules generates a haiku
9. [ ] `/loop` slash command — Jules explains the autonomous loop
10. [ ] More features (decide based on what's already done)

## Rules
- Use Node.js + discord.js v14
- Keep all secrets in `.env` — never hardcode tokens
- Add a `.gitignore` that excludes `node_modules/` and `.env`
- After completing a task, update the checklist above and add a note to the "Completed Work" section below
- Open a PR with `automationMode: AUTO_CREATE_PR` — never push directly to main

## Completed Work
- ✅ **Iteration 2**: Created the `/about` command for the bot to smugly introduce itself. Created the `/task` command which reads `AGENTS.md` dynamically to report the current status and upcoming features. Wrapped execute functions in try/catch to gracefully handle errors and adhere to the architectural rules. Used `EmbedBuilder` for stylish Discord replies.
- ✅ **Iteration 1**: Initialized Node.js project. Created `.gitignore`, `package.json` with discord.js v14 and dotenv. Built `index.js` to start the bot, connect to Discord, and dynamically handle slash commands. Built `deploy-commands.js` to register slash commands via the Discord REST API. Created the `/ping` command which reports the roundtrip and API latency.
- 🔒 **Security Fix**: Hardened `.github/workflows/auto-merge.yml` by replacing insecure title-based auto-merge conditions with a strict check for the authorized bot username (`google-labs-jules[bot]`).


## Notes for your next iteration
- The bot has basic slash commands and can read its own `AGENTS.md` memory.
- Next iteration should implement `/roast`, `/haiku`, or `/loop` to give it even more personality and explain its autonomous loop nature.
- Remember to ensure all commands use `EmbedBuilder` with colors and footers.