/** Decides which block the arm should fetch next, and where it goes. */
export type Block = {
  id: number;
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  /** When it was knocked over. Lower is earlier. */
  since: number;
  state: "home" | "loose" | "busy";
  settled: boolean;
};
export type Spot = { x: number; y: number };
export type Pick = { id: number; to: Spot; aside: boolean };

const WAIT = 0.9;
const TO_HOME = 0.3;
const TO_ARM = 0.35;

const overlaps = (a: Spot, b: Spot, size: number) =>
  Math.abs(a.x - b.x) < size * 0.88 && Math.abs(a.y - b.y) < size * 0.88;

/** True when something is resting on top of this block. */
export const isCovered = (b: Block, all: Block[], size: number) =>
  all.some((o) => {
    const up = b.y - o.y;
    return o.id !== b.id && up > size * 0.45 && up < size * 1.3 && Math.abs(o.x - b.x) < size * 0.8;
  });

export const isFree = (spot: Spot, all: Block[], size: number, except: number) =>
  all.every((o) => o.id === except || !overlaps(o, spot, size));

export function pickBlock(all: Block[], arm: Spot, size: number, parking: Spot[]): Pick | null {
  const loose = all.filter((b) => b.state === "loose");
  const order = [...loose].sort((a, b) => a.since - b.since);
  const reachable = loose.filter((b) => b.settled && !isCovered(b, all, size));
  if (!reachable.length) return null;

  const cost = (b: Block) =>
    WAIT * order.indexOf(b) +
    (TO_HOME * Math.hypot(b.x - b.homeX, b.y - b.homeY)) / size +
    (TO_ARM * Math.hypot(b.x - arm.x, b.y - arm.y)) / size;
  const ranked = reachable.sort((a, b) => cost(a) - cost(b));

  for (const b of ranked) {
    const home = { x: b.homeX, y: b.homeY };
    if (isFree(home, all, size, b.id)) return { id: b.id, to: home, aside: false };
  }

  return clearASlot(all, ranked, size, parking);
}

/**
 * Every slot has the wrong block in it. Look one move ahead, then two, for a
 * block to set aside so that another can go home. Without this, two blocks in a
 * tight space can be swapped back and forth forever.
 */
function clearASlot(all: Block[], ranked: Block[], size: number, parking: Spot[]): Pick | null {
  const loose = all.filter((b) => b.state === "loose");
  const inSlot = (s: Spot) => loose.some((b) => overlaps({ x: b.homeX, y: b.homeY }, s, size));
  const moved = (list: Block[], id: number, to: Spot) => list.map((b) => (b.id === id ? { ...b, ...to } : b));
  const opens = (list: Block[], id: number) =>
    list.some(
      (b) =>
        b.id !== id &&
        b.state === "loose" &&
        !isCovered(b, list, size) &&
        isFree({ x: b.homeX, y: b.homeY }, list, size, b.id),
    );
  // Somewhere free that isn't more or less where the block already is.
  const canMove = (b: Block, s: Spot, list: Block[]) =>
    Math.hypot(b.x - s.x, b.y - s.y) > size * 0.5 && isFree(s, list, size, b.id);
  const cost = (b: Spot, s: Spot, rank: number) =>
    rank * WAIT + Math.hypot(b.x - s.x, b.y - s.y) / size + (inSlot(s) ? 3 : 0);

  let best: { pick: Pick; cost: number } | null = null;
  const offer = (id: number, to: Spot, c: number) => {
    if (!best || c < best.cost) best = { pick: { id, to, aside: true }, cost: c };
  };
  const found = () => best?.pick ?? null;

  ranked.forEach((b, rank) => {
    for (const s of parking)
      if (canMove(b, s, all) && opens(moved(all, b.id, s), b.id)) offer(b.id, s, cost(b, s, rank));
  });
  if (found()) return found();

  const some = parking.filter((_, i) => i % 3 === 0);
  ranked.forEach((b, rank) => {
    for (const s of some) {
      if (!canMove(b, s, all)) continue;
      const next = moved(all, b.id, s);
      ranked.forEach((c, rank2) => {
        if (c.id === b.id || isCovered(c, next, size)) return;
        for (const t of some)
          if (canMove(c, t, next) && opens(moved(next, c.id, t), c.id))
            offer(b.id, s, cost(b, s, rank) + cost(c, t, rank2));
      });
    }
  });
  if (found()) return found();

  // Too jammed for two moves. A random shuffle can't repeat itself forever.
  const any = <T,>(list: T[]): T | undefined => list[Math.floor(Math.random() * list.length)];
  const b = any(ranked)!;
  const spot = any(parking.filter((s) => isFree(s, all, size, -1)));
  return spot ? { id: b.id, to: spot, aside: true } : null;
}
