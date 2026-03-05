// Get product ID from URL
function getProductIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get('id'));
}

// Display product details
function displayProductDetail() {
    const productId = getProductIdFromURL();
    const product = products.find(p => p.id === productId);

    if (!product) {
        document.body.innerHTML = '<div class="container mt-5"><div class="alert alert-danger">Product not found</div></div>';
        return;
    }

    // Update breadcrumb
    document.getElementById('productBreadcrumb').textContent = product.name;

    // Update product info
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productCategory').textContent = product.category.toUpperCase();
    document.getElementById('productPrice').textContent = product.price.toFixed(2);
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productSKU').textContent = 'SKU' + String(product.id).padStart(5, '0');
    document.getElementById('productRating').innerHTML = `
        ${generateStars(product.rating)}
        <span class="ms-2">(${product.reviews} reviews)</span>
    `;

    // Update image
    document.getElementById('productImageContainer').innerHTML = `
        <img src="${product.image}" alt="${product.name}" style="max-width: 100%; max-height: 400px;">
    `;

    // Update specifications
    document.getElementById('specColor').textContent = product.specs.color || '-';
    document.getElementById('specSize').textContent = product.specs.size || product.specs.length || product.specs.sizes || '-';
    document.getElementById('specMaterial').textContent = product.specs.material || '-';

    // Display related products
    displayRelatedProducts(product.category, product.id);

    // Setup event listeners
    setupProductDetailListeners(product);
}

// Display related products
function displayRelatedProducts(category, currentProductId) {
    const related = products.filter(p => p.category === category && p.id !== currentProductId).slice(0, 4);
    const container = document.getElementById('relatedProducts');

    if (related.length === 0) {
        container.innerHTML = '<div class="col-12"><p class="text-muted">No related products found</p></div>';
        return;
    }

    container.innerHTML = related.map(product => `
        <div class="col-md-6 col-lg-3 mb-4">
            <div class="card h-100">
                <div class="card-img-top position-relative" style="height: 200px; overflow: hidden; background: #f5f5f5;">
                    <img src="${product.image}" alt="${product.name}" class="w-100 h-100" style="object-fit: cover;">
                </div>
                <div class="card-body">
                    <h6 class="card-title">${product.name}</h6>
                    <div class="mb-2">
                        <small class="text-warning">${generateStars(product.rating)}</small>
                    </div>
                    <p class="text-primary fw-bold">${formatCurrency(product.price)}</p>
                    <a href="product-detail.html?id=${product.id}" class="btn btn-sm btn-outline-primary w-100">
                        View Details
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// Setup event listeners
function setupProductDetailListeners(product) {
    // Quantity controls
    const quantityInput = document.getElementById('quantityInput');
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');

    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', function() {
            quantityInput.value = Math.max(1, parseInt(quantityInput.value) - 1);
        });
    }

    if (increaseBtn) {
        increaseBtn.addEventListener('click', function() {
            quantityInput.value = parseInt(quantityInput.value) + 1;
        });
    }

    // Add to cart
    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const quantity = parseInt(quantityInput.value);
            cart.addItem(product, quantity);
            showToast(`${quantity} x ${product.name} added to cart!`, 'success');
            quantityInput.value = 1;
        });
    }

    // Add to wishlist
    const addToWishlistBtn = document.getElementById('addToWishlistBtn');
    if (addToWishlistBtn) {
        updateWishlistButton(product.id);
        addToWishlistBtn.addEventListener('click', function() {
            if (wishlist.isInWishlist(product.id)) {
                wishlist.removeItem(product.id);
                showToast(`${product.name} removed from wishlist`, 'info');
            } else {
                wishlist.addItem(product);
                showToast(`${product.name} added to wishlist!`, 'success');
            }
            updateWishlistButton(product.id);
        });
    }
}

// Update wishlist button appearance
function updateWishlistButton(productId) {
    const btn = document.getElementById('addToWishlistBtn');
    if (wishlist.isInWishlist(productId)) {
        btn.classList.remove('btn-outline-danger');
        btn.classList.add('btn-danger');
        btn.innerHTML = '<i class="fas fa-heart me-2"></i> Remove from Wishlist';
    } else {
        btn.classList.remove('btn-danger');
        btn.classList.add('btn-outline-danger');
        btn.innerHTML = '<i class="fas fa-heart me-2"></i> Add to Wishlist';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayProductDetail();
});
