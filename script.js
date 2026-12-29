const dishes = [
  {
    name: 'Butter croissant',
    category: 'cakes-pastries',
    categoryLabel: 'Cakes & Pastries',
    description: 'Flaky, golden layers folded with rich cultured butter.',
    price: 120,
    emoji: '🥐',
    background: '#eee8d8',
    tag: 'Fresh from the oven'
  },
  {
    name: 'Cinnamon roll',
    category: 'cakes-pastries',
    categoryLabel: 'Cakes & Pastries',
    description: 'Soft, swirled dough with cinnamon sugar and vanilla glaze.',
    price: 150,
    emoji: '🥮',
    background: '#f0e2d9',
    tag: 'House favorite'
  },
  {
    name: 'Chocolate truffle pastry',
    category: 'cakes-pastries',
    categoryLabel: 'Cakes & Pastries',
    description: 'Dark chocolate sponge layered with silky ganache.',
    price: 180,
    emoji: '🍰',
    background: '#eee3d2',
    tag: 'Baked here'
  },
  {
    name: 'Red velvet slice',
    category: 'cakes-pastries',
    categoryLabel: 'Cakes & Pastries',
    description: 'Velvety cocoa cake with cream cheese frosting.',
    price: 180,
    emoji: '🍰',
    background: '#f0e5d8',
    tag: 'Customer favorite'
  },
  {
    name: 'Blueberry cheesecake',
    category: 'cakes-pastries',
    categoryLabel: 'Cakes & Pastries',
    description: 'Creamy baked cheesecake topped with blueberry compote.',
    price: 220,
    emoji: '🍰',
    background: '#e5e9e5',
    tag: 'Made in-house'
  },
  {
    name: 'Chocolate chip cookie',
    category: 'cookies-desserts',
    categoryLabel: 'Cookies & Desserts',
    description: 'A crisp edge, a soft center, and plenty of chocolate.',
    price: 120,
    emoji: '🍪',
    background: '#eee8d8',
    tag: 'Baked today'
  },
  {
    name: 'Fudgy brownie',
    category: 'cookies-desserts',
    categoryLabel: 'Cookies & Desserts',
    description: 'Deep chocolate brownie with a crackly top and soft middle.',
    price: 140,
    emoji: '🍫',
    background: '#e9dfd8',
    tag: 'Rich & fudgy'
  },
  {
    name: 'Almond biscotti',
    category: 'cookies-desserts',
    categoryLabel: 'Cookies & Desserts',
    description: 'Crunchy twice-baked biscuits with toasted almonds.',
    price: 180,
    emoji: '🍪',
    background: '#e9e8dc',
    tag: 'Perfect with coffee'
  },
  {
    name: 'Chocolate macarons',
    category: 'cookies-desserts',
    categoryLabel: 'Cookies & Desserts',
    description: 'Delicate almond shells filled with chocolate ganache.',
    price: 240,
    emoji: '🍥',
    background: '#f0e2d9',
    tag: 'Small batch'
  },
  {
    name: 'Lemon tart',
    category: 'cookies-desserts',
    categoryLabel: 'Cookies & Desserts',
    description: 'Buttery pastry shell with bright, tangy lemon curd.',
    price: 170,
    emoji: '🥧',
    background: '#e5eadc',
    tag: 'Bright & zesty'
  },
  {
    name: 'Cappuccino',
    category: 'drinks',
    categoryLabel: 'Drinks',
    description: 'A double espresso topped with silky steamed milk.',
    price: 180,
    emoji: '☕',
    background: '#eee3d2',
    tag: 'Barista-made'
  },
  {
    name: 'Hot chocolate',
    category: 'drinks',
    categoryLabel: 'Drinks',
    description: 'Rich cocoa blended with warm milk and a little sweetness.',
    price: 220,
    emoji: '☕',
    background: '#e9dfd8',
    tag: 'Cozy favorite'
  },
  {
    name: 'Cold coffee',
    category: 'drinks',
    categoryLabel: 'Drinks',
    description: 'Chilled coffee, creamy milk, and a touch of vanilla.',
    price: 200,
    emoji: '🥤',
    background: '#e5e9e5',
    tag: 'Served chilled'
  },
  {
    name: 'Fresh lemon iced tea',
    category: 'drinks',
    categoryLabel: 'Drinks',
    description: 'Black tea poured over ice with fresh lemon.',
    price: 150,
    emoji: '🍹',
    background: '#e5eadc',
    tag: 'Refreshing'
  },
  {
    name: 'Espresso',
    category: 'drinks',
    categoryLabel: 'Drinks',
    description: 'A bold, smooth shot of freshly pulled espresso.',
    price: 120,
    emoji: '☕',
    background: '#f0e5d8',
    tag: 'Freshly pulled'
  }
];

