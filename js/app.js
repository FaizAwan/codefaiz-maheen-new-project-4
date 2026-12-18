/* Simple product data */
const products = [
    {
        id: 1,
        name: "Silk Floral Dress",
        price: 129.99,
        img: "./images/product1.jpg"
    },
    {
        id: 2,
        name: "Leather Handbag",
        price: 89.50,
        img: "./images/product2.jpg"
    },
    {
        id: 3,
        name: "Pearl Earrings",
        price: 45.00,
        img: "./images/product3.jpg"
    },
    {
        id: 4,
        name: "Wool Cardigan",
        price: 79.99,
        img: "./images/product4.jpg"
    }
];

/* Render products */
function renderProducts() {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${p.img}" alt="${p.name}">
            <div class="info">
                <h3>${p.name}</h3>
                <p class="price">$${p.price.toFixed(2)}</p>
                <button class="btn-primary add-to-cart" data-id="${p.id}">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

/* Cart handling */
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(id) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
    }
    saveCart();
}

/* Show cart modal */
function renderCart() {
    const list = document.getElementById('cartItems');
    list.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name} × ${item.qty}</span>
            <span>$${(item.price * item.qty).toFixed(2)}</span>
        `;
        list.appendChild(li);
        total += item.price * item.qty;
    });
    document.getElementById('cartTotal').textContent = total.toFixed(2);
}

/* Modal helpers */
function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
}
function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}

/* Event listeners */
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();

    // Add to cart buttons
    document.getElementById('productGrid').addEventListener('click', e => {
        if (e.target.classList.contains('add-to-cart')) {
            const id = parseInt(e.target.dataset.id, 10);
            addToCart(id);
        }
    });

    // Cart button
    document.getElementById('cartBtn').addEventListener('click', () => {
        renderCart();
        openModal('cartModal');
    });
    document.getElementById('closeCart').addEventListener('click', () => closeModal('cartModal'));

    // Checkout flow (demo)
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        closeModal('cartModal');
        openModal('checkoutModal');
        // clear cart for demo
        cart = [];
        saveCart();
    });
    document.getElementById('closeCheckout').addEventListener('click', () => closeModal('checkoutModal'));
    document.getElementById('closeThank').addEventListener('click', () => closeModal('checkoutModal'));

    // Footer year
    document.getElementById('year').textContent = new Date().getFullYear();
});