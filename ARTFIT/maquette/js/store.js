const products = [
  { id: 1, category: 'Vestes', name: 'Bomber Cyberpunk Noir', price: 1250, icon: '🧥', badge: 'Vue 3D 360°' },
  { id: 2, category: 'Pantalons', name: 'Pantalon Cargo Tech', price: 850, icon: '👖', badge: 'Vue 3D 360°' },
  { id: 3, category: 'Hauts', name: 'T-Shirt Oversize Blanc', price: 390, icon: '👕', badge: 'Nouvelle pièce' }
];

let activeCategory = 'Tous';
let searchTerm = '';
let cart = [];
let selectedProduct = products[0];

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const productModal = document.getElementById('productModal');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');

function renderProducts() {
  const visibleProducts = products.filter(product => {
    const categoryMatch = activeCategory === 'Tous' || product.category === activeCategory;
    const searchMatch = product.name.toLowerCase().includes(searchTerm);
    return categoryMatch && searchMatch;
  });

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="card-image">
        <span>${product.icon}</span>
        <span class="card-badge">${product.badge}</span>
      </div>
      <div class="card-body">
        <span class="card-category">${product.category}</span>
        <h3 class="card-title">${product.name}</h3>
        <div class="card-footer">
          <strong class="card-price">${product.price.toLocaleString('fr-FR')} <small>MAD</small></strong>
          <button class="card-button" type="button" data-product-id="${product.id}">Voir en 3D</button>
        </div>
      </div>
    </article>
  `).join('');

  if (visibleProducts.length === 0) {
    productGrid.innerHTML = '<p style="grid-column:1/-1;color:var(--muted);text-align:center;padding:40px 0">Aucun vêtement trouvé.</p>';
  }
}

function openProduct(product) {
  selectedProduct = product;
  document.getElementById('modalTitle').textContent = `${product.name} — Vue 3D`;
  document.getElementById('modalCategory').textContent = product.category;
  document.getElementById('modalName').textContent = product.name;
  document.getElementById('modalPrice').textContent = `${product.price.toLocaleString('fr-FR')} MAD`;
  document.getElementById('viewerGarment').textContent = product.icon;
  productModal.classList.add('open');
  productModal.setAttribute('aria-hidden', 'false');
}

function closeProduct() {
  productModal.classList.remove('open');
  productModal.setAttribute('aria-hidden', 'true');
}

function openCart() {
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  overlay.classList.add('open');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  overlay.classList.remove('open');
}

function updateCart() {
  document.getElementById('cartCount').textContent = cart.length;
  const cartItems = document.getElementById('cartItems');

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide.</p>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div><strong>${item.name}</strong><br><small>Réservation 60 min</small></div>
        <strong>${item.price.toLocaleString('fr-FR')} MAD</strong>
      </div>
    `).join('');
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById('cartSubtotal').textContent = `${total.toLocaleString('fr-FR')} MAD`;
}

document.querySelector('.menu-toggle').addEventListener('click', event => {
  const menu = document.querySelector('.nav-menu');
  const isOpen = menu.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener('input', event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

productGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-product-id]');
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.productId));
  openProduct(product);
});

document.getElementById('hero3D').addEventListener('click', () => openProduct(products[0]));
document.getElementById('closeModal').addEventListener('click', closeProduct);
productModal.addEventListener('click', event => {
  if (event.target === productModal) closeProduct();
});

document.querySelectorAll('.size-list button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.size-list button').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
  });
});

document.getElementById('addToCart').addEventListener('click', () => {
  cart.push(selectedProduct);
  updateCart();
  closeProduct();
  openCart();
});

document.getElementById('openCart').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeProduct();
    closeCart();
  }
});

renderProducts();
updateCart();
