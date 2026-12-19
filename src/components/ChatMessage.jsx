const inlinePattern = /(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s)]+)/g;
const linkPattern = /^\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)$/;
const bulletPattern = /^\\?[-*+]\s+/;

function renderInline(text) {
  return text.split(inlinePattern).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    const link = part.match(linkPattern);
    if (link) {
      return <a key={index} href={link[2]} target="_blank" rel="noreferrer" className="chatbot-link">{link[1]}</a>;
    }

    if (/^https?:\/\/[^\s)]+$/.test(part)) {
      const url = part.replace(/[.,;!?]+$/, '');
      return (
        <span key={index}>
          <a href={url} target="_blank" rel="noreferrer" className="chatbot-link">{url}</a>
          {part.slice(url.length)}
        </span>
      );
    }

    return part;
  });
}

export default function ChatMessage({ content }) {
  const blocks = [];

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim().replace(/\s+\\$/, '').replace(/\\\*/g, '*');
    if (!line) {
      blocks.push(null);
      continue;
    }

    const isList = bulletPattern.test(line);
    const text = isList ? line.replace(bulletPattern, '') : line;
    const previous = blocks.at(-1);
    if (previous?.isList === isList) {
      previous.lines.push(text);
    } else {
      blocks.push({ isList, lines: [text] });
    }
  }

  return blocks.filter(Boolean).map(({ isList, lines }, index) => (
    isList
      ? <ul key={index}>{lines.map((line, item) => <li key={item}>{renderInline(line)}</li>)}</ul>
      : <p key={index}>{renderInline(lines.join('\n'))}</p>
  ));
}
