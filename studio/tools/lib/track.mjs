import fs from "node:fs";
import path from "node:path";
export function loadProfile(root, id) {
  const dirs = [path.join(root, "assets", "shared", "music", "profiles")];
  for (const d of dirs) {
    const p = path.join(d, id + ".json");
    if (fs.existsSync(p)) return { path: p, data: JSON.parse(fs.readFileSync(p, "utf8")) };
  }
  return null;
}
export function profileToTrack(pr) {
  const s = pr.sections || {};
  const num = (v) => typeof v === "number" ? v : void 0;
  const t = { bpm: pr.bpm, offset_frames: pr.offset_frames ?? 0, bars: pr.bars ?? pr.bars_for_37s, sections: { drop: num(s.drop) ?? num(s.drop_bar), break: num(s.break) ?? num(s.break_bar), outro: num(s.outro) ?? num(s.outro_bar) ?? num(s.bassout_bar) } };
  for (const k of Object.keys(t.sections)) if (t.sections[k] === void 0) delete t.sections[k];
  return t;
}
export function resolveSheet(sheet, root) {
  const tr = sheet.track || {};
  if (!tr.profile) return { sheet, profile: null };
  const prof = loadProfile(root, tr.profile);
  if (!prof) throw new Error(`track.profile "${tr.profile}" not found in assets/shared/music/profiles/`);
  const base = profileToTrack(prof.data);
  const merged = { ...base, ...tr, sections: { ...base.sections || {}, ...tr.sections || {} } };
  if (!("file" in tr)) merged.file = null;
  return { sheet: { ...sheet, track: merged }, profile: prof };
}
