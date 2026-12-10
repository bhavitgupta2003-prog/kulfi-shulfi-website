// Run on your Mac to (re)load the notes into Pinecone:
//   PINECONE_API_KEY=xxxx PINECONE_HOST=https://your-index-host node upload-knowledge.mjs
import { readFileSync } from "node:fs";
const key = process.env.PINECONE_API_KEY, host = (process.env.PINECONE_HOST || "").replace(/\/$/, "");
if (!key || !host) { console.error("Set PINECONE_API_KEY and PINECONE_HOST first."); process.exit(1); }
const notes = JSON.parse(readFileSync(new URL("./knowledge.json", import.meta.url)));
for (let i = 0; i < notes.length; i += 50) {
  const r = await fetch(`${host}/namespaces/kulfi/documents/upsert`, {
    method: "POST",
    headers: { "Api-Key": key, "Content-Type": "application/json", "X-Pinecone-Api-Version": "2026-07" },
    body: JSON.stringify({ documents: notes.slice(i, i + 50) }),
  });
  console.log("batch", i / 50 + 1, r.status, r.ok ? "ok" : await r.text());
}
