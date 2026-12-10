# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Static marketing site for Kulfi Shulfi, live at https://kulfishulfi.in. There is no build step, package.json, linter or test suite: plain HTML, CSS and vanilla JS served by GitHub Pages (repo `bhavitgupta2003-prog/kulfi-shulfi-website`, branch `main`, `CNAME` = kulfishulfi.in). Domain and DNS are at GoDaddy; do not suggest GoDaddy's Connect Domain/Forward tools for kulfishulfi.in (they replace the GitHub A records and take the site down).

## Commands

- Preview: `python3 -m http.server 5173` in the repo root, then open http://localhost:5173/index.html.
- Deploy: `git push origin main`. GitHub Pages rebuilds in about a minute; check with `gh api repos/bhavitgupta2003-prog/kulfi-shulfi-website/pages/builds/latest --jq '.status'`.
- Backend syntax check: `node --check chatbot-backend/worker.js`.

## Workflow rules (from the owner)

- Show every change on localhost first. Commit and push only when the owner says "deploy".
- The owner is a beginner: give click-by-click steps, avoid jargon.
- After editing css/js, bump the `?v=N` cache-buster on the css/js links in all four pages (`index.html`, `kulfis.html`, `stores.html`, `business.html`). Replaced photos are cache-busted automatically because `main.js` appends the same `?v=` to image URLs it renders.

## Architecture

- Four pages share one stylesheet (`css/styles.css`) and two scripts. `js/data.js` defines `window.KS`, and it is the single place to edit content: contact details, the stick/slice/family flavour lists, protein (coming soon), clients, stores and jobs. It also holds the form endpoints and `chatEndpoint`. `js/main.js` reads `KS` and renders everything.
- Header, announcement bar and footer are not in the HTML. `main.js` injects them into `#site-header` / `#site-footer`, and highlights the current nav link from `<body data-page="home|kulfis|stores|business">`. A new page needs that attribute plus both placeholder elements.
- Product cards, client logos, the store list and job cards are rendered from `KS` with `innerHTML`; always pass data through the `esc()` helper there.
- Photos live in `assets/img/{brand,cinema,clients,family,slice,stick}` and are referenced by path from the HTML or `data.js`. Flavour photos are named by slug (e.g. `kesar-pista.jpg`) in each of `stick/`, `slice/`, `family/`.
- `styles.css` has several theme blocks that override the `:root` variables (dark, pink, orange), so check which one wins before changing colours. Mobile overrides sit in `@media(max-width:900px)` blocks near the related rules.
- Business and careers forms POST `FormData` to `KS.config.businessFormEndpoint` / `careersFormEndpoint`. Both are empty, so the forms show "not connected yet".

## Chatbot

- `js/chatbot.js` injects a chat bubble on every page (it is loaded after `main.js`, styled by the `.kc*` rules at the end of `styles.css`). With `KS.config.chatEndpoint` empty it answers from a small built-in FAQ; when set, it POSTs `{messages}` and reads `{reply}`.
- `chatbot-backend/worker.js` is a Cloudflare Worker (not served by the site): it checks the request origin, rate-limits, fetches the top 5 matching notes from Pinecone, and asks Gemini (`gemini-2.5-flash`) to answer from them. Secrets `GEMINI_API_KEY` and `PINECONE_API_KEY` and variable `PINECONE_HOST` are set in Cloudflare, never in the repo.
- `chatbot-backend/knowledge.json` is the notes (Pinecone fields `_id`, `chunk_text`, `title`), generated from `data.js`. After changing flavours, stores or contact details, regenerate it and re-run `PINECONE_API_KEY=… PINECONE_HOST=… node chatbot-backend/upload-knowledge.mjs`. The index is `kulfi-shulfi`, namespace `kulfi`.
