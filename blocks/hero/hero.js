export default async function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;
  const [imgCell, contentCell] = row.children;
  if (imgCell) imgCell.classList.add('hero-media');
  if (contentCell) contentCell.classList.add('hero-body');
}
