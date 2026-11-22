/** Renders a headline with its last word in ruby, e.g. "TUTTI GLI <EPISODI>". */
export function AccentLast({ text }: { text: string }) {
  const i = text.trimEnd().lastIndexOf(' ');
  if (i < 0) return <span className="text-ruby">{text}</span>;
  return (
    <>
      {text.slice(0, i)} <span className="text-ruby">{text.slice(i + 1)}</span>
    </>
  );
}
