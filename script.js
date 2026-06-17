// ============================================================
// FASHION STORE - script.js
// Covers: Products, Cart, Checkout, Login, Newsletter
// ============================================================

// ---------- Products Array (Objects) ----------
const products = [
    // Dresses
    { id: 1, name: 'Linen Wrap Dress', price: 68, category: 'Dresses', img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80' },
    { id: 8, name: 'Pleated Midi Skirt', price: 54, category: 'Dresses', img: 'https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=500&q=80' },
    // Outerwear
    { id: 2, name: 'Tailored Wool Coat', price: 145, category: 'Outerwear', img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&q=80' },
    // Tops
    { id: 3, name: 'Classic White Shirt', price: 42, category: 'Tops', img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&q=80' },
    { id: 7, name: 'Cashmere Sweater', price: 95, category: 'Tops', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80' },
    // Bottoms
    { id: 4, name: 'High-Waist Trousers', price: 58, category: 'Bottoms', img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&q=80' },
    // Shoes
    { id: 5, name: 'Suede Ankle Boots', price: 89, category: 'Shoes', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80' },
    // Accessories
    { id: 6, name: 'Leather Crossbody Bag', price: 76, category: 'Accessories', img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500&q=80' },
    { id: 9, name: 'Aviator Sunglasses', price: 48, category: 'Accessories', img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80' },
    { id: 10, name: 'Minimalist Wrist Watch', price: 135, category: 'Accessories', img: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80' },
    // Men's Wear
    { id: 11, name: "Men's Oxford Shirt", price: 55, category: "Men's Wear", img: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=500&q=80' },
    { id: 12, name: "Men's Slim Fit Jeans", price: 64, category: "Men's Wear", img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80' },
    // Casual
    { id: 13, name: 'Cotton Graphic Tee', price: 26, category: 'Casual', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80' },
    { id: 14, name: 'Relaxed Denim Jacket', price: 78, category: 'Casual', img: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&q=80' },
    // Streetwear
    { id: 15, name: 'Oversized Hoodie', price: 68, category: 'Streetwear', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80' },
    { id: 16, name: 'Chunky Street Sneakers', price: 112, category: 'Streetwear', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80' }
];

// ---------- Local Storage - Cart ----------
// Cart array: har item = { id, name, price, img, qty }
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

// Cart ko local storage mein save karo aur badge update karo
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

// Navbar badge update karo (cart item count)
function updateCartBadge() {
    const badge = document.getElementById('cart-count');
    if (!badge) return;
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = totalQty;
    badge.style.display = totalQty > 0 ? 'inline-block' : 'none';
}

// ============================================================
// HOME PAGE - Featured Products (index.html)
// ============================================================
if (document.getElementById('featured-products')) {
    // Sirf pehle 8 products featured section mein dikhao
    const featured = products.slice(0, 8);
    document.getElementById('featured-products').innerHTML = featured
        .map(p => buildProductCard(p))
        .join('');
}

// ============================================================
// PRODUCTS PAGE - Full grid + filters (products.html)
// ============================================================
let activeCategory = 'All';

if (document.getElementById('products')) {
    renderCategoryFilters();
    renderProducts();
}

// Category filter buttons banao
function renderCategoryFilters() {
    const filterEl = document.getElementById('category-filters');
    if (!filterEl) return;
    const categories = ['All', ...new Set(products.map(p => p.category))];
    filterEl.innerHTML = categories
        .map(cat => `<button class="filter-btn ${cat === activeCategory ? 'active' : ''}" onclick="setCategory('${cat}')">${cat}</button>`)
        .join('');
}

// Filter button click hone par category change karo
function setCategory(category) {
    activeCategory = category;
    renderCategoryFilters();
    renderProducts();
}

// Products grid render karo (filtered)
function renderProducts() {
    const el = document.getElementById('products');
    if (!el) return;
    const filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
    el.innerHTML = filtered.map(p => buildProductCard(p)).join('');
}

// Product card HTML banao (reusable function)
function buildProductCard(p) {
    return `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}" class="product-img">
            <div class="card-body">
                <div class="product-category">${p.category}</div>
                <div class="product-name">${p.name}</div>
                <div class="price mb-3">$${p.price}</div>
                <button class="btn btn-rose w-100" onclick="add(${p.id})">Add to Cart</button>
            </div>
        </div>
    `;
}

// ============================================================
// ADD TO CART
// ============================================================
function add(id) {
    // Product array se selected product find karo
    const product = products.find(x => x.id === id);
    if (!product) return;

    // Agar product pehle se cart mein hai to qty barhao, warna naya item push karo
    const existing = cart.find(x => x.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, img: product.img, qty: 1 });
    }

    saveCart();
    showToast(`${product.name} added to cart`);
}

// ============================================================
// CART PAGE (cart.html)
// ============================================================
if (document.getElementById('cart')) {
    renderCart();
}

function renderCart() {
    const cartEl = document.getElementById('cart');
    const summaryEl = document.getElementById('cart-summary');
    if (!cartEl) return;

    // Empty state
    if (cart.length === 0) {
        cartEl.innerHTML = `
            <div class="empty-state">
                <div style="font-size:3rem;">🛍️</div>
                <h4 class="mt-3">Your cart is empty</h4>
                <p>Looks like you haven't added anything yet.</p>
                <a href="products.html" class="btn btn-rose">Continue Shopping</a>
            </div>`;
        if (summaryEl) summaryEl.innerHTML = '';
        return;
    }

    // Cart items render karo
    cartEl.innerHTML = cart.map(item => `
        <div class="cart-item d-flex align-items-center gap-3 mb-3">
            <img src="${item.img}" alt="${item.name}">
            <div class="flex-grow-1">
                <div class="product-name">${item.name}</div>
                <div class="price">$${item.price}</div>
            </div>
            <div class="qty-controls d-flex align-items-center gap-2">
                <button class="btn btn-outline-secondary btn-sm" onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="btn btn-outline-secondary btn-sm" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
            <div class="price" style="min-width:70px;text-align:right;">$${(item.price * item.qty).toFixed(2)}</div>
            <button class="btn btn-sm btn-outline-rose" onclick="removeItem(${item.id})">Remove</button>
        </div>
    `).join('');

    // Order summary sidebar update karo
    if (summaryEl) {
        const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        const shipping = subtotal > 100 ? 0 : 8;
        const total = subtotal + shipping;
        summaryEl.innerHTML = `
            <h5 class="section-title mb-3">Order Summary</h5>
            <div class="order-line"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
            <div class="order-line"><span>Shipping</span><span>${shipping === 0 ? '<span class="text-success">Free</span>' : '$' + shipping.toFixed(2)}</span></div>
            <div class="order-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
            <a href="checkout.html" class="btn btn-rose w-100 mt-3">Proceed to Checkout</a>
        `;
    }
}

// Quantity change karo (+1 ya -1)
function changeQty(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    // Qty 0 ya usse kam ho to item hata do
    if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
    saveCart();
    renderCart();
}

// Ek item remove karo
function removeItem(id) {
    cart = cart.filter(x => x.id !== id);
    saveCart();
    renderCart();
}

// Poora cart clear karo
function clearCart() {
    if (cart.length === 0) { showToast('Cart is already empty'); return; }
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        saveCart();
        renderCart();
        showToast('Cart cleared');
    }
}

// ============================================================
// CHECKOUT PAGE (checkout.html)
// ============================================================
if (document.getElementById('checkout-summary')) {
    renderCheckoutSummary();
}

function renderCheckoutSummary() {
    const summaryEl = document.getElementById('checkout-summary');
    if (!summaryEl) return;

    if (cart.length === 0) {
        summaryEl.innerHTML = `<p class="text-muted">Your cart is empty. <a href="products.html">Go shopping</a>.</p>`;
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal > 100 ? 0 : 8;
    const total = subtotal + shipping;

    summaryEl.innerHTML = `
        ${cart.map(item => `
            <div class="order-line">
                <span>${item.name} &times; ${item.qty}</span>
                <span>$${(item.price * item.qty).toFixed(2)}</span>
            </div>
        `).join('')}
        <div class="order-line"><span>Shipping</span><span>${shipping === 0 ? '<span class="text-success">Free</span>' : '$' + shipping.toFixed(2)}</span></div>
        <div class="order-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
    `;
}

// Checkout form submit event listener
const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        placeOrder();
    });
}

// Checkout form validation aur order placement
function placeOrder() {
    const name    = document.getElementById('name');
    const email   = document.getElementById('email');
    const phone   = document.getElementById('phone');
    const address = document.getElementById('address');

    let valid = true;

    // Helper: error message dikhao ya hatao
    function setError(input, errorId, message) {
        const el = document.getElementById(errorId);
        if (!el) return;
        if (message) {
            el.textContent = message;
            input.classList.add('is-invalid');
            valid = false;
        } else {
            el.textContent = '';
            input.classList.remove('is-invalid');
        }
    }

    // Name validation
    setError(name, 'name-error', name.value.trim() === '' ? 'Full name is required.' : '');

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setError(email, 'email-error',
        email.value.trim() === '' ? 'Email is required.' :
        !emailRegex.test(email.value.trim()) ? 'Enter a valid email address.' : '');

    // Phone validation
    const phoneRegex = /^\+?[\d\s\-]{7,15}$/;
    setError(phone, 'phone-error',
        phone.value.trim() === '' ? 'Phone number is required.' :
        !phoneRegex.test(phone.value.trim()) ? 'Enter a valid phone number.' : '');

    // Address validation
    setError(address, 'address-error', address.value.trim() === '' ? 'Shipping address is required.' : '');

    // Cart empty check
    if (cart.length === 0) { showToast('Your cart is empty'); return; }

    if (!valid) return;

    // Cart clear karo aur success screen dikhao
    cart = [];
    saveCart();
    document.getElementById('checkout-form-wrapper').style.display = 'none';
    document.getElementById('order-success').style.display = 'block';
}

// ============================================================
// LOGIN PAGE (login.html)
// ============================================================
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        validateLogin();
    });
}

function validateLogin() {
    const email    = document.getElementById('email');
    const password = document.getElementById('password');
    let valid = true;

    function setError(input, errorId, message) {
        const el = document.getElementById(errorId);
        if (!el) return;
        if (message) {
            el.textContent = message;
            input.classList.add('is-invalid');
            valid = false;
        } else {
            el.textContent = '';
            input.classList.remove('is-invalid');
        }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setError(email, 'email-error',
        email.value.trim() === '' ? 'Email is required.' :
        !emailRegex.test(email.value.trim()) ? 'Enter a valid email address.' : '');

    // Password validation - minimum 6 characters
    setError(password, 'password-error',
        password.value === '' ? 'Password is required.' :
        password.value.length < 6 ? 'Password must be at least 6 characters.' : '');

    if (!valid) return;

    // Demo only - actual backend authentication nahi hai
    showToast('Logged in successfully!');
}

// ============================================================
// NEWSLETTER (sab pages par)
// ============================================================
function subscribeNewsletter(event) {
    event.preventDefault();
    const input = event.target.querySelector('input[type="email"]');
    if (!input || input.value.trim() === '') { showToast('Please enter your email'); return; }
    showToast("You're subscribed! 🎉");
    input.value = '';
}

// ============================================================
// TOAST NOTIFICATION
// ============================================================
function showToast(message) {
    let toast = document.getElementById('fs-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'fs-toast';
        Object.assign(toast.style, {
            position: 'fixed', bottom: '24px', right: '24px',
            background: '#2b2622', color: '#fff',
            padding: '12px 20px', borderRadius: '6px',
            fontSize: '0.9rem', boxShadow: '0 6px 18px rgba(0,0,0,0.2)',
            zIndex: '2000', opacity: '0', transition: 'opacity 0.25s ease',
            maxWidth: '280px'
        });
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    requestAnimationFrame(() => { toast.style.opacity = '1'; });
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2000);
}

// ============================================================
// INIT - page load hone par badge update karo
// ============================================================
document.addEventListener('DOMContentLoaded', updateCartBadge);