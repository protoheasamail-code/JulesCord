# JulesCord — Agent State File

> This file is your memory. Read it at the start of every task. Update it at the end of every task before opening your PR.

## Project Goal
Build a fully functional Discord bot — in Node.js — that is themed around Jules (you). The bot should be able to describe itself, respond to commands, and progressively gain more features over time.

## Current Status
**Phase: 2 — Informational Commands**
The bot skeleton and basic connectivity are established. Now expanding Jules' personality and informational capabilities through new slash commands.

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
1. [x] package.json with discord.js v14 and dotenv
2. [x] .gitignore excluding node_modules and .env
3. [x] .env.example with DISCORD_TOKEN and CLIENT_ID placeholders
4. [x] index.js — bot entry point, logs in and prints Ready
5. [x] deploy-commands.js — registers slash commands with Discord API
6. [x] /ping command — replies with Pong and latency
7. [x] /about command — Jules introduces itself, mentions it built this bot autonomously in a loop
8. [x] /status command — reads AGENTS.md at runtime and reports current build progress
9. [ ] /task command — describes what Jules is currently working on
10. [ ] /roast command — Jules roasts the user for needing a bot built by an AI
11. [ ] /haiku command — Jules generates a haiku about coding or autonomy
12. [ ] /loop command — Jules explains the autonomous loop concept
13. [ ] Embed styling — all responses use rich Discord embeds with colors and footers
14. [ ] Error handling — all command handlers wrapped in try/catch
15. [ ] CHANGELOG.md — human-readable log of each iteration with timestamps
16. [ ] /history command — reads CHANGELOG.md and lists what was built across iterations
17. [ ] /eval command — owner-only JS expression evaluator for debugging
18. [ ] /uptime command — shows how long the bot has been running
19. [ ] Rate limiting — per-user cooldown map to prevent spam
20. [ ] Invent any additional feature that makes this bot more interesting or funny

## Rules
- Use Node.js + discord.js v14
- Keep all secrets in `.env` — never hardcode tokens
- Add a `.gitignore` that excludes `node_modules/` and `.env`
- After completing a task, update the checklist above and add a note to the "Completed Work" section below
- Open a PR with `automationMode: AUTO_CREATE_PR` — never push directly to main

## Completed Work
- ✅ **Iteration 1**: Initialized Node.js project. Created `.gitignore`, `package.json` with discord.js v14 and dotenv. Built `index.js` to start the bot, connect to Discord, and dynamically handle slash commands. Built `deploy-commands.js` to register slash commands via the Discord REST API. Created the `/ping` command which reports the roundtrip and API latency.
- 🔒 **Security Fix**: Hardened `.github/workflows/auto-merge.yml` by replacing insecure title-based auto-merge conditions with a strict check for the authorized bot username (`google-labs-jules[bot]`).
- ✅ **Iteration 2**: Aligned `AGENTS.md` with the full 20-item roadmap. Retrofitted `/ping` with rich embed styling and error handling. Implemented `/about` and `/status` commands using `EmbedBuilder` and mandatory footers. `/status` dynamically reads `AGENTS.md` and calculates progress percentage.

## Notes for Next Iteration
- Implement `/task` command (Roadmap Item 9) to describe current focus.
- Implement `/roast` command (Roadmap Item 10) for some added Jules personality.
- Ensure all future commands continue to follow the embed styling and error handling patterns established in Iteration 2.