const menuGrid = document.querySelector('#menu-grid');
const categoryButtons = document.querySelectorAll('.category-button');
const orderStatus = document.querySelector('#order-status');
const orderTotal = document.querySelector('#order-total');
const clearOrderButton = document.querySelector('#clear-order');
const orderButton = document.querySelector('#order-button');
const orderDetailsToggle = document.querySelector('#order-details-toggle');
const orderDetails = document.querySelector('#order-details');
const getBillButton = document.querySelector('#get-bill');
const dishPreview = document.querySelector('#dish-preview');
const dishPreviewArt = document.querySelector('#dish-preview-art');
const dishPreviewEmoji = document.querySelector('#dish-preview-emoji');
const dishPreviewTitle = document.querySelector('#dish-preview-title');
const dishPreviewClose = document.querySelector('.dish-preview-close');
const order = new Map();
let currentCategory = 'all';

function renderDishes(category = 'all') {
  currentCategory = category;
  const visibleDishes = category === 'all'
    ? dishes
    : dishes.filter((dish) => dish.category === category);

  menuGrid.innerHTML = visibleDishes.map((dish) => {
    const index = dishes.indexOf(dish);
    const quantity = order.get(index) || 0;
    return `
      <article class="menu-card">
        <div class="dish-art" style="--dish-bg: ${dish.background}">
          <span class="dish-tag">${dish.tag}</span>
          <button class="dish-image-button" type="button" data-preview-index="${index}" aria-label="View ${dish.name} picture">
            <span class="dish-emoji" aria-hidden="true">${dish.emoji}</span>
          </button>
        </div>
        <div class="dish-info">
          <div class="dish-title-row">
            <h3 class="dish-title">${dish.name}</h3>
            <span class="dish-price">₹${dish.price}</span>
          </div>
          <p class="dish-description">${dish.description}</p>
          <div class="dish-actions">
            <button class="dish-action" type="button" data-order-action="add" data-dish-index="${index}" aria-label="Add ${dish.name} to your order">
              <span aria-hidden="true">+</span> ADD TO ORDER
            </button>
            <button class="dish-action remove-action" type="button" data-order-action="remove" data-dish-index="${index}" aria-label="Remove one ${dish.name} from your order" ${quantity === 0 ? 'disabled' : ''}>
              <span aria-hidden="true">−</span> REMOVE
            </button>
            <span class="dish-quantity">${quantity > 0 ? `${quantity} in order` : ''}</span>
          </div>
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
  orderTotal.textContent = `₹${total}`;
  clearOrderButton.disabled = quantity === 0;
  orderButton.disabled = quantity === 0;
  orderDetailsToggle.disabled = quantity === 0;
  orderDetails.innerHTML = [...order.entries()].map(([index, count]) => {
    const dish = dishes[index];
    return `
      <div class="order-detail-row">
        <span>${dish.name} × ${count}</span>
        <strong>₹${dish.price * count}</strong>
      </div>`;
  }).join('');

  if (quantity === 0) {
    orderDetails.hidden = true;
    orderDetailsToggle.setAttribute('aria-expanded', 'false');
  }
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
  const previewButton = event.target.closest('[data-preview-index]');
  if (previewButton) {
    const dish = dishes[Number(previewButton.dataset.previewIndex)];
    dishPreviewEmoji.textContent = dish.emoji;
    dishPreviewTitle.textContent = dish.name;
    dishPreviewArt.style.setProperty('--dish-bg', dish.background);
    dishPreview.showModal();
    return;
  }

  const button = event.target.closest('[data-order-action]');
  if (!button) return;

  const index = Number(button.dataset.dishIndex);
  const quantity = order.get(index) || 0;
  if (button.dataset.orderAction === 'add') {
    order.set(index, quantity + 1);
  } else if (button.dataset.orderAction === 'remove' && quantity > 0) {
    if (quantity === 1) {
      order.delete(index);
    } else {
      order.set(index, quantity - 1);
    }
  } else {
    return;
  }

  updateOrder();
  renderDishes(currentCategory);
  const updatedButton = menuGrid.querySelector(
    `[data-order-action="${button.dataset.orderAction}"][data-dish-index="${index}"]`
  );
  if (updatedButton) updatedButton.focus();
});

orderDetailsToggle.addEventListener('click', () => {
  const expanded = orderDetailsToggle.getAttribute('aria-expanded') !== 'true';
  orderDetailsToggle.setAttribute('aria-expanded', String(expanded));
  orderDetails.hidden = !expanded;
});

orderButton.addEventListener('click', () => {
  orderDetailsToggle.setAttribute('aria-expanded', 'true');
  orderDetails.hidden = false;
  orderDetailsToggle.focus();
});

dishPreviewClose.addEventListener('click', () => {
  dishPreview.close();
});

dishPreview.addEventListener('click', (event) => {
  if (event.target === dishPreview) {
    dishPreview.close();
  }
});

clearOrderButton.addEventListener('click', () => {
  order.clear();
  updateOrder();
  renderDishes(currentCategory);
});

renderDishes();
updateOrder();
