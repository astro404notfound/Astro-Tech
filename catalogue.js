const filterButtons = document.querySelectorAll('.filter-button');
const catalogueCards = document.querySelectorAll('.catalogue-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;
    catalogueCards.forEach((card) => {
      const visible = filter === 'all' || card.dataset.type === filter;
      card.classList.toggle('is-hidden', !visible);
    });
  });
});
