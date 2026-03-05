// Display products on products page
function displayProducts(productsToDisplay = products) {
    const productsGrid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');

    if (!productsGrid) return;

    if (productsToDisplay.length === 0) {
        productsGrid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    productsGrid.innerHTML = productsToDisplay.map(product => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100 product-card">
                <div class="card-img-top position-relative" style="height: 250px; overflow: hidden; background: #f5f5f5;">
                    <img src="${product.image}" alt="${product.name}" class="w-100 h-100" style="object-fit: cover;">
                    <button class="btn btn-sm btn-danger position-absolute top-2 end-2" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart${wishlist.isInWishlist(product.id) ? '' : '-o'}"></i>
                    </button>
                </div>
                <div class="card-body d-flex flex-column">
                    <span class="badge bg-secondary mb-2" style="width: fit-content;">${product.category}</span>
                    <h6 class="card-title">${product.name}</h6>
                    <div class="mb-2">
                        <small class="text-warning">${generateStars(product.rating)}</small>
                        <small class="text-muted">(${product.reviews})</small>
                    </div>
                    <p class="card-text text-muted small">${product.description.substring(0, 60)}...</p>
                    <div class="mt-auto">
                        <h5 class="text-primary mb-3">${formatCurrency(product.price)}</h5>
                        <div class="d-grid gap-2">
                            <a href="product-detail.html?id=${product.id}" class="btn btn-outline-primary btn-sm mb-2">
                                <i class="fas fa-eye me-1"></i> View Details
                            </a>
                            <button class="btn btn-primary btn-sm" onclick="addToCartQuick(${product.id})">
                                <i class="fas fa-shopping-cart me-1"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Display featured products on home page
function displayFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (!featuredContainer) return;

    const featured = products.slice(0, 6);
    featuredContainer.innerHTML = featured.map(product => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100 product-card">
                <div class="card-img-top position-relative" style="height: 250px; overflow: hidden; background: #f5f5f5;">
                    <img src="${product.image}" alt="${product.name}" class="w-100 h-100" style="object-fit: cover;">
                    <button class="btn btn-sm btn-danger position-absolute top-2 end-2" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart${wishlist.isInWishlist(product.id) ? '' : '-o'}"></i>
                    </button>
                </div>
                <div class="card-body d-flex flex-column">
                    <span class="badge bg-secondary mb-2" style="width: fit-content;">${product.category}</span>
                    <h6 class="card-title">${product.name}</h6>
                    <div class="mb-2">
                        <small class="text-warning">${generateStars(product.rating)}</small>
                        <small class="text-muted">(${product.reviews})</small>
                    </div>
                    <p class="card-text text-muted small">${product.description.substring(0, 60)}...</p>
                    <div class="mt-auto">
                        <h5 class="text-primary mb-3">${formatCurrency(product.price)}</h5>
                        <div class="d-grid gap-2">
                            <a href="product-detail.html?id=${product.id}" class="btn btn-outline-primary btn-sm mb-2">
                                <i class="fas fa-eye me-1"></i> View Details
                            </a>
                            <button class="btn btn-primary btn-sm" onclick="addToCartQuick(${product.id})">
                                <i class="fas fa-shopping-cart me-1"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Quick add to cart
function addToCartQuick(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.addItem(product, 1);
        showToast(`${product.name} added to cart!`, 'success');
    }
}

// Toggle wishlist
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (wishlist.isInWishlist(productId)) {
        wishlist.removeItem(productId);
        showToast(`${product.name} removed from wishlist`, 'info');
    } else {
        wishlist.addItem(product);
        showToast(`${product.name} added to wishlist!`, 'success');
    }

    // Refresh the display
    displayProducts(getFilteredProducts());
}

// Get filtered products
function getFilteredProducts() {
    let filtered = [...products];

    // Search filter
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(searchTerm) ||
                p.description.toLowerCase().includes(searchTerm)
            );
        }
    }

    // Category filter
    const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked'))
        .map(cb => cb.value);
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }

    // Price filter
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        const maxPrice = parseFloat(priceRange.value);
        filtered = filtered.filter(p => p.price <= maxPrice);
    }

    // Rating filter
    const selectedRatings = Array.from(document.querySelectorAll('.rating-filter:checked'))
        .map(cb => parseFloat(cb.value));
    if (selectedRatings.length > 0) {
        filtered = filtered.filter(p => selectedRatings.some(r => p.rating >= r));
    }

    return filtered;
}

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    // Display featured products on home page
    if (document.getElementById('featuredProducts')) {
        displayFeaturedProducts();
    }

    // Display all products on products page
    if (document.getElementById('productsGrid')) {
        displayProducts();

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                displayProducts(getFilteredProducts());
            });
        }

        // Category filters
        document.querySelectorAll('.category-filter').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                displayProducts(getFilteredProducts());
            });
        });

        // Price range filter
        const priceRange = document.getElementById('priceRange');
        if (priceRange) {
            priceRange.addEventListener('input', function() {
                document.getElementById('priceValue').textContent = this.value;
                displayProducts(getFilteredProducts());
            });
        }

        // Rating filters
        document.querySelectorAll('.rating-filter').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                displayProducts(getFilteredProducts());
            });
        });

        // Sort functionality
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', function() {
                let sorted = getFilteredProducts();

                switch(this.value) {
                    case 'price-low':
                        sorted.sort((a, b) => a.price - b.price);
                        break;
                    case 'price-high':
                        sorted.sort((a, b) => b.price - a.price);
                        break;
                    case 'rating':
                        sorted.sort((a, b) => b.rating - a.rating);
                        break;
                    case 'newest':
                        sorted.sort((a, b) => b.id - a.id);
                        break;
                }

                displayProducts(sorted);
            });
        }

        // Reset filters
        const resetBtn = document.getElementById('resetFilters');
        if (resetBtn) {
            resetBtn.addEventListener('click', function() {
                document.querySelectorAll('.category-filter, .rating-filter').forEach(cb => cb.checked = false);
                if (priceRange) priceRange.value = 500;
                if (searchInput) searchInput.value = '';
                document.getElementById('priceValue').textContent = '500';
                displayProducts();
            });
        }
    }
});
