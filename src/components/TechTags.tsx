export function TechTags({ tech }: { tech: string[] }) {
  if (tech.length === 0) {
    return <p className="text-xs text-dim">Tech stack to be added</p>;
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <li key={t} className="rounded-full border border-line/30 px-2.5 py-1 text-xs text-dim">
          {t}
        </li>
      ))}
    </ul>
  );
}
