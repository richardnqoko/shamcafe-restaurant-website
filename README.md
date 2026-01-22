# ShamCafé - Modern Restaurant Website

A modern, fully responsive restaurant website with e-commerce functionality, built with HTML, CSS, and JavaScript.

## Features

- 🎨 **Modern Design**: Clean, professional design with smooth animations
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- 🛒 **Shopping Cart**: Full cart functionality with add, remove, and quantity management
- 💳 **Checkout System**: Complete checkout process with order confirmation
- 📄 **Multiple Pages**: Home, Menu, About, Contact, Blog, Careers, Cart, and Checkout
- 🍽️ **24 Menu Items**: Appetizers, mains, desserts, and beverages with mockup data
- 🖼️ **Online Images**: Uses Unsplash images for all menu items and blog posts
- ⚡ **Fast & Lightweight**: No heavy frameworks, pure vanilla JavaScript

## Pages

1. **Home** (`index.html`) - Hero section, features, menu preview, and location
2. **Menu** (`menu.html`) - Full menu with category filters
3. **About** (`about.html`) - Restaurant story, mission, and team
4. **Contact** (`contact.html`) - Contact form, reservations, and catering
5. **Blog** (`blog.html`) - Blog posts with images
6. **Careers** (`careers.html`) - Job openings and application form
7. **Cart** (`cart.html`) - Shopping cart with item management
8. **Checkout** (`checkout.html`) - Complete checkout process
9. **Order Confirmation** (`order-confirmation.html`) - Order confirmation page

## File Structure

```
ShamCafe/
├── index.html              # Homepage
├── menu.html               # Menu page
├── about.html              # About page
├── contact.html            # Contact page
├── blog.html               # Blog page
├── careers.html            # Careers page
├── cart.html               # Shopping cart
├── checkout.html           # Checkout page
├── order-confirmation.html  # Order confirmation
├── style.css               # Main stylesheet
├── main.js                 # Main JavaScript functionality
├── cart.js                 # Cart functionality
├── menu-data.js            # Menu items data
└── README.md               # This file
```

## Getting Started

1. Simply open `index.html` in your web browser
2. No build process or dependencies required
3. All images are loaded from Unsplash CDN
4. Cart data is stored in browser localStorage

## Features in Detail

### Shopping Cart
- Add items to cart from menu pages
- View cart with item details
- Update quantities
- Remove items
- Calculate totals with tax
- Persistent cart (saved in localStorage)

### Menu System
- 24 menu items across 4 categories
- Category filtering
- Beautiful item cards with images
- Add to cart functionality
- Responsive grid layout

### Checkout Process
- Customer information form
- Delivery address
- Payment method selection
- Order summary
- Order confirmation with order ID

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Colors
Edit CSS variables in `style.css`:
```css
:root {
  --primary-color: #faad11;
  --secondary-color: #2c3e50;
  --accent-color: #e74c3c;
  /* ... */
}
```

### Menu Items
Edit `menu-data.js` to add, remove, or modify menu items.

### Content
All HTML files can be edited directly to update content, images, and text.

## Notes

- This is a front-end only implementation
- Cart and orders are stored in browser localStorage
- In a production environment, you would need a backend server for:
  - Processing payments
  - Storing orders in a database
  - Sending confirmation emails
  - Managing inventory

## License

This project is open source and available for personal and commercial use.
