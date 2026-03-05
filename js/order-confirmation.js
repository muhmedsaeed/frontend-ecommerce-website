// Display order confirmation
function displayOrderConfirmation() {
    const order = JSON.parse(localStorage.getItem('lastOrder'));

    if (!order) {
        document.body.innerHTML = '<div class="container mt-5"><div class="alert alert-warning"><h4>No order found</h4><p>Please complete a checkout first.</p><a href="products.html" class="btn btn-primary">Continue Shopping</a></div></div>';
        return;
    }

    // Update order details
    document.getElementById('orderNumber').textContent = '#' + order.id;
    document.getElementById('orderDate').textContent = order.date;
    document.getElementById('confirmEmail').textContent = order.customer.email;

    // Update shipping address
    document.getElementById('shippingAddress').innerHTML = `
        ${order.customer.firstName} ${order.customer.lastName}<br>
        ${order.customer.address}<br>
        ${order.customer.city}, ${order.customer.state} ${order.customer.zip}<br>
        ${order.customer.country}
    `;

    // Update shipping method
    const shippingMethods = {
        'standard': 'Standard Shipping (5-7 business days)',
        'express': 'Express Shipping (2-3 business days)',
        'overnight': 'Overnight Shipping (Next business day)'
    };
    document.getElementById('shippingMethod').innerHTML = `
        ${shippingMethods[order.shipping]}<br>
        <small class="text-muted">Tracking information will be sent via email</small>
    `;

    // Display order items
    const orderItems = document.getElementById('orderItems');
    orderItems.innerHTML = order.items.map(item => `
        <tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${formatCurrency(item.price)}</td>
            <td>${formatCurrency(item.price * item.quantity)}</td>
        </tr>
    `).join('');

    // Update order summary
    document.getElementById('confirmSubtotal').textContent = formatCurrency(order.subtotal);
    document.getElementById('confirmShipping').textContent = formatCurrency(order.shipping);
    document.getElementById('confirmTax').textContent = formatCurrency(order.tax);
    document.getElementById('confirmTotal').textContent = formatCurrency(order.total);

    // Save order to user's order history
    if (auth.isLoggedIn()) {
        const orders = JSON.parse(localStorage.getItem('userOrders')) || [];
        orders.push(order);
        localStorage.setItem('userOrders', JSON.stringify(orders));
    }

    // Clear last order from localStorage after displaying
    setTimeout(() => {
        localStorage.removeItem('lastOrder');
    }, 2000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayOrderConfirmation();
});
