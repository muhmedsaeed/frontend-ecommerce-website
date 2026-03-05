// Sample Products Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 79.99,
        rating: 4.5,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80",
        description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
        specs: { color: "Black", material: "Plastic & Metal", warranty: "2 Years" }
    },
    {
        id: 2,
        name: "USB-C Cable",
        category: "accessories",
        price: 12.99,
        rating: 4.8,
        reviews: 256,
        image: "../images/3.png",
        description: "Durable USB-C cable with fast charging support up to 100W.",
        specs: { color: "White", length: "2 meters", warranty: "1 Year" }
    },
    {
        id: 3,
        name: "Laptop Stand",
        category: "home",
        price: 34.99,
        rating: 4.6,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=300&q=80",
        description: "Adjustable aluminum laptop stand for better ergonomics.",
        specs: { color: "Silver", material: "Aluminum", maxWeight: "15kg" }
    },
    {
        id: 4,
        name: "T-Shirt",
        category: "clothing",
        price: 24.99,
        rating: 4.3,
        reviews: 145,
        image: "../images/5.png",
        description: "Comfortable cotton t-shirt available in multiple colors.",
        specs: { color: "Blue", material: "100% Cotton", sizes: "XS-XXL" }
    },
    {
        id: 5,
        name: "Mechanical Keyboard",
        category: "electronics",
        price: 129.99,
        rating: 4.7,
        reviews: 203,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80",
        description: "RGB mechanical keyboard with Cherry MX switches.",
        specs: { color: "Black", switches: "Cherry MX Blue", layout: "Full Size" }
    },
    {
        id: 6,
        name: "Phone Case",
        category: "accessories",
        price: 19.99,
        rating: 4.4,
        reviews: 178,
        image: "../images/2.png",
        description: "Protective phone case with shock absorption.",
        specs: { color: "Black", material: "TPU", compatibility: "iPhone 15" }
    },
    {
        id: 7,
        name: "Desk Lamp",
        category: "home",
        price: 44.99,
        rating: 4.5,
        reviews: 92,
        image: "../images/7.png",
        description: "LED desk lamp with adjustable brightness and color temperature.",
        specs: { color: "White", power: "12W", brightness: "1000 Lumens" }
    },
    {
        id: 8,
        name: "Jeans",
        category: "clothing",
        price: 59.99,
        rating: 4.6,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80",
        description: "Classic blue jeans with comfortable fit.",
        specs: { color: "Blue", material: "Denim", sizes: "28-40" }
    },
    {
        id: 9,
        name: "Wireless Mouse",
        category: "electronics",
        price: 39.99,
        rating: 4.4,
        reviews: 167,
        image: "../images/3.png",
        description: "Ergonomic wireless mouse with precision tracking.",
        specs: { color: "Black", dpi: "3200", battery: "AA x 2" }
    },
    {
        id: 10,
        name: "Screen Protector",
        category: "accessories",
        price: 9.99,
        rating: 4.2,
        reviews: 98,
        image: "../images/2.png",
        description: "Tempered glass screen protector with easy installation.",
        specs: { color: "Clear", material: "Tempered Glass", thickness: "0.3mm" }
    },
    {
        id: 11,
        name: "Coffee Table",
        category: "home",
        price: 149.99,
        rating: 4.5,
        reviews: 76,
        image: "../images/5.png",
        description: "Modern wooden coffee table with storage.",
        specs: { color: "Brown", material: "Wood", dimensions: "100x50x45cm" }
    },
    {
        id: 12,
        name: "Hoodie",
        category: "clothing",
        price: 49.99,
        rating: 4.7,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80",
        description: "Comfortable cotton hoodie perfect for any season.",
        specs: { color: "Gray", material: "Cotton", sizes: "XS-XXL" }
    }
];

// Cart Management
class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
    }

    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ ...product, quantity });
        }
        this.save();
        this.updateCartCount();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
        this.updateCartCount();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.save();
            this.updateCartCount();
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    clear() {
        this.items = [];
        this.save();
        this.updateCartCount();
    }

    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const cartCountElements = document.querySelectorAll('#cartCount');
        const count = this.getItemCount();
        cartCountElements.forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'inline-block' : 'none';
        });
    }
}

// Wishlist Management
class Wishlist {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('wishlist')) || [];
    }

    addItem(product) {
        if (!this.items.find(item => item.id === product.id)) {
            this.items.push(product);
            this.save();
        }
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
    }

    isInWishlist(productId) {
        return this.items.some(item => item.id === productId);
    }

    clear() {
        this.items = [];
        this.save();
    }

    save() {
        localStorage.setItem('wishlist', JSON.stringify(this.items));
    }
}

// User Authentication
class Auth {
    constructor() {
        this.user = JSON.parse(localStorage.getItem('user')) || null;
    }

    login(email, password) {
        // Simple validation
        if (email && password && password.length >= 6) {
            this.user = {
                id: Date.now(),
                email: email,
                name: email.split('@')[0],
                loginTime: new Date()
            };
            this.save();
            this.updateUI();
            return true;
        }
        return false;
    }

    register(name, email, password) {
        if (name && email && password && password.length >= 6) {
            this.user = {
                id: Date.now(),
                name: name,
                email: email,
                phone: '',
                dob: '',
                registrationTime: new Date()
            };
            this.save();
            this.updateUI();
            return true;
        }
        return false;
    }

    logout() {
        this.user = null;
        localStorage.removeItem('user');
        this.updateUI();
    }

    isLoggedIn() {
        return this.user !== null;
    }

    getUser() {
        return this.user;
    }

    save() {
        if (this.user) {
            localStorage.setItem('user', JSON.stringify(this.user));
        }
    }

    updateUI() {
        const loginLink = document.getElementById('loginLink');
        const profileLink = document.getElementById('profileLink');
        const logoutLink = document.getElementById('logoutLink');
        const logoutBtn = document.getElementById('logoutBtn');

        if (this.isLoggedIn()) {
            if (loginLink) loginLink.style.display = 'none';
            if (profileLink) profileLink.style.display = 'block';
            if (logoutLink) logoutLink.style.display = 'block';
            if (logoutBtn) logoutBtn.style.display = 'block';
        } else {
            if (loginLink) loginLink.style.display = 'block';
            if (profileLink) profileLink.style.display = 'none';
            if (logoutLink) logoutLink.style.display = 'none';
            if (logoutBtn) logoutBtn.style.display = 'none';
        }
    }
}

// Global Instances
const cart = new Cart();
const wishlist = new Wishlist();
const auth = new Auth();

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    cart.updateCartCount();
    auth.updateUI();
});

// Logout function
function logout() {
    auth.logout();
    window.location.href = 'index.html';
}

// Generate star rating HTML
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star text-warning"></i>';
        } else if (i - rating < 1) {
            stars += '<i class="fas fa-star-half-alt text-warning"></i>';
        } else {
            stars += '<i class="fas fa-star text-secondary"></i>';
        }
    }
    return stars;
}

// Format currency
function formatCurrency(amount) {
    return '$' + amount.toFixed(2);
}

// Show toast notification
function showToast(message, type = 'success') {
    const toastHtml = `
        <div class="toast align-items-center text-white bg-${type} border-0" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    `;
    
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    toastContainer.innerHTML = toastHtml;
    document.body.appendChild(toastContainer);
    
    const toast = new bootstrap.Toast(toastContainer.querySelector('.toast'));
    toast.show();
    
    setTimeout(() => toastContainer.remove(), 3000);
}
