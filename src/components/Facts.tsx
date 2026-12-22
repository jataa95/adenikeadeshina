import type { Work } from "@/content/site";

export function Facts({ work }: { work: Work }) {
  const facts = [work.series, work.medium, work.size, work.year].filter(Boolean);
  if (!facts.length) return null;
  return <ul className="facts">{facts.map((f) => <li key={f}>{f}</li>)}</ul>;
}
