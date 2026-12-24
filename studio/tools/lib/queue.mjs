import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
export const QUEUE_DIR = process.env.P3_QUEUE_DIR || path.resolve(HERE, "..", "..", "queue");
const RUNNING = () => path.join(QUEUE_DIR, "running.json");
const HISTORY = () => path.join(QUEUE_DIR, "history.csv");
export const POLL_MS = Number(process.env.P3_QUEUE_POLL_MS || 3e3);
export const BEAT_MS = Number(process.env.P3_QUEUE_BEAT_MS || 1e4);
export const STALE_BEAT_MS = Number(process.env.P3_QUEUE_STALE_MS || 18e4);
const log = (m) => console.log(`queue: ${m}`);
const safe = (s) => String(s ?? "job").replace(/[^A-Za-z0-9._-]/g, "_");
const stamp = (d = /* @__PURE__ */ new Date()) => d.toISOString().replace(/[-:]/g, "").replace(".", "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fmtAge = (ms) => {
  const s = Math.max(0, Math.round(ms / 1e3));
  return s >= 60 ? `${Math.floor(s / 60)}m` : `${s}s`;
};
export function pidAlive(pid) {
  if (!pid) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return e.code === "EPERM";
  }
}
function readJson(p) {
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"));
  } catch {
    return null;
  }
}
function rm(p) {
  try {
    fs.unlinkSync(p);
    return true;
  } catch {
    return false;
  }
}
function ensureDir() {
  fs.mkdirSync(QUEUE_DIR, { recursive: true });
}
function listTickets() {
  ensureDir();
  return fs.readdirSync(QUEUE_DIR).filter((f) => /^\d{8}T\d+Z_\d+_.+\.json$/.test(f)).sort().map((f) => ({ file: f, path: path.join(QUEUE_DIR, f), data: readJson(path.join(QUEUE_DIR, f)) }));
}
export function cleanStale({ quiet = false } = {}) {
  const removed = [];
  const say = (m) => {
    removed.push(m);
    if (!quiet) log(m);
  };
  for (const t of listTickets()) {
    const pid = t.data?.pid ?? Number(t.file.split("_")[1]);
    const age = Date.now() - fs.statSync(t.path).mtimeMs;
    if (!t.data && age < 2e3) continue;
    if (!pidAlive(pid)) {
      rm(t.path);
      say(`removed stale ticket ${t.file} (pid ${pid} not alive)`);
    }
  }
  const r = readJson(RUNNING());
  if (fs.existsSync(RUNNING())) {
    if (!r) {
      if (Date.now() - fs.statSync(RUNNING()).mtimeMs > 5e3) {
        rm(RUNNING());
        say("removed unreadable running.json");
      }
    } else {
      const beatAge = Date.now() - new Date(r.lastBeat).getTime();
      const dead = !pidAlive(r.pid);
      if (dead || beatAge > STALE_BEAT_MS) {
        rm(RUNNING());
        if (r.ticket) rm(path.join(QUEUE_DIR, r.ticket));
        say(`cleared stale running slot ${r.job?.id ?? "?"} (${dead ? `pid ${r.pid} not alive` : `heartbeat ${fmtAge(beatAge)} old`})`);
      }
    }
  }
  return removed;
}
function appendHistory(row) {
  ensureDir();
  const p = HISTORY();
  if (!fs.existsSync(p)) fs.writeFileSync(p, "start,end,id,channel,seconds,result\n");
  const q = (v) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  fs.appendFileSync(p, row.map(q).join(",") + "\n");
}
const active = /* @__PURE__ */ new Set();
let handlersInstalled = false;
function cleanupOwned() {
  for (const f of active) rm(path.join(QUEUE_DIR, f));
  const r = readJson(RUNNING());
  if (r && r.pid === process.pid) rm(RUNNING());
  active.clear();
}
function installHandlers() {
  if (handlersInstalled) return;
  handlersInstalled = true;
  process.on("exit", cleanupOwned);
  for (const sig of ["SIGINT", "SIGTERM", "SIGBREAK", "SIGHUP"]) {
    try {
      process.on(sig, () => {
        cleanupOwned();
        process.exit(sig === "SIGINT" ? 130 : 143);
      });
    } catch {
    }
  }
}
export async function withRenderSlot(job, fn) {
  ensureDir();
  installHandlers();
  const now = /* @__PURE__ */ new Date();
  const file = `${stamp(now)}_${process.pid}_${safe(job.id)}.json`;
  const tpath = path.join(QUEUE_DIR, file);
  fs.writeFileSync(tpath, JSON.stringify({ pid: process.pid, host: os.hostname(), start: now.toISOString(), job }, null, 2));
  active.add(file);
  let lastMsg = "", lastPrint = 0;
  try {
    for (; ; ) {
      cleanStale();
      const tickets = listTickets();
      const idx = tickets.findIndex((t) => t.file === file);
      if (idx < 0) throw new Error("queue: own ticket disappeared");
      const run = readJson(RUNNING());
      if (idx === 0 && !fs.existsSync(RUNNING())) {
        try {
          fs.writeFileSync(RUNNING(), JSON.stringify({ pid: process.pid, ticket: file, job, started: (/* @__PURE__ */ new Date()).toISOString(), lastBeat: (/* @__PURE__ */ new Date()).toISOString() }), { flag: "wx" });
          const again = listTickets();
          if (again[0]?.file === file) break;
          rm(RUNNING());
        } catch (e) {
          if (e.code !== "EEXIST") throw e;
        }
      }
      const msg = `position ${idx + 1} of ${tickets.length}, running: ${run ? `${run.job?.id} (${fmtAge(Date.now() - new Date(run.started).getTime())})` : "none"}`;
      const key = `${idx}/${tickets.length}/${run?.job?.id}`;
      if (key !== lastMsg || Date.now() - lastPrint > 3e4) {
        log(msg);
        lastMsg = key;
        lastPrint = Date.now();
      }
      await sleep(POLL_MS);
    }
    const startedAt = /* @__PURE__ */ new Date();
    log(`slot acquired for ${job.id}`);
    const beat = setInterval(() => {
      const r = readJson(RUNNING());
      if (r && r.pid === process.pid) {
        r.lastBeat = (/* @__PURE__ */ new Date()).toISOString();
        try {
          fs.writeFileSync(RUNNING(), JSON.stringify(r));
        } catch {
        }
      }
    }, BEAT_MS);
    let result = "ok";
    try {
      return await fn();
    } catch (e) {
      result = "error";
      throw e;
    } finally {
      clearInterval(beat);
      try {
        appendHistory([startedAt.toISOString(), (/* @__PURE__ */ new Date()).toISOString(), job.id, job.channel, ((Date.now() - startedAt) / 1e3).toFixed(1), result]);
      } catch {
      }
    }
  } finally {
    cleanupOwned();
  }
}
export function watchdog(child, { idleMinutes = 8, onKill, checkMs = 15e3 } = {}) {
  let last = Date.now(), killed = false;
  const bump = () => {
    last = Date.now();
  };
  child.stdout?.on("data", bump);
  child.stderr?.on("data", bump);
  const timer = setInterval(() => {
    if (killed || Date.now() - last < idleMinutes * 6e4) return;
    killed = true;
    clearInterval(timer);
    const reason = `no output for ${idleMinutes} min`;
    log(`watchdog: ${reason}, killing pid ${child.pid}`);
    killTree(child.pid);
    try {
      onKill?.(reason);
    } catch {
    }
  }, checkMs);
  timer.unref?.();
  const stop = () => clearInterval(timer);
  child.once("exit", stop);
  child.once("error", stop);
  return { stop, get killed() {
    return killed;
  } };
}
export function killTree(pid) {
  if (!pid) return;
  if (process.platform === "win32") spawnSync("taskkill", ["/F", "/T", "/PID", String(pid)], { stdio: "ignore" });
  else {
    try {
      process.kill(-pid, "SIGKILL");
    } catch {
      try {
        process.kill(pid, "SIGKILL");
      } catch {
      }
    }
  }
}
export function snapshot() {
  cleanStale({ quiet: true });
  return { running: readJson(RUNNING()), waiting: listTickets().map((t) => ({ file: t.file, ...t.data })) };
}
export function readHistory(n = 20) {
  if (!fs.existsSync(HISTORY())) return [];
  return fs.readFileSync(HISTORY(), "utf8").trim().split("\n").slice(-n);
}
export { fmtAge };
