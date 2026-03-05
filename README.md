# ShopHub - Full E-Commerce Website

A complete, fully functional e-commerce website built with **HTML, CSS, JavaScript, and Bootstrap 5**. No frameworks, no build tools—just pure vanilla web technologies.

## 🎯 Features

### Core E-Commerce Features
- ✅ **Product Catalog**: Browse 12+ sample products with detailed information
- ✅ **Product Search & Filters**: Search by name, filter by category, price range, and rating
- ✅ **Product Details**: Comprehensive product pages with images, specs, and related products
- ✅ **Shopping Cart**: Add/remove items, update quantities, view totals
- ✅ **Wishlist**: Save favorite items for later
- ✅ **Checkout Process**: Multi-step checkout with shipping and payment options
- ✅ **Order Confirmation**: Order summary and confirmation page

### Customer Management
- ✅ **User Authentication**: Login and registration system
- ✅ **User Profile**: Edit profile information and manage settings
- ✅ **Order History**: View past orders and tracking information
- ✅ **Address Management**: Save multiple shipping addresses

### User Experience
- ✅ **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- ✅ **Toast Notifications**: Real-time feedback for user actions
- ✅ **Local Storage**: Cart and wishlist persist across sessions
- ✅ **Professional UI**: Clean, modern design with smooth animations

## 📁 Project Structure

```
ecommerce-bootstrap/
├── index.html                 # Home page
├── products.html              # Products listing page
├── product-detail.html        # Individual product page
├── cart.html                  # Shopping cart page
├── checkout.html              # Checkout process
├── order-confirmation.html    # Order confirmation
├── login.html                 # User login
├── register.html              # User registration
├── profile.html               # User profile
├── wishlist.html              # Wishlist page
│
├── css/
│   └── style.css              # Main stylesheet (630 lines)
│
├── js/
│   ├── app.js                 # Core app logic (Cart, Wishlist, Auth classes)
│   ├── products.js            # Product display and filtering
│   ├── product-detail.js      # Product detail page logic
│   ├── cart.js                # Shopping cart functionality
│   ├── checkout.js            # Checkout process
│   ├── order-confirmation.js  # Order confirmation logic
│   ├── auth.js                # Authentication forms
│   ├── profile.js             # User profile management
│   ├── wishlist.js            # Wishlist functionality
│   └── filters.js             # Product filtering
│
└── README.md                  # This file
```

## 🚀 Getting Started

### Quick Start
1. Open `index.html` in your web browser
2. No installation or build process required!

### Using a Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## 📖 Usage Guide

### Shopping Experience
1. **Browse Products**: Visit the Products page to see all items
2. **Search & Filter**: Use the sidebar to search, filter by category, price, and rating
3. **View Details**: Click "View Details" to see product specifications
4. **Add to Cart**: Add items to your shopping cart
5. **Checkout**: Proceed to checkout to complete your purchase

### User Account
1. **Register**: Create a new account on the Registration page
2. **Login**: Sign in with your credentials
3. **Profile**: View and edit your profile information
4. **Orders**: Track your order history
5. **Wishlist**: Save items for later

### Sample Credentials
- **Email**: any@email.com
- **Password**: password123 (minimum 6 characters)

## 🛍️ Sample Products

The website includes 12 sample products across 4 categories:

### Electronics
- Wireless Headphones ($79.99)
- Mechanical Keyboard ($129.99)
- Wireless Mouse ($39.99)

### Clothing
- T-Shirt ($24.99)
- Jeans ($59.99)
- Hoodie ($49.99)

### Accessories
- USB-C Cable ($12.99)
- Phone Case ($19.99)
- Screen Protector ($9.99)

### Home & Garden
- Laptop Stand ($34.99)
- Desk Lamp ($44.99)
- Coffee Table ($149.99)

## 💾 Data Storage

All data is stored in the browser's **localStorage**:
- `cart`: Shopping cart items
- `wishlist`: Wishlist items
- `user`: Logged-in user information
- `userOrders`: Order history
- `lastOrder`: Most recent order details

**Note**: Data persists across browser sessions but is cleared if you clear your browser cache.

## 🎨 Design Features

### Color Scheme
- Primary: #007bff (Blue)
- Success: #28a745 (Green)
- Danger: #dc3545 (Red)
- Warning: #ffc107 (Yellow)

### Typography
- Font Family: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Responsive font sizes for all screen sizes

### Animations
- Smooth hover effects on cards and buttons
- Fade-in animations for page elements
- Slide-in animations for hero sections
- Transition effects on all interactive elements

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🔒 Security Notes

This is a demo e-commerce site. For production use:
- Implement real backend authentication
- Use HTTPS for all transactions
- Validate all user inputs on the server
- Never store sensitive data in localStorage
- Implement proper payment gateway integration
- Use secure session management

## 🎓 Learning Resources

This project demonstrates:
- Vanilla JavaScript (ES6+)
- Bootstrap 5 framework
- HTML5 semantic markup
- CSS3 animations and transitions
- Local Storage API
- Event handling and DOM manipulation
- Object-oriented programming (Classes)
- Responsive web design

## 📝 Code Examples

### Adding to Cart
```javascript
const product = products.find(p => p.id === productId);
cart.addItem(product, quantity);
showToast(`${product.name} added to cart!`, 'success');
```

### Filtering Products
```javascript
const filtered = products.filter(p => 
    p.price <= maxPrice && 
    selectedCategories.includes(p.category)
);
```

### User Login
```javascript
if (auth.login(email, password)) {
    showToast('Login successful!', 'success');
    window.location.href = 'index.html';
}
```

## 🐛 Known Limitations

- No real payment processing (demo only)
- No email notifications
- No real inventory management
- No user authentication backend
- All data stored locally (not synced across devices)

## 🚀 Future Enhancements

- Backend API integration
- Real payment processing (Stripe, PayPal)
- Email notifications
- Admin dashboard
- Product reviews and ratings
- Inventory management
- Order tracking
- Customer support chat
- Multi-language support

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a complete e-commerce solution using vanilla web technologies.

## 📞 Support

For questions or issues, please refer to the code comments and documentation within each file.

---

**Happy Shopping! 🛒**
