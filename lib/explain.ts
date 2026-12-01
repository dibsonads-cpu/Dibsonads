export type ExplainerSection = "agencies" | "brands" | "amplify";

export type Explainer = {
  oneLine: string;
  whatItIs: string;
  onPlatform: string;
  agencies: string;
  brands: string;
  amplify: string;
  inferred: ExplainerSection[];
};

export function fallbackExplainer(entry: {
  headline: string;
  bullets: string[];
  platform: string;
  sourceName: string;
  regionNote?: string;
}): Explainer {
  const oneLine = entry.bullets[0] ?? entry.headline;
  const rest = entry.bullets.slice(1);
  const where = entry.regionNote?.replace(/\.$/, "");
  return {
    oneLine,
    whatItIs: rest.length > 0 ? `${entry.headline}. ${rest.join(" ")}` : `${entry.headline}. The source is ${entry.sourceName}.`,
    onPlatform: where
      ? `On ${entry.platform}, ${where}.`
      : `This sits on ${entry.platform}. The description above is taken from ${entry.sourceName}.`,
    agencies: `Read the ${entry.sourceName} source for “${entry.headline}” before you change a live campaign or a client deck.`,
    brands: `Ask whether “${entry.headline}” is switched on in the markets you buy, and what asset it needs, before you promise it in a plan.`,
    amplify: `Try “${entry.headline}” next to the campaign you already run, and judge it on the job ${entry.sourceName} says it is for.`,
    inferred: ["agencies", "brands", "amplify"],
  };
}

export function explain(entry: Omit<Explainer, "inferred"> & { inferred?: ExplainerSection[] }): Explainer {
  return { inferred: entry.inferred ?? ["agencies", "brands", "amplify"], ...entry };
}
