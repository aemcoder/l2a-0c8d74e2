export default function decorate(block) {
  const rows = [...block.children];
  const navRow = rows.shift();
  if (!navRow) return;

  const tabNames = [...navRow.children].map((cell) => cell.textContent.trim());
  navRow.remove();

  // Group remaining rows (cards) by their tab name, which is authored
  // in the first cell of each row.
  const groups = new Map();
  rows.forEach((row) => {
    const cells = [...row.children];
    const name = cells[0]?.textContent.trim();
    if (!name) return;
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(cells);
    row.remove();
  });

  const nav = document.createElement('div');
  nav.className = 'tabs-nav';
  nav.setAttribute('role', 'tablist');

  const panels = document.createElement('div');
  panels.className = 'tabs-panels';

  tabNames.forEach((name, i) => {
    const id = `tabs-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tabs-tab';
    btn.textContent = name;
    btn.id = `${id}-tab`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-controls', id);
    btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    if (i === 0) btn.classList.add('is-active');
    nav.append(btn);

    const pane = document.createElement('div');
    pane.className = 'tabs-pane';
    pane.id = id;
    pane.setAttribute('role', 'tabpanel');
    pane.setAttribute('aria-labelledby', `${id}-tab`);
    if (i === 0) {
      pane.classList.add('is-active');
    } else {
      pane.hidden = true;
    }

    const grid = document.createElement('div');
    grid.className = 'tabs-grid';

    (groups.get(name) || []).forEach((cells) => {
      const [, imgCell, textCell, linkCell] = cells;
      const picture = imgCell?.querySelector('picture');
      const tag = textCell?.querySelector('.tag');
      const heading = textCell?.querySelector('h3');
      const desc = textCell ? [...textCell.querySelectorAll('p')].find((p) => !p.classList.contains('tag')) : null;
      const link = linkCell?.querySelector('a');
      const href = link ? link.getAttribute('href') : '#';

      const card = document.createElement('a');
      card.className = 'tabs-card';
      card.href = href;

      const imageWrap = document.createElement('div');
      imageWrap.className = 'tabs-card-image';
      if (picture) imageWrap.append(picture);
      card.append(imageWrap);

      const body = document.createElement('div');
      body.className = 'tabs-card-body';
      if (tag) {
        const pill = document.createElement('span');
        pill.className = 'tabs-card-tag';
        pill.textContent = tag.textContent.trim();
        body.append(pill);
      }
      if (heading) body.append(heading);
      if (desc) body.append(desc);
      card.append(body);

      grid.append(card);
    });

    pane.append(grid);
    panels.append(pane);
  });

  nav.addEventListener('click', (event) => {
    const btn = event.target.closest('.tabs-tab');
    if (!btn) return;

    [...nav.children].forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });

    [...panels.children].forEach((pane) => {
      const active = pane.id === btn.getAttribute('aria-controls');
      pane.classList.toggle('is-active', active);
      pane.hidden = !active;
    });
  });

  block.append(nav, panels);
}
