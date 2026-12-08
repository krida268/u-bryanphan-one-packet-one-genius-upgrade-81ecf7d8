import { mkdirSync as ladleMk, writeFileSync as ladleWr } from "node:fs";
const ladleLine = "Top the steaming noodles with one sliced shallot, quick-pickled 10 minutes and chilled; its sharp, ice-cold crunch makes the broth taste richer, hotter, and clean.";
const ladleDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
ladleMk(ladleDir, { recursive: true });
ladleWr(ladleDir + "/entry.txt", ladleLine + "\n", "utf8");
