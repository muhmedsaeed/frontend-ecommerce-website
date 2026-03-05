// Check if user is logged in
document.addEventListener('DOMContentLoaded', function() {
    if (!auth.isLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }

    const user = auth.getUser();

    // Load user data
    document.getElementById('firstName').value = user.name || '';
    document.getElementById('lastName').value = user.name ? user.name.split(' ')[1] || '' : '';
    document.getElementById('email').value = user.email || '';
    document.getElementById('phone').value = user.phone || '';
    document.getElementById('dob').value = user.dob || '';

    // Setup profile form submission
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Update user data
            auth.user.name = document.getElementById('firstName').value + ' ' + document.getElementById('lastName').value;
            auth.user.email = document.getElementById('email').value;
            auth.user.phone = document.getElementById('phone').value;
            auth.user.dob = document.getElementById('dob').value;
            auth.save();

            showToast('Profile updated successfully!', 'success');
        });
    }

    // Setup password form submission
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const currentPassword = document.getElementById('currentPassword').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmNewPassword = document.getElementById('confirmNewPassword').value;

            if (!currentPassword || !newPassword || !confirmNewPassword) {
                showToast('Please fill in all password fields', 'warning');
                return;
            }

            if (newPassword !== confirmNewPassword) {
                showToast('New passwords do not match', 'warning');
                return;
            }

            if (newPassword.length < 6) {
                showToast('Password must be at least 6 characters', 'warning');
                return;
            }

            // Simple validation - in real app, would verify current password
            showToast('Password updated successfully!', 'success');
            passwordForm.reset();
        });
    }

    // Setup sidebar navigation
    const listItems = document.querySelectorAll('.list-group-item');
    listItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all items
            listItems.forEach(li => li.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');

            // Hide all sections
            document.getElementById('profileInfo').style.display = 'none';
            document.getElementById('addresses').style.display = 'none';
            document.getElementById('orders').style.display = 'none';
            document.getElementById('reviews').style.display = 'none';
            document.getElementById('settings').style.display = 'none';

            // Show selected section
            const href = this.getAttribute('href');
            document.querySelector(href).style.display = 'block';
        });
    });

    // Load user orders
    const userOrders = JSON.parse(localStorage.getItem('userOrders')) || [];
    if (userOrders.length > 0) {
        const ordersTable = document.querySelector('#orders tbody');
        if (ordersTable) {
            ordersTable.innerHTML = userOrders.map(order => `
                <tr>
                    <td>#${order.id}</td>
                    <td>${order.date}</td>
                    <td>${formatCurrency(order.total)}</td>
                    <td><span class="badge bg-success">Delivered</span></td>
                    <td><a href="#" class="btn btn-sm btn-outline-primary">View</a></td>
                </tr>
            `).join('');
        }
    }
});
