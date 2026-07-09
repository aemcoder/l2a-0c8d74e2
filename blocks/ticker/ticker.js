export default async function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const words = [...row.children]
    .map((cell) => cell.textContent.trim())
    .filter(Boolean);

  row.remove();

  const buildSet = (hidden) => {
    const frag = document.createDocumentFragment();
    words.forEach((word) => {
      const span = document.createElement('span');
      span.textContent = word;
      if (hidden) span.setAttribute('aria-hidden', 'true');
      frag.append(span);

      const sep = document.createElement('span');
      sep.className = 'ticker-sep';
      sep.textContent = '\u00b7';
      sep.setAttribute('aria-hidden', 'true');
      frag.append(sep);
    });
    return frag;
  };

  const track = document.createElement('div');
  track.className = 'ticker-track';
  // Duplicate the word list once so translateX(-50%) creates a seamless loop.
  track.append(buildSet(false));
  track.append(buildSet(true));

  block.append(track);
  block.setAttribute('aria-hidden', 'true');
}
