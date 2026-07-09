export default async function decorate(block) {
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const [questionCell, answerCell] = cells;
    if (!questionCell || !answerCell) return;

    const questionText = questionCell.textContent.trim();

    const button = document.createElement('button');
    button.className = 'accordion-question';
    button.setAttribute('aria-expanded', 'false');
    button.type = 'button';

    const label = document.createElement('span');
    label.textContent = questionText;

    const icon = document.createElement('span');
    icon.className = 'accordion-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '+';

    button.append(label, icon);

    answerCell.className = 'accordion-answer';

    questionCell.replaceWith(button);

    button.addEventListener('click', () => {
      const isOpen = row.classList.contains('is-open');
      row.classList.toggle('is-open', !isOpen);
      button.setAttribute('aria-expanded', String(!isOpen));
      if (!isOpen) {
        answerCell.style.maxHeight = `${answerCell.scrollHeight + 40}px`;
      } else {
        answerCell.style.maxHeight = '0px';
      }
    });
  });
}
