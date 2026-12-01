#!/usr/bin/env bun
/**
 * Figma Forge client — run a script against Figma without going through an MCP client.
 *
 *   bun client/forge.ts <script.ts> --channel <code>     (or FORGE_CHANNEL=<code>)
 *
 * The script exports `default async (send) => { ... }`. `send(command, params, timeoutMs?)`
 * talks to the plugin through the local relay and resolves with the command result.
 */
import { pathToFileURL } from "url";
import { resolve } from "path";

const args = process.argv.slice(2);
const flag = (name: string) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const scriptPath = args.find((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1].startsWith("--")));
const channel = flag("channel") || process.env.FORGE_CHANNEL;
const port = flag("port") || process.env.FORGE_PORT || "3055";

if (!scriptPath || !channel) {
  console.error("Usage: bun client/forge.ts <script.ts> --channel <code> [--port 3055]");
  process.exit(1);
}

const ws = new WebSocket(`ws://localhost:${port}`);
const pending = new Map<string, { cmd: string; resolve: (v: any) => void; reject: (e: any) => void }>();

ws.onmessage = (ev) => {
  let json: any;
  try { json = JSON.parse(String(ev.data)); } catch { return; }
  const m = json.message;
  if (!m || !m.id || !pending.has(m.id)) return;
  const p = pending.get(m.id)!;
  if (m.error) { pending.delete(m.id); p.reject(new Error(`${p.cmd}: ${typeof m.error === "string" ? m.error : JSON.stringify(m.error)}`)); }
  else if (m.result !== undefined) { pending.delete(m.id); p.resolve(m.result); }
};

const raw = (obj: unknown) => ws.send(JSON.stringify(obj));

export function send(command: string, params: Record<string, unknown> = {}, timeoutMs = 120000): Promise<any> {
  const id = crypto.randomUUID();
  return new Promise((res, rej) => {
    const t = setTimeout(() => { pending.delete(id); rej(new Error(`timeout: ${command}`)); }, timeoutMs);
    pending.set(id, { cmd: command, resolve: (v) => { clearTimeout(t); res(v); }, reject: (e) => { clearTimeout(t); rej(e); } });
    raw({ id, type: "message", channel, message: { id, command, params: { ...params, commandId: id } } });
  });
}

ws.onclose = () => { console.error("Relay closed the connection"); process.exit(1); };
ws.onerror = () => { console.error(`Cannot reach the relay on ws://localhost:${port} — start it with: bun run socket`); process.exit(1); };
ws.onopen = async () => {
  raw({ type: "join", channel, id: crypto.randomUUID() });
  await new Promise((r) => setTimeout(r, 300));
  try {
    const v = await send("ping", {}, 8000).catch(() => { throw new Error("The Figma Forge plugin is not answering: open it in Figma (Plugins → Development → Figma Forge) and press Connect"); });
    console.error(`connected · plugin v${v.v ?? "?"}`);
    const mod = await import(pathToFileURL(resolve(scriptPath)).href);
    const out = await mod.default(send);
    if (out !== undefined) console.log(JSON.stringify(out, null, 2));
    process.exit(0);
  } catch (e: any) {
    console.error("ERROR:", e?.message || e);
    process.exit(1);
  }
};
