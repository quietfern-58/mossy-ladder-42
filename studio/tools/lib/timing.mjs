export const FPS = 30;
export const W = 1080;
export const H = 1920;
export function beatFrames(bpm) {
  return 60 / bpm * FPS;
}
export function barFrames(bpm) {
  return 4 * beatFrames(bpm);
}
export function frameExact(track, bar, at = 1) {
  const off = track.offset_frames || 0;
  return off + (bar - 1) * barFrames(track.bpm) + (at - 1) * beatFrames(track.bpm);
}
export function frameOf(track, bar, at = 1) {
  return Math.round(frameExact(track, bar, at));
}
export function totalFrames(track) {
  return Math.round((track.offset_frames || 0) + track.bars * barFrames(track.bpm));
}
export function seconds(frames) {
  return frames / FPS;
}
export function sections(track) {
  const n = track.bars;
  const s = track.sections || {};
  return { drop: s.drop ?? Math.max(2, Math.round(n * 0.23) + 1), break: s.break ?? n - 1, outro: s.outro ?? n };
}
export function beatGrid(track) {
  const out = [];
  for (let b = 1; b <= track.bars; b++) for (let k = 1; k <= 4; k++) out.push({ bar: b, beat: k, frame: frameOf(track, b, k) });
  return out;
}
export const HIT_KINDS = ["flash", "burst", "shake", "relight", "shatter", "dent", "snap", "knock"];
