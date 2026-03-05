// Checkout form handling
let currentStep = 1;

// Next step
function nextStep(step) {
    if (validateStep(step)) {
        currentStep = step + 1;
        updateCheckoutUI();
    }
}

// Previous step
function previousStep(step) {
    currentStep = step - 1;
    updateCheckoutUI();
}

// Validate current step
function validateStep(step) {
    if (step === 1) {
        // Validate shipping information
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        const city = document.getElementById('city').value;
        const state = document.getElementById('state').value;
        const zip = document.getElementById('zip').value;
        const country = document.getElementById('country').value;

        if (!firstName || !lastName || !email || !phone || !address || !city || !state || !zip || !country) {
            showToast('Please fill in all shipping information', 'warning');
            return false;
        }

        if (!email.includes('@')) {
            showToast('Please enter a valid email address', 'warning');
            return false;
        }

        return true;
    }

    if (step === 2) {
        // Shipping method is automatically selected
        return true;
    }

    return true;
}

// Update checkout UI
function updateCheckoutUI() {
    // Hide all steps
    document.getElementById('step1').style.display = 'none';
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step3').style.display = 'none';

    // Show current step
    document.getElementById('step' + currentStep).style.display = 'block';

    // Update progress bar
    const progress = (currentStep / 3) * 100;
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = progress + '%';
    progressBar.textContent = 'Step ' + currentStep + ' of 3';

    // Update order summary with shipping cost
    updateOrderSummary();
}

// Update order summary
function updateOrderSummary() {
    const orderSummaryItems = document.getElementById('orderSummaryItems');
    const summarySubtotal = document.getElementById('summarySubtotal');
    const summaryShipping = document.getElementById('summaryShipping');
    const summaryTax = document.getElementById('summaryTax');
    const summaryTotal = document.getElementById('summaryTotal');

    // Display cart items
    if (cart.items.length === 0) {
        orderSummaryItems.innerHTML = '<p class="text-muted">No items in cart</p>';
        return;
    }

    orderSummaryItems.innerHTML = cart.items.map(item => `
        <div class="d-flex justify-content-between mb-2">
            <small>${item.name} x${item.quantity}</small>
            <small>${formatCurrency(item.price * item.quantity)}</small>
        </div>
    `).join('');

    // Calculate totals
    const subtotal = cart.getTotal();
    let shipping = 5.99;

    const shippingMethod = document.querySelector('input[name=\"shipping\"]:checked');
    if (shippingMethod) {
        switch(shippingMethod.value) {
            case 'standard':
                shipping = 5.99;
                break;
            case 'express':
                shipping = 14.99;
                break;
            case 'overnight':
                shipping = 24.99;
                break;
        }
    }

    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    summarySubtotal.textContent = formatCurrency(subtotal);
    summaryShipping.textContent = formatCurrency(shipping);
    summaryTax.textContent = formatCurrency(tax);
    summaryTotal.textContent = formatCurrency(total);
}

// Handle checkout form submission
document.addEventListener('DOMContentLoaded', function() {
    // Check if cart is empty
    if (cart.items.length === 0) {
        document.body.innerHTML = '<div class="container mt-5"><div class="alert alert-warning"><h4>Your cart is empty</h4><p>Please add items to your cart before checkout.</p><a href="products.html" class="btn btn-primary">Continue Shopping</a></div></div>';
        return;
    }

    // Initialize checkout UI
    updateCheckoutUI();

    // Update order summary when shipping method changes
    document.querySelectorAll('input[name="shipping"]').forEach(radio => {
        radio.addEventListener('change', updateOrderSummary);
    });

    // Handle form submission
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate payment information
            const cardName = document.getElementById('cardName').value;
            const cardNumber = document.getElementById('cardNumber').value;
            const expiry = document.getElementById('expiry').value;
            const cvv = document.getElementById('cvv').value;
            const agreeTerms = document.getElementById('agreeTerms').checked;

            if (!cardName || !cardNumber || !expiry || !cvv) {
                showToast('Please fill in all payment information', 'warning');
                return;
            }

            if (!agreeTerms) {
                showToast('You must agree to the Terms and Conditions', 'warning');
                return;
            }

            // Simple validation
            if (cardNumber.replace(/\s/g, '').length < 13) {
                showToast('Please enter a valid card number', 'warning');
                return;
            }

            if (cvv.length < 3) {
                showToast('Please enter a valid CVV', 'warning');
                return;
            }

            // Save order information to localStorage
            const order = {
                id: 'ORD-' + String(Math.floor(Math.random() * 1000000)).padStart(6, '0'),
                date: new Date().toLocaleDateString(),
                items: cart.items,
                subtotal: cart.getTotal(),
                shipping: parseFloat(document.getElementById('summaryShipping').textContent.replace('$', '')),
                tax: parseFloat(document.getElementById('summaryTax').textContent.replace('$', '')),
                total: parseFloat(document.getElementById('summaryTotal').textContent.replace('$', '')),
                customer: {
                    firstName: document.getElementById('firstName').value,
                    lastName: document.getElementById('lastName').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    address: document.getElementById('address').value,
                    city: document.getElementById('city').value,
                    state: document.getElementById('state').value,
                    zip: document.getElementById('zip').value,
                    country: document.getElementById('country').value
                },
                shipping: document.querySelector('input[name="shipping"]:checked').value
            };

            localStorage.setItem('lastOrder', JSON.stringify(order));

            // Clear cart
            cart.clear();

            // Show success message and redirect
            showToast('Order placed successfully!', 'success');
            setTimeout(() => {
                window.location.href = 'order-confirmation.html';
            }, 1500);
        });
    }
});
