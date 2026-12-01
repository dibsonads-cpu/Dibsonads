import { updates } from "../lib/updates";

const fields = ["oneLine", "whatItIs", "onPlatform", "agencies", "brands", "amplify"] as const;
const problems: string[] = [];
const loweredMarket = /\bunited (states|kingdom)\b/;

for (const field of fields) {
  const seen = new Map<string, string>();
  for (const item of updates) {
    const text = item.explainer[field].trim();
    if (!text) problems.push(`${item.slug} ${field} is empty`);
    const previous = seen.get(text);
    if (previous) problems.push(`${item.slug} ${field} is identical to ${previous}`);
    else seen.set(text, item.slug);
    if (loweredMarket.test(text)) problems.push(`${item.slug} ${field} lowercases a market name`);
  }
}

for (const item of updates) {
  if (item.explainer.oneLine.trim() === item.explainer.whatItIs.trim()) {
    problems.push(`${item.slug} what it is repeats the one-line summary`);
  }
  for (const market of item.markets) {
    if (loweredMarket.test(market)) problems.push(`${item.slug} market line lowercases a market name: ${market}`);
  }
}

console.log(`explainers ${updates.length}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
