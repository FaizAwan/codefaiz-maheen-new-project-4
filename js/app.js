/* Simple cart handling with localStorage */
const productGrid = document.getElementById('productGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const closeThank = document.getElementById('closeThank');
const cartCount = document.getElementById('cartCount');
const cartItemsDiv = document.getElementById('cartItems');
const cartTotalSpan = document.getElementById('cartTotal');
const yearSpan = document.getElementById('year');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

/* Render static product cards (already in HTML) */
function renderProducts() {
    // No dynamic rendering needed – static HTML already contains product cards.
}

/* Save cart to localStorage */
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

/* Update cart item count badge */
function updateCartCount() {
    cartCount.textContent = cart.length;
}

/* Add product to cart */
function addToCart(product) {
    cart.push(product);
    saveCart();
}

/* Render cart modal contents */
function renderCart() {
    cartItemsDiv.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <span>${item.name}</span>
            <span>PKR ${item.price}</span>
            <button data-index="${index}" class="remove-btn">Remove</button>
        `;
        cartItemsDiv.appendChild(div);
        total += item.price;
    });
    cartTotalSpan.textContent = 'PKR ' + total;
}

/* Open & close modal helpers */
function openModal(modal) {
    modal.classList.remove('hidden');
}
function closeModal(modal) {
    modal.classList.add('hidden');
}

/* Event Listeners */
productGrid.addEventListener('click', e => {
    if (e.target.classList.contains('add-to-cart')) {
        const card = e.target.closest('.product-card');
        const name = card.querySelector('h3').textContent;
        const priceText = card.querySelector('.price').textContent.replace(/[^\d]/g, '');
        const price = parseInt(priceText, 10);
        addToCart({ name, price });
    }
});

cartBtn?.addEventListener('click', () => {
    renderCart();
    openModal(cartModal);
});
closeCart?.addEventListener('click', () => closeModal(cartModal));
checkoutBtn?.addEventListener('click', () => {
    closeModal(cartModal);
    openModal(checkoutModal);
});
closeCheckout?.addEventListener('click', () => closeModal(checkoutModal));
closeThank?.addEventListener('click', () => closeModal(checkoutModal));

/* Initial setup */
updateCartCount();
yearSpan.textContent = new Date().getFullYear();