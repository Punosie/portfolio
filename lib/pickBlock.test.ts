import assert from "node:assert/strict";
import { test } from "node:test";
import { pickBlock, type Block, type Spot } from "./pickBlock.ts";

const S = 100;
const arm = { x: 500, y: 0 };
const make = (id: number, x: number, homeX: number, more: Partial<Block> = {}): Block => ({
  id, x, y: 0, homeX, homeY: 0, since: 0, state: "loose", settled: true, ...more,
});

test("the block knocked over first goes first", () => {
  const all = [make(0, 300, 0, { since: 2 }), make(1, 700, 1000, { since: 1 })];
  assert.equal(pickBlock(all, arm, S, [])?.id, 1);
});

test("a shorter trip home wins when the order is close", () => {
  const all = [make(0, 400, 1400, { since: 1 }), make(1, 600, 750, { since: 2 })];
  assert.equal(pickBlock(all, arm, S, [])?.id, 1);
});

test("the arm's own position counts", () => {
  const all = [make(0, 1000, 1200, { since: 1 }), make(1, 0, 200, { since: 2 })];
  assert.equal(pickBlock(all, { x: 0, y: 0 }, S, [])?.id, 1);
  assert.equal(pickBlock(all, { x: 1000, y: 0 }, S, [])?.id, 0);
});

test("a block with another on top waits", () => {
  const all = [make(0, 300, 0, { since: 1 }), make(1, 310, 900, { since: 2, y: -100 })];
  assert.equal(pickBlock(all, arm, S, [])?.id, 1);
});

test("blocks still moving are left alone", () => {
  assert.equal(pickBlock([make(0, 300, 0, { settled: false })], arm, S, []), null);
});

test("two blocks in each other's places: one is moved aside first", () => {
  const all = [make(0, 100, 0, { since: 1 }), make(1, 0, 100, { since: 2 })];
  const pick = pickBlock(all, arm, S, [{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 300, y: 0 }]);
  assert.equal(pick?.aside, true);
  assert.deepEqual(pick?.to, { x: 300, y: 0 });
});

test("a block on the shelf above doesn't count as on top", () => {
  const all = [make(0, 300, 0, { since: 1 }), make(1, 300, 300, { state: "home", y: -148, homeY: -148 })];
  assert.equal(pickBlock(all, arm, S, [])?.id, 0);
});

/** Plays the arm's choices out until every block is home. */
function tidy(size: number, home: number[][], at: number[][], parking: Spot[]) {
  const all: Block[] = at.map(([x, y], id) => {
    const [homeX, homeY] = home[id];
    const done = x === homeX && y === homeY;
    return { id, x, y, homeX, homeY, since: id, state: done ? "home" : "loose", settled: true };
  });
  let hand: Spot = { x: 384, y: 100 };
  let moves = 0;
  while (all.some((b) => b.state === "loose")) {
    const pick = pickBlock(all, hand, size, parking);
    assert.ok(pick, "a move exists");
    const { x, y } = all[pick.id];
    assert.ok(Math.hypot(x - pick.to.x, y - pick.to.y) > 1, "every move goes somewhere");
    assert.ok(++moves < 20, "finishes in a sensible number of moves");
    Object.assign(all[pick.id], pick.to, { state: pick.aside ? "loose" : "home" });
    hand = pick.to;
  }
}

// Layouts that stalled the arm in the browser: 130px blocks.
const shelf = [[176, 329], [315, 329], [454, 329], [593, 329], [176, 524], [315, 524], [454, 524]];
const tablet = Array.from({ length: 27 }, (_, i) => 73 + i * 23.4).flatMap((x) => [{ x, y: 524 }, { x, y: 329 }]);
const row = Array.from({ length: 7 }, (_, i) => [303 + i * 139, 286]);
const desktop = Array.from({ length: 56 }, (_, i) => ({ x: 73 + i * 23.4, y: 286 }));

test("a crowded shelf is solved, not swapped back and forth", () => {
  tidy(130, shelf, [[176, 329], [558, 329], [688, 329], [388, 329], [421, 524], [551, 524], [66, 524]], tablet);
});

test("a block buried under another isn't treated as reachable", () => {
  tidy(130, shelf, [[65, 199], [65, 329], [454, 329], [593, 329], [354, 524], [73, 524], [681, 524]], tablet);
  tidy(130, row, [[303, 286], [442, 286], [820, 286], [890, 156], [971, 286], [1196, 286], [1336, 286]], desktop);
});
