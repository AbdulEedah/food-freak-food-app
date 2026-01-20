// ------------------ GLOBAL VARIABLES ------------------
const cart = JSON.parse(localStorage.getItem('cart')) || [];
const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
const cartCountEl = document.querySelector('#cart-count');
const foodGrid = document.querySelector('#foodGrid');
const modal = document.querySelector('.modal');
const modalContent = document.querySelector('.modal-content');

// ------------------ SAMPLE FOOD DATA ------------------
const foodData = [
    {
        id: 1,
        name: 'Jollof Rice',
        description: 'Classic Nigerian Jollof, spicy & tasty',
        price: 2500,
        image: 'images/jollof.jpg',
        rating: 4.5,
        cuisine: 'local'
    },
    {
        id: 2,
        name: 'Fried Plantain',
        description: 'Sweet & golden fried plantains',
        price: 1200,
        image: 'images/plantain.jpg',
        rating: 4.2,
        cuisine: 'local'
    },
    {
        id: 3,
        name: 'Spaghetti Carbonara',
        description: 'Creamy Italian pasta delight',
        price: 3500,
        image: 'images/carbonara.jpg',
        rating: 4.7,
        cuisine: 'international'
    }
    // Add more dishes here
];

// ------------------ RENDER FOOD CARDS ------------------
function renderFoodCards(data) {
    foodGrid.innerHTML = '';
    data.forEach(item => {
        const isFav = favorites.includes(item.id) ? 'active' : '';
        const card = document.createElement('div');
        card.classList.add('food-card');
        card.innerHTML = `
            <div class="food-image-wrapper">
                <img src="${item.image}" alt="${item.name}" class="food-image">
                <button class="favorite-btn ${isFav}" data-id="${item.id}">❤️</button>
            </div>
            <div class="food-details">
                <div class="food-header">
                    <span class="food-name">${item.name}</span>
                    <span class="rating">⭐ ${item.rating}</span>
                </div>
                <p class="food-description">${item.description}</p>
                <div class="food-footer">
                    <span class="food-price">₦${item.price}</span>
                    <button class="add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
                </div>
            </div>
        `;
        foodGrid.appendChild(card);
    });
    updateCartCount();
}

// ------------------ CART MANAGEMENT ------------------
function addToCart(id) {
    const item = foodData.find(f => f.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function removeFromCart(id) {
    const index = cart.findIndex(c => c.id === id);
    if (index > -1) {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
    }
}

function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountEl) cartCountEl.textContent = total;
}

// ------------------ FAVORITES MANAGEMENT ------------------
function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderFoodCards(foodData);
}

// ------------------ MODAL MANAGEMENT ------------------
function openModal(contentHTML) {
    modalContent.innerHTML = contentHTML;
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
});

// ------------------ SEARCH & FILTER ------------------
const searchInput = document.querySelector('#searchInput');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = foodData.filter(item => item.name.toLowerCase().includes(query));
        renderFoodCards(filtered);
    });
}

// ------------------ PAYSTACK INTEGRATION ------------------
function payWithPaystack() {
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100; // in kobo
    const handler = PaystackPop.setup({
        key: 'YOUR_PAYSTACK_PUBLIC_KEY', // replace with your key
        email: 'customer@example.com', // dynamically set from user profile
        amount: totalAmount,
        currency: 'NGN',
        ref: `SSKILLLET-${Math.floor(Math.random() * 1000000000)}`,
        callback: function(response){
            alert('Payment complete! Reference: ' + response.reference);
            cart.length = 0;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            closeModal();
        },
        onClose: function(){
            alert('Payment cancelled.');
        }
    });
    handler.openIframe();
}

// ------------------ EVENT LISTENERS ------------------
document.addEventListener('click', e => {
    if (e.target.classList.contains('add-to-cart-btn')) {
        addToCart(parseInt(e.target.dataset.id));
    }
    if (e.target.classList.contains('favorite-btn')) {
        toggleFavorite(parseInt(e.target.dataset.id));
    }
});

// ------------------ INITIAL RENDER ------------------
renderFoodCards(foodData);
