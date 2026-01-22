// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  
  // Load cart page if on cart.html
  if (window.location.pathname.includes('cart.html')) {
    loadCartPage();
  }
  
  // Load checkout page if on checkout.html
  if (window.location.pathname.includes('checkout.html')) {
    loadCheckoutPage();
  }
});

// Add item to cart
function addToCart(itemId) {
  const item = getItemById(itemId);
  if (!item) return;

  const existingItem = cart.find(cartItem => cartItem.id === itemId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...item,
      quantity: 1
    });
  }
  
  saveCart();
  updateCartCount();
  showNotification(`${item.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(itemId) {
  cart = cart.filter(item => item.id !== itemId);
  saveCart();
  updateCartCount();
  
  if (window.location.pathname.includes('cart.html')) {
    loadCartPage();
  }
  if (window.location.pathname.includes('checkout.html')) {
    loadCheckoutPage();
  }
}

// Update item quantity
function updateQuantity(itemId, newQuantity) {
  const item = cart.find(item => item.id === itemId);
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
    } else {
      item.quantity = newQuantity;
      saveCart();
      updateCartCount();
      
      if (window.location.pathname.includes('cart.html')) {
        loadCartPage();
      }
      if (window.location.pathname.includes('checkout.html')) {
        loadCheckoutPage();
      }
    }
  }
}

// Get cart total
function getCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get cart item count
function getCartItemCount() {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart count in navbar
function updateCartCount() {
  const cartCount = document.getElementById('cart-count');
  if (cartCount) {
    const count = getCartItemCount();
    cartCount.textContent = count;
    cartCount.style.display = count > 0 ? 'flex' : 'none';
  }
}

// Load cart page
function loadCartPage() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartSummary = document.getElementById('cart-summary');
  
  if (cart.length === 0) {
    if (cartItemsContainer) {
      cartItemsContainer.innerHTML = `
        <div class="empty-cart">
          <i class="fas fa-shopping-cart"></i>
          <h2>Your cart is empty</h2>
          <p>Add some delicious items from our menu!</p>
          <a href="menu.html" class="btn btn-primary" style="margin-top: 1rem;">Browse Menu</a>
        </div>
      `;
    }
    if (cartSummary) {
      cartSummary.innerHTML = '';
    }
    return;
  }
  
  // Render cart items
  if (cartItemsContainer) {
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/200?text=${encodeURIComponent(item.name)}'">
        <div class="cart-item-details">
          <h3 class="cart-item-name">${item.name}</h3>
          <p class="cart-item-price">$${item.price.toFixed(2)}</p>
          <div class="quantity-controls">
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">
              <i class="fas fa-minus"></i>
            </button>
            <input type="number" class="quantity-input" value="${item.quantity}" min="1" 
                   onchange="updateQuantity(${item.id}, parseInt(this.value))">
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
              <i class="fas fa-plus"></i>
            </button>
          </div>
          <button class="remove-item" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash"></i> Remove
          </button>
        </div>
      </div>
    `).join('');
  }
  
  // Render cart summary
  if (cartSummary) {
    const subtotal = getCartTotal();
    const tax = subtotal * 0.15; // 15% tax
    const total = subtotal + tax;
    
    cartSummary.innerHTML = `
      <h3>Order Summary</h3>
      <div class="summary-row">
        <span>Subtotal</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
      <div class="summary-row">
        <span>Tax (15%)</span>
        <span>$${tax.toFixed(2)}</span>
      </div>
      <div class="summary-row total">
        <span>Total</span>
        <span>$${total.toFixed(2)}</span>
      </div>
      <a href="checkout.html" class="checkout-btn">Proceed to Checkout</a>
    `;
  }
}

// Load checkout page
function loadCheckoutPage() {
  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }
  
  const orderSummary = document.getElementById('order-summary-items');
  if (orderSummary) {
    orderSummary.innerHTML = cart.map(item => `
      <div class="order-item">
        <div>
          <div class="order-item-name">${item.name}</div>
          <div class="order-item-quantity">Quantity: ${item.quantity}</div>
        </div>
        <div>$${(item.price * item.quantity).toFixed(2)}</div>
      </div>
    `).join('');
  }
  
  const orderTotal = document.getElementById('order-total');
  if (orderTotal) {
    const subtotal = getCartTotal();
    const tax = subtotal * 0.15;
    const total = subtotal + tax;
    orderTotal.textContent = `$${total.toFixed(2)}`;
  }
  
  // Handle checkout form submission
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
      e.preventDefault();
      handleCheckout();
    });
  }
}

// Handle checkout
function handleCheckout() {
  // Get form data
  const formData = {
    firstName: document.getElementById('firstName').value,
    lastName: document.getElementById('lastName').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    address: document.getElementById('address').value,
    city: document.getElementById('city').value,
    zipCode: document.getElementById('zipCode').value,
    paymentMethod: document.getElementById('paymentMethod').value,
    cardNumber: document.getElementById('cardNumber')?.value || '',
    expiryDate: document.getElementById('expiryDate')?.value || '',
    cvv: document.getElementById('cvv')?.value || '',
    specialInstructions: document.getElementById('specialInstructions').value
  };
  
  // Simple validation
  if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.address) {
    alert('Please fill in all required fields');
    return;
  }
  
  // Create order object
  const order = {
    orderId: 'ORD-' + Date.now(),
    items: cart,
    customer: formData,
    total: getCartTotal() * 1.15,
    date: new Date().toISOString()
  };
  
  // Save order to localStorage (in a real app, this would go to a server)
  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  
  // Clear cart
  cart = [];
  saveCart();
  updateCartCount();
  
  // Redirect to confirmation page
  window.location.href = `order-confirmation.html?orderId=${order.orderId}`;
}

// Show notification
function showNotification(message) {
  // Create notification element
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: var(--primary-color);
    color: white;
    padding: 1rem 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add CSS animations for notification
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
