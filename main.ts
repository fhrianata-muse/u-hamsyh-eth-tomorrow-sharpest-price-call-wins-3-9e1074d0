// ETH Tomorrow: Sharpest Price Call Wins $3
// One forecast, 457 characters: a price call for ETH tomorrow, the thesis
// behind it, and the level at which the idea is wrong. Writes it to
// /output/entry.txt, byte-identical every run.
// Chosen from 6 variants: the bounce thesis has the sharpest causal chain —
// a record $3.76B liquidation flush exhausting forced sellers, a $1,243 sweep,
// a $1,300 reclaim, and shorts covering into thin weekend liquidity —
// with a checkable invalidation: a daily close below $1,243 kills the thesis.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "ETH closes tomorrow at $1,450. Today it swept $1,243 after a record $3.76B of crypto liquidations on Dec 4 flushed leveraged longs, then reclaimed $1,300 — the Dec 4 low — on heavy volume. Forced sellers are exhausted; what is left is shorts covering into thin weekend liquidity and dip buyers defending a round number that already held once. Wrong if ETH closes the day below $1,243: a new low means the flush is not finished and the bounce thesis is dead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
