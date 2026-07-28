(() => {
  'use strict';
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Winnipeg',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  const currentDate = `${date.year}-${date.month}-${date.day}`;
  const newPricingActive = currentDate >= '2026-08-01';

  document.querySelectorAll('.price-card').forEach((card) => {
    const price = card.querySelector('.price');
    const note = card.querySelector('.price-note');
    if (!price || !note) return;

    if (newPricingActive) {
      price.textContent = card.dataset.newPrice;
      note.textContent = 'Current treatment fee';
    } else {
      price.textContent = card.dataset.oldPrice;
      note.textContent = `New fee August 1: ${card.dataset.newPrice}`;
    }
  });
})();
