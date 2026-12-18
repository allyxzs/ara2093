// core.ts — robot league scoring, pure and testable.
export interface Robot { name: string; speed: number; agility: number; durability: number; battery: number; safety: number; }
export interface Item { name: string; score: number; detail: string; }
export interface Result { score: number; items: Item[]; flags: string[]; summary: Record<string, number>; }
export const SAFETY_GATE = 60;
export class LeagueError extends Error {}
const round1 = (v: number): number => Math.round(v * 10) / 10;

export function power(r: Robot): number {
  return r.speed * 0.30 + r.agility * 0.30 + r.durability * 0.25 + r.battery * 0.15;
}
export function robotScore(r: Robot): number {
  const s = power(r) * 0.85 + r.safety * 0.15;
  return r.safety < SAFETY_GATE ? s * 0.5 : s; // hard safety gate
}
export function validate(robots: Robot[]): void {
  if (!Array.isArray(robots) || robots.length === 0) throw new LeagueError("robots must be a non-empty array");
  robots.forEach((r, i) => {
    if (!r || typeof r.name !== "string" || !r.name.trim()) throw new LeagueError(`robots[${i}].name is required`);
    for (const k of ["speed", "agility", "durability", "battery", "safety"] as const) {
      if (typeof r[k] !== "number" || r[k] < 0 || r[k] > 100) throw new LeagueError(`robots[${i}].${k} must be 0-100`);
    }
  });
}
export function league(robots: Robot[]): Result {
  validate(robots);
  const flags: string[] = [];
  const items = robots.map((r) => {
    if (r.safety < SAFETY_GATE) flags.push(`${r.name}: safety ${r.safety} under gate ${SAFETY_GATE} — score halved, redesign before play`);
    if (r.battery < 30) flags.push(`${r.name}: battery ${r.battery} — will not finish a full match`);
    if (r.durability < 40) flags.push(`${r.name}: durability ${r.durability} — fragile build for contact play`);
    return { name: r.name, score: round1(robotScore(r)),
      detail: `power ${power(r).toFixed(0)} · safety ${r.safety} · battery ${r.battery}` };
  }).sort((a, b) => b.score - a.score);
  const score = round1(items.reduce((s, i) => s + i.score, 0) / items.length);
  return { score, items, flags, summary: { robots: robots.length,
    gated: robots.filter((r) => r.safety < SAFETY_GATE).length } };
}
export function demoRobots(): Robot[] {
  return [
    { name: "Bolt-9", speed: 92, agility: 85, durability: 70, battery: 64, safety: 88 },
    { name: "Tortoise Titan", speed: 45, agility: 50, durability: 98, battery: 90, safety: 95 },
    { name: "Glass Sprinter", speed: 98, agility: 94, durability: 38, battery: 41, safety: 52 },
    { name: "Orbit Keeper", speed: 74, agility: 88, durability: 76, battery: 72, safety: 91 },
  ];
}
