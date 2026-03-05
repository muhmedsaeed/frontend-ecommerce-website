// Display wishlist items
function displayWishlist() {
    const wishlistContainer = document.getElementById('wishlistContainer');
    const emptyWishlist = document.getElementById('emptyWishlist');

    if (wishlist.items.length === 0) {
        wishlistContainer.innerHTML = '';
        emptyWishlist.style.display = 'block';
        return;
    }

    emptyWishlist.style.display = 'none';
    wishlistContainer.innerHTML = wishlist.items.map(item => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100">
                <div class="card-img-top position-relative" style="height: 250px; overflow: hidden; background: #f5f5f5;">
                    <img src="${item.image}" alt="${item.name}" class="w-100 h-100" style="object-fit: cover;">
                    <button class="btn btn-sm btn-danger position-absolute top-2 end-2" onclick="removeFromWishlist(${item.id})" title="Remove from Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <div class="card-body d-flex flex-column">
                    <span class="badge bg-secondary mb-2" style="width: fit-content;">${item.category}</span>
                    <h6 class="card-title">${item.name}</h6>
                    <div class="mb-2">
                        <small class="text-warning">${generateStars(item.rating)}</small>
                        <small class="text-muted">(${item.reviews})</small>
                    </div>
                    <p class="card-text text-muted small">${item.description.substring(0, 60)}...</p>
                    <div class="mt-auto">
                        <h5 class="text-primary mb-3">${formatCurrency(item.price)}</h5>
                        <div class="d-grid gap-2">
                            <a href="product-detail.html?id=${item.id}" class="btn btn-outline-primary btn-sm mb-2">
                                <i class="fas fa-eye me-1"></i> View Details
                            </a>
                            <button class="btn btn-primary btn-sm" onclick="addToCartFromWishlist(${item.id})">
                                <i class="fas fa-shopping-cart me-1"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Remove from wishlist
function removeFromWishlist(productId) {
    const product = products.find(p => p.id === productId);
    wishlist.removeItem(productId);
    if (product) {
        showToast(`${product.name} removed from wishlist`, 'info');
    }
    displayWishlist();
}

// Add to cart from wishlist
function addToCartFromWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.addItem(product, 1);
        showToast(`${product.name} added to cart!`, 'success');
    }
}

// Clear wishlist
function clearWishlist() {
    if (wishlist.items.length === 0) {
        showToast('Your wishlist is already empty', 'info');
        return;
    }

    if (confirm('Are you sure you want to clear your entire wishlist?')) {
        wishlist.clear();
        showToast('Wishlist cleared', 'info');
        displayWishlist();
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayWishlist();

    const clearWishlistBtn = document.getElementById('clearWishlistBtn');
    if (clearWishlistBtn) {
        clearWishlistBtn.addEventListener('click', clearWishlist);
    }
});
