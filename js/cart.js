// Display cart items
function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const continueShoppingDiv = document.getElementById('continueShoppingDiv');

    if (cart.items.length === 0) {
        cartItems.innerHTML = '';
        emptyCart.style.display = 'block';
        continueShoppingDiv.style.display = 'none';
        document.getElementById('checkoutBtn').disabled = true;
        updateOrderSummary();
        return;
    }

    emptyCart.style.display = 'none';
    continueShoppingDiv.style.display = 'block';
    document.getElementById('checkoutBtn').disabled = false;

    cartItems.innerHTML = cart.items.map(item => `
        <tr>
            <td>
                <div class="d-flex align-items-center">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; margin-right: 10px;">
                    <div>
                        <h6 class="mb-0">${item.name}</h6>
                        <small class="text-muted">SKU: SKU${String(item.id).padStart(5, '0')}</small>
                    </div>
                </div>
            </td>
            <td>${formatCurrency(item.price)}</td>
            <td>
                <div class="input-group" style="width: 120px;">
                    <button class="btn btn-outline-secondary btn-sm" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" class="form-control form-control-sm text-center" value="${item.quantity}" readonly>
                    <button class="btn btn-outline-secondary btn-sm" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </td>
            <td>${formatCurrency(item.price * item.quantity)}</td>
            <td>
                <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');

    updateOrderSummary();
}

// Update cart quantity
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    cart.updateQuantity(productId, newQuantity);
    displayCart();
}

// Remove from cart
function removeFromCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.removeItem(productId);
    if (product) {
        showToast(`${product.name} removed from cart`, 'info');
    }
    displayCart();
}

// Update order summary
function updateOrderSummary() {
    const subtotal = cart.getTotal();
    const shipping = cart.items.length > 0 ? 5.99 : 0;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('shipping').textContent = formatCurrency(shipping);
    document.getElementById('tax').textContent = formatCurrency(tax);
    document.getElementById('total').textContent = formatCurrency(total);
}

// Apply promo code
document.addEventListener('DOMContentLoaded', function() {
    displayCart();

    const applyPromoBtn = document.getElementById('applyPromoBtn');
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', function() {
            const promoCode = document.getElementById('promoCode').value.toUpperCase();

            if (!promoCode) {
                showToast('Please enter a promo code', 'warning');
                return;
            }

            // Simple promo code validation
            const promoCodes = {
                'SAVE10': 0.10,
                'SAVE20': 0.20,
                'WELCOME': 0.15,
                'SUMMER': 0.25
            };

            if (promoCodes[promoCode]) {
                const discount = cart.getTotal() * promoCodes[promoCode];
                const subtotal = cart.getTotal();
                const shipping = cart.items.length > 0 ? 5.99 : 0;
                const tax = (subtotal - discount) * 0.08;
                const total = subtotal - discount + shipping + tax;

                document.getElementById('subtotal').innerHTML = `
                    ${formatCurrency(subtotal)} 
                    <span class="text-danger">-${formatCurrency(discount)}</span>
                `;
                document.getElementById('tax').textContent = formatCurrency(tax);
                document.getElementById('total').textContent = formatCurrency(total);

                showToast(`Promo code ${promoCode} applied! You saved ${formatCurrency(discount)}`, 'success');
                document.getElementById('promoCode').disabled = true;
                applyPromoBtn.disabled = true;
            } else {
                showToast('Invalid promo code', 'danger');
            }
        });
    }

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.items.length === 0) {
                showToast('Your cart is empty', 'warning');
                return;
            }
            window.location.href = 'checkout.html';
        });
    }
});
