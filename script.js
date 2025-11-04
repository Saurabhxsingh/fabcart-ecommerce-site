// Add to top
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Update header
function updateHeader() {
    const actions = document.querySelector('.header-actions');
    const existingUser = actions.querySelector('.user-menu');
    if (existingUser) existingUser.remove();

    if (currentUser) {
        const menu = document.createElement('div');
        menu.className = 'user-menu';
        menu.style.cssText = 'position:relative; display:inline-block; margin-left:1rem;';
        menu.innerHTML = `
            <button style="background:none; border:none; font-size:1.5rem; cursor:pointer; color:var(--dark);" aria-label="User menu">
                <i class="fas fa-user"></i>
            </button>
            <div style="display:none; position:absolute; right:0; background:white; min-width:180px; box-shadow:var(--shadow); border-radius:4px; z-index:100; top:100%;">
                <a href="profile.html" style="display:block; padding:.75rem 1rem; text-decoration:none; color:var(--dark);">Profile</a>
                <a href="#" id="logoutLink" style="display:block; padding:.75rem 1rem; text-decoration:none; color:var(--accent);">Logout</a>
            </div>
        `;
        actions.appendChild(menu);

        const btn = menu.querySelector('button');
        const dropdown = menu.querySelector('div');
        btn.addEventListener('click', () => dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block');
        menu.querySelector('#logoutLink').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            localStorage.removeItem('rememberUser');
            location.reload();
        });
    } else {
        const loginBtn = document.createElement('a');
        loginBtn.href = 'login.html';
        loginBtn.className = 'btn';
        loginBtn.textContent = 'Login';
        loginBtn.style.marginLeft = '1rem';
        actions.appendChild(loginBtn);
    }
}
updateHeader();

// Product data (Footwear)
const products = [
  {
    id: 1,
    name: "Classic White Sneakers",
    price: 2499,
    image: "https://images.summitmedia-digital.com/spotph/images/2020/04/03/classic-white-nylite-1585905563.jpg",
    category: "casual"
  },
  {
    id: 2,
    name: "Formal Black Leather Shoes",
    price: 3499,
    image: "https://tse1.mm.bing.net/th/id/OIP.CVkO3Cl1QEBgDr5LgJTLrQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "formal"
  },
  {
    id: 3,
    name: "Running Sports Shoes",
    price: 2999,
    image: "https://www.tennisnuts.com/images/product/full/F32293_F_beauty_B2C.jpg",
    category: "sports"
  },
  {
    id: 4,
    name: "Brown Leather Loafers",
    price: 2799,
    image: "https://cdn.shopify.com/s/files/1/0741/0529/1043/files/FH24_P_W_10021357_Cara_OakBrownLeather_0483.jpg?v=1721611726&width=800&crop=center",
    category: "formal"
  },
  {
    id: 5,
    name: "Casual Canvas Shoes",
    price: 1999,
    image: "https://tse3.mm.bing.net/th/id/OIP.J-UlmAy4wO5Z8mtl40_0GQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "casual"
  },
  {
    id: 6,
    name: "Red Running Sneakers",
    price: 3199,
    image: "https://img.ltwebstatic.com/images3_spmp/2025/01/03/f6/1735866555276ae6f455e5344e92e82a5f7b1a819f_thumbnail_900x.jpg",
    category: "sports"
  },
  {
    id: 7,
    name: "Tan Derby Shoes",
    price: 3899,
    image: "https://img.tatacliq.com/images/i4/658Wx734H/MP000000003870613_658Wx734H_20181101043019.jpeg",
    category: "formal"
  },
  {
    id: 8,
    name: "Slip-On Sneakers",
    price: 1899,
    image: "https://people.com/thmb/pp1JMDZ-jCTJpvoCmaZvKwPwgCg=/fit-in/1029x1300/filters:no_upscale():max_bytes(150000):strip_icc()/peo-slip-on-shoes-test-olukai-pehuea-womens-sneakers-taylor-fox-03-3a182eb4355b47dbb4094ac8d3216f0e.jpg",
    category: "casual"
  },
  {
    id: 9,
    name: "Grey Sports Trainers",
    price: 2599,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80",
    category: "sports"
  }
];



// Cart setup
let cart = [];
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const productsGrid = document.getElementById('productsGrid');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const contactForm = document.getElementById('contactForm');

document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    updateCartCount();
    setupEventListeners();
    setupSmoothScrolling();
    loadCart();
});

function setupEventListeners() {
    mobileMenuBtn.addEventListener('click', () => {
        const isExpanded = mainNav.classList.toggle('active');
        mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
    });

    cartIcon.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartModal);
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) closeCartModal();
    });

    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => mainNav.classList.remove('active'));
    });

    if (contactForm) contactForm.addEventListener('submit', handleContactForm);
}

function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

function displayProducts() {
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
    document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', addToCart));
}

function addToCart(e) {
    const btn = e.target.closest('.add-to-cart');
    const id = parseInt(btn.getAttribute('data-id'));
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });

    updateCartCount();
    showCartNotification();
    saveCart();
}

function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = total;
}

function showCartNotification() {
    const notif = document.createElement('div');
    notif.textContent = 'Item added to cart!';
    notif.style.cssText = 'position:fixed;bottom:20px;right:20px;background:var(--primary);color:white;padding:10px 20px;border-radius:4px;z-index:1001;box-shadow:0 4px 12px rgba(0,0,0,0.15);transition:var(--transition);';
    document.body.appendChild(notif);
    setTimeout(() => {
        notif.style.opacity = '0';
        notif.style.transform = 'translateY(20px)';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

function displayCartItems() {
    cartItems.innerHTML = cart.length === 0 ? `
        <div class="empty-cart">
            <i class="fas fa-shopping-cart"></i>
            <p>Your cart is empty</p>
        </div>` : '';

    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-image"><img src="${item.image}" alt="${item.name}"></div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                </div>
                <button class="remove-item" data-id="${item.id}">Remove</button>
            </div>
        `;
        cartItems.appendChild(div);
    });

    document.querySelectorAll('.decrease').forEach(btn => btn.addEventListener('click', decreaseQuantity));
    document.querySelectorAll('.increase').forEach(btn => btn.addEventListener('click', increaseQuantity));
    document.querySelectorAll('.remove-item').forEach(btn => btn.addEventListener('click', removeItem));
    updateCartTotal();
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = `₹${total.toLocaleString()}`;
}

function decreaseQuantity(e) { updateQuantity(e, -1); }
function increaseQuantity(e) { updateQuantity(e, 1); }

function updateQuantity(e, change) {
    const id = parseInt(e.target.getAttribute('data-id'));
    const item = cart.find(i => i.id === id);
    item.quantity += change;
    if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
    updateCartCount();
    displayCartItems();
    saveCart();
}

function removeItem(e) {
    const id = parseInt(e.target.getAttribute('data-id'));
    cart = cart.filter(i => i.id !== id);
    updateCartCount();
    displayCartItems();
    saveCart();
}

function openCart() {
    cartModal.style.display = 'block';
    setTimeout(() => cartModal.classList.add('active'), 10);
    displayCartItems();
    document.querySelector('.checkout-btn').onclick = () => {
        window.location.href = 'checkout.html';
    };
}

function closeCartModal() {
    cartModal.classList.remove('active');
    setTimeout(() => cartModal.style.display = 'none', 300);
}

function handleContactForm(e) {
    e.preventDefault();
    alert('Thank you for contacting FabCart Footwear! We’ll get back to you soon.');
    e.target.reset();
}

// localStorage functions
function saveCart() {
    localStorage.setItem('fabCartFootwear', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('fabCartFootwear');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}
