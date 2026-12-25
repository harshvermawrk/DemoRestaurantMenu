const dishes = [
  {
    name: 'Whipped feta & honey',
    category: 'small-plates',
    categoryLabel: 'Small plate',
    description: 'Warm pita, local honey, lemon zest & a little chili crunch.',
    price: 12,
    emoji: '🧀',
    background: '#eee8d8',
    tag: 'A house favorite'
  },
  {
    name: 'Crispy garden greens',
    category: 'small-plates',
    categoryLabel: 'Small plate',
    description: 'Little gem, green goddess dressing, toasted sourdough crumbs.',
    price: 11,
    emoji: '🥗',
    background: '#e5eadc',
    tag: 'Vegetarian'
  },
  {
    name: 'Roasted tomato toast',
    category: 'small-plates',
    categoryLabel: 'Small plate',
    description: 'Slow-roasted tomatoes, whipped ricotta, basil on country bread.',
    price: 13,
    emoji: '🍅',
    background: '#f0e2d9',
    tag: 'Made for sharing'
  },
  {
    name: 'Sunday kind of pasta',
    category: 'mains',
    categoryLabel: 'Main',
    description: 'Hand-cut pappardelle, slow Sunday sauce, parmesan, fresh basil.',
    price: 24,
    emoji: '🍝',
    background: '#efe4d5',
    tag: 'Most loved'
  },
  {
    name: 'The really good burger',
    category: 'mains',
    categoryLabel: 'Main',
    description: 'Grass-fed beef, sharp cheddar, house pickles, golden fries.',
    price: 22,
    emoji: '🍔',
    background: '#eee3d2',
    tag: 'A house favorite'
  },
  {
    name: 'Crispy skin salmon',
    category: 'mains',
    categoryLabel: 'Main',
    description: 'Herby potato smash, charred lemon, whatever greens look good.',
    price: 27,
    emoji: '🐟',
    background: '#e5e9e5',
    tag: 'Fresh catch'
  },
  {
    name: 'Mushroom & farro bowl',
    category: 'mains',
    categoryLabel: 'Main',
    description: 'Roasted mushrooms, nutty farro, greens, lemon tahini.',
    price: 20,
    emoji: '🍄',
    background: '#ebe6dc',
    tag: 'Plant based'
  },
  {
    name: 'Olive oil cake',
    category: 'something-sweet',
    categoryLabel: 'Something sweet',
    description: 'Citrus-soaked, soft in the middle, finished with cream.',
    price: 10,
    emoji: '🍰',
    background: '#f0e5d8',
    tag: 'Baked here'
  },
  {
    name: 'Very good vanilla scoop',
    category: 'something-sweet',
    categoryLabel: 'Something sweet',
    description: 'Real vanilla bean, a little sea salt, a lot of nostalgia.',
    price: 7,
    emoji: '🍨',
    background: '#e9e8dc',
    tag: 'Vegetarian'
  },
  {
    name: 'Chocolate for the table',
    category: 'something-sweet',
    categoryLabel: 'Something sweet',
    description: 'Dark chocolate pot de crème, flaky salt, shortbread.',
    price: 11,
    emoji: '🍫',
    background: '#e9dfd8',
    tag: 'Gluten free'
  }
];

const menuGrid = document.querySelector('#menu-grid');
const categoryButtons = document.querySelectorAll('.category-button');
const orderStatus = document.querySelector('#order-status');
const orderTotal = document.querySelector('#order-total');
const clearOrderButton = document.querySelector('#clear-order');
const order = new Map();

function renderDishes(category = 'all') {
  const visibleDishes = category === 'all'
    ? dishes
    : dishes.filter((dish) => dish.category === category);

  menuGrid.innerHTML = visibleDishes.map((dish) => {
    const index = dishes.indexOf(dish);
    return `
      <article class="menu-card">
        <div class="dish-art" style="--dish-bg: ${dish.background}">
          <span class="dish-tag">${dish.tag}</span>
          <span class="dish-emoji" role="img" aria-label="${dish.name}">${dish.emoji}</span>
        </div>
        <div class="dish-info">
          <div class="dish-title-row">
            <h3 class="dish-title">${dish.name}</h3>
            <span class="dish-price">$${dish.price}</span>
          </div>
          <p class="dish-description">${dish.description}</p>
          <button class="dish-action" type="button" data-dish-index="${index}" aria-label="Add ${dish.name} to your order">
            <span aria-hidden="true">+</span> ADD TO ORDER
          </button>
        </div>
      </article>`;
  }).join('');
}

function updateOrder() {
  const quantity = [...order.values()].reduce((sum, count) => sum + count, 0);
  const total = [...order.entries()].reduce((sum, [index, count]) => {
    return sum + dishes[index].price * count;
  }, 0);

  orderStatus.textContent = quantity === 0
    ? 'Nothing on the order just yet'
    : `${quantity} ${quantity === 1 ? 'item' : 'items'} on your order`;
  orderTotal.textContent = `$${total}`;
  clearOrderButton.disabled = quantity === 0;
}

categoryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    categoryButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderDishes(button.dataset.category);
  });
});

menuGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-dish-index]');
  if (!button) return;

  const index = Number(button.dataset.dishIndex);
  order.set(index, (order.get(index) || 0) + 1);
  updateOrder();
});

clearOrderButton.addEventListener('click', () => {
  order.clear();
  updateOrder();
});

renderDishes();
updateOrder();
