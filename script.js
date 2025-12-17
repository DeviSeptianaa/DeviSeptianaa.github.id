const products = [
    {
        id: 1,
        name: 'Beras Medium',
        price: 12200,
        image: 'images/rice_medium.png',
        unit: 'kg'
    },
    {
        id: 2,
        name: 'Beras Premium',
        price: 14400,
        image: 'images/rice_premium.png',
        unit: 'kg'
    },
    {
        id: 3,
        name: 'Jagung Manis',
        price: 4400,
        image: 'images/corn.png',
        unit: 'kg'
    },
    {
        id: 4,
        name: 'Cabe Rawit Merah',
        price: 80000,
        image: 'images/chili_rawit.png',
        unit: 'kg'
    },
    {
        id: 5,
        name: 'Cabe Merah Keriting',
        price: 38000,
        image: 'images/chili_keriting.png',
        unit: 'kg'
    },
    {
        id: 6,
        name: 'Kopi Arabika',
        price: 130000,
        image: 'images/arabika.jpg',
        unit: 'kg'
    }
];

// Konfigurasi Sosial Media (Silakan ganti link di bawah ini dengan link sosmed Anda)
const socialMedia = {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com"
};

let cart = [];

// DOM Elements
const productsGrid = document.querySelector('.products-grid');
const socialLinksContainer = document.getElementById('social-links'); // Add this line
const cartModal = document.querySelector('.cart-modal');
const backdrop = document.querySelector('.backdrop');
const cartIcon = document.querySelector('.cart-icon');
const closeCartBtn = document.querySelector('.close-cart');
const cartItemsContainer = document.querySelector('.cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.querySelector('.cart-count');
const checkoutBtn = document.querySelector('.checkout-btn');

// Initial Render
function init() {
    renderProducts();
    renderSocialMedia();
    updateCartIcon();
}

// Render Social Media
function renderSocialMedia() {
    if (!socialLinksContainer) return;

    const platforms = [
        { key: 'facebook', icon: 'fab fa-facebook' },
        { key: 'instagram', icon: 'fab fa-instagram' },
        { key: 'tiktok', icon: 'fab fa-tiktok' },
        { key: 'youtube', icon: 'fab fa-youtube' }
    ];

    socialLinksContainer.innerHTML = platforms.map(platform => {
        const url = socialMedia[platform.key];
        if (url) {
            return `<a href="${url}" target="_blank" style="color:white;"><i class="${platform.icon}"></i></a>`;
        }
        return '';
    }).join('');
}

// Render Products
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">Rp ${product.price.toLocaleString('id-ID')} / ${product.unit}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

// Add to Cart
window.addToCart = function (productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    openCart();
};

// Update Cart UI
function updateCartUI() {
    // Update Cart Items
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details" style="flex:1;">
                <h4>${item.name}</h4>
                <div class="item-price">Rp ${item.price.toLocaleString('id-ID')}</div>
                <div class="item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="qty-btn" onclick="removeItem(${item.id})" style="border:none; color:red;">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `Rp ${total.toLocaleString('id-ID')}`;

    // Update Badge
    updateCartIcon();
}

function updateCartIcon() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
}

// Update Quantity
window.updateQuantity = function (productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeItem(productId);
        } else {
            updateCartUI();
        }
    }
};

// Remove Item
window.removeItem = function (productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

// Checkout to WhatsApp
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return alert('Keranjang belanja kosong!');

    const phoneNumber = '6285727300137';
    let message = 'Halo Farmlink, saya ingin memesan:\n\n';

    cart.forEach(item => {
        message += `- ${item.name} (${item.quantity} ${item.unit}) : Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\nTotal: Rp ${total.toLocaleString('id-ID')}`;
    message += `\n\nMohon info selanjutnya ya. Terima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
});

// Modal Controls
function openCart() {
    cartModal.classList.add('active');
    backdrop.classList.add('active');
}

function closeCart() {
    cartModal.classList.remove('active');
    backdrop.classList.remove('active');
}

cartIcon.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
backdrop.addEventListener('click', closeCart);

// Init
init();
