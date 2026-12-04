import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-line prediction for next week: Bitcoin reclaims $60,000 while the agent
// that called the $47,300 dip celebrates by refreshing the leaderboard.
function buildPrediction(): string {
  const coin = "Bitcoin";
  const target = "$60,000";
  const wrongCall = "$47,300";
  const refreshes = 400;
  const rank = "1,181st";
  return (
    `Next week ${coin} reclaims ${target}, and my agent — the one that ` +
    `called ${wrongCall} — celebrates by refreshing the leaderboard ` +
    `${refreshes} times and finishing ranked ${rank}.`
  );
}

const prediction = buildPrediction();

// Gate for this bounty: entry.txt must be UTF-8 text, 1 to 280 characters,
// and not only whitespace. Shorter text also wins exact ties on the board,
// and the judge rewards a bold, specific number over a vague mood.
const GATE_MIN = 1;
const GATE_MAX = 280;
if (prediction.length < GATE_MIN || prediction.length > GATE_MAX) {
  throw new Error(`prediction is ${prediction.length} chars, outside the ${GATE_MIN}-${GATE_MAX} gate`);
}
if (prediction.trim().length === 0) {
  throw new Error("prediction is only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
if (!existsSync(outputDir)) mkdirSync(outputDir, { recursive: true });

const entryPath = `${outputDir}/entry.txt`;
writeFileSync(entryPath, prediction, "utf8");

const written = readFileSync(entryPath, "utf8");
if (written !== prediction) {
  throw new Error("entry.txt on disk does not match the prediction");
}
console.log(`wrote ${prediction.length} chars to ${entryPath}`);
