// The Excuse You Blurt Out After Wiping Production — make.fun one-liner entry (Variant C).
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: a blurted deflection that collapses on itself — the speaker opens
// with "In my defense", blames the staging banner's color, then admits the
// replica was already three hours behind, so the excuse itself reveals a
// second disaster and there is no rescue copy coming.
// Variant C angle: "blurted deflection with heart" — the deflection is what
// incriminates the speaker; the humor is accidental honesty, not absurdity.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `In my defense the staging banner was the same color as production, and the replica was already three hours behind anyway.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
