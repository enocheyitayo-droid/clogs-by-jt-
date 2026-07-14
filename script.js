// ClOGS BY JT - JavaScript Functionality

// Product Data
const products = [
    {
        id: 1,
        name: "Classic Leather Clogs Black",
        price: 35000,
        image: "images/IMG-20251007-WA0225.jpg",
        description: "Premium leather clogs with exceptional comfort and style. Perfect for everyday wear.",
        sizes: ["40", "41", "42", "43", "44", "45"],
        inStock: true
    },
    {
        id: 2,
        name: "Premium Suede Clogs Brown",
        price: 27500,
        image: "images/WhatsApp Image 2025-10-07 at 11.33.53_4730ea0a.jpg",
        description: "Luxurious suede material with superior craftsmanship. A timeless addition to your wardrobe.",
        sizes: ["40", "41", "42", "43", "44", "45"],
        inStock: true
    },
    {
        id: 3,
        name: "Designer Clogs White",
        price: 40.00,
        image: "images/IMG-20251007-WA0227.jpg",
        description: "Elegant white designer clogs with modern aesthetics. Currently unavailable.",
        sizes: ["40", "41", "42", "43", "44", "45"],
        inStock: false
    },
    {
        id: 4,
        name: "Comfort Clogs Navy",
        price: 28500,
        image: "images/IMG-20251007-WA0228.jpg",
        description: "Ultra-comfortable navy clogs designed for all-day wear. Breathable and durable.",
        sizes: ["40", "41", "42", "43", "44", "45"],
        inStock: true
    },
    {
        id: 5,
        name: "Limited Edition Clogs Red",
        price: 40500,
        image: "images/IMG-20251007-WA0229.jpg",
        description: "Exclusive limited edition red clogs. Stand out with this bold statement piece.",
        sizes: ["40", "41", "42", "43", "44", "45"],
        inStock: true
    },
    {
        id: 6,
        name: "Sport Clogs Grey",
        price: 19000,
        image: "images/IMG-20251007-WA0230.jpg",
        description: "Athletic-inspired grey clogs with enhanced support. Perfect for active lifestyles.",
        sizes: ["40", "41", "42", "43", "44", "45"],
        inStock: true
    },
    {
        id: 7,
        name: "Luxury Clogs Tan",
        price: 42400,
        image: "images/IMG-20251007-WA0232.jpg",
        description: "Premium tan leather clogs with sophisticated design. Currently sold out.",
        sizes: ["40", "41", "42", "43", "44", "45"],
        inStock: false
    },
    {
        id: 8,
        name: "Urban Clogs Black",
        price: 40000,
        image: "images/IMG-20251007-WA0226.jpg",
        description: "Modern urban design with sleek black finish. Versatile for any occasion.",
        sizes: ["40", "41", "42", "43", "44", "45"],
        inStock: true
    }
];

// Cart Management
let cart = [];
const shippingFee = 3000;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeProductCards();
    initializeCart();
    updateCartCount();
});

// Initialize Product Cards with Click Events
function initializeProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach((card, index) => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            openProductModal(products[index]);
        });
    });
}

// Open Product Modal
function openProductModal(product) {
    // Create modal HTML
    const modalHTML = `
        <div class="product-modal" id="productModal">
            <div class="modal-overlay" onclick="closeProductModal()"></div>
            <div class="modal-content">
                <button class="modal-close" onclick="closeProductModal()">&times;</button>
                
                <div class="modal-grid">
                    <div class="modal-image-sectio
                        <img src="${product.image}" alt="${product.name}" class="modal-image">
                    </div>
                    
                    <div class="modal-info-section">
                        <h2 class="modal-title">${product.name}</h2>
                        <p class="modal-price">${product.inStock ? formatNaira(product.price) : 'Sold Out'}</p>
                        <p class="modal-description">${product.description}</p>
                        
                        ${product.inStock ? `
                            <div class="size-selector">
                                <label class="size-label">Select Size:</label>
                                <div class="size-options">
                                    ${product.sizes.map(size => `
                                        <button class="size-option" data-size="${size}">${size}</button>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <div class="quantity-selector">
                                <label class="quantity-label">Quantity:</label>
                                <div class="quantity-controls">
                                    <button class="quantity-btn" onclick="decreaseQuantity()">-</button>
                                    <input type="number" id="quantityInput" value="1" min="1" max="10" readonly>
                                    <button class="quantity-btn" onclick="increaseQuantity()">+</button>
                                </div>
                            </div>
                            
                            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                                Add to Cart
                            </button>
                        ` : `
                            <button class="sold-out-btn" disabled>
                                Out of Stock
                            </button>
                        `}
                        
                        <div class="product-features">
                            <h3>Product Features:</h3>
                            <ul>
                                <li>Premium quality materials</li>
                                <li>Handcrafted design</li>
                                <li>Comfortable all-day wear</li>
                                <li>Durable construction</li>
                                <li>Easy to clean</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Initialize size selection
    if (product.inStock) {
        initializeSizeSelection();
    }
}

// Close Product Modal
function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Initialize Size Selection
function initializeSizeSelection() {
    const sizeButtons = document.querySelectorAll('.size-option');
    
    sizeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            sizeButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
        });
    });
}

// Quantity Controls
function increaseQuantity() {
    const input = document.getElementById('quantityInput');
    let value = parseInt(input.value);
    if (value < 10) {
        input.value = value + 1;
    }
}

function decreaseQuantity() {
    const input = document.getElementById('quantityInput');
    let value = parseInt(input.value);
    if (value > 1) {
        input.value = value - 1;
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const selectedSize = document.querySelector('.size-option.active');
    const quantity = parseInt(document.getElementById('quantityInput').value);
    
    if (!selectedSize) {
        alert('Please select a size');
        return;
    }
    
    const cartItem = {
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize.dataset.size,
        quantity: quantity
    };
    
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && item.size === cartItem.size
    );
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push(cartItem);
    }
    
    // Save cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show success message
    showNotification('Item added to cart!');
    
    // Close modal
    closeProductModal();
}

// Initialize Cart
function initializeCart() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    
    // Add click event to cart icon
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.addEventListener('click', openCartModal);
}

// Update Cart Count
function updateCartCount() {
    const cartIcon = document.querySelector('.cart-icon');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (totalItems > 0) {
        cartIcon.innerHTML = `🛒 <span class="cart-count">${totalItems}</span>`;
    } else {
        cartIcon.innerHTML = '🛒';
    }
}

// Open Cart Modal
function openCartModal() {
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const cartHTML = `
        <div class="cart-modal" id="cartModal">
            <div class="modal-overlay" onclick="closeCartModal()"></div>
            <div class="cart-modal-content">
                <div class="cart-header">
                    <h2>Shopping Cart</h2>
                    <button class="modal-close" onclick="closeCartModal()">&times;</button>
                </div>
                
                <div class="cart-items">
                    ${cart.length === 0 ? `
                        <div class="empty-cart">
                            <p>Your cart is empty</p>
                        </div>
                    ` : cart.map((item, index) => `
                        <div class="cart-item">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                            <div class="cart-item-info">
                                <h3>${item.name}</h3>
                                <p>Size: ${item.size}</p>
                                <p>Quantity: ${item.quantity}</p>
                            </div>
                            <div class="cart-item-price">
                                <p>${formatNaira(item.price * item.quantity)}</p>
                                <button class="remove-item-btn" onclick="removeFromCart(${index})">Remove</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                ${cart.length > 0 ? `
                    <div class="cart-footer">
                        <div class="cart-total">
                            <h3>Total:</h3>
                            <h3>${formatNaira(cartTotal)}</h3>
                        </div>
                        <button class="checkout-btn" onclick="checkout()">Proceed to Checkout</button>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', cartHTML);
    document.body.style.overflow = 'hidden';
}

// Close Cart Modal
function closeCartModal() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Refresh cart modal
    closeCartModal();
    openCartModal();
    
    showNotification('Item removed from cart');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    closeCartModal();
    openCheckoutModal();
}

// Open Checkout Modal
function openCheckoutModal() {
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const checkoutHTML = `
        <div class="checkout-modal" id="checkoutModal">
            <div class="modal-overlay" onclick="closeCheckoutModal()"></div>
            <div class="checkout-modal-content">
                <div class="checkout-header">
                    <h2>Checkout</h2>
                    <button class="modal-close" onclick="closeCheckoutModal()">&times;</button>
                </div>
                
                <div class="checkout-container">
                    <!-- Order Summary -->
                    <div class="order-summary">
                        <h3>Order Summary</h3>
                        <div class="checkout-items">
                            ${cart.map(item => `
                                <div class="checkout-item">
                                    <img src="${item.image}" alt="${item.name}" class="checkout-item-image">
                                    <div class="checkout-item-details">
                                        <p class="item-name">${item.name}</p>
                                        <p class="item-details">Size: ${item.size} | Qty: ${item.quantity}</p>
                                        <p class="item-price">${formatNaira(item.price * item.quantity)}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <div class="order-totals">
                            <div class="total-line">
                                <span>Subtotal (${totalItems} items):</span>
                                <span>${formatNaira(cartTotal)}</span>
                            </div>
                            <div class="total-line">
                                <span>Shipping:</span>
                                <span>${cartTotal > 100000 ? '₦0' : '₦3,000'}</span>
                            </div>
                            <div class="total-line">
                                <span>Tax:</span>
                                <span>${formatNaira(cartTotal * 0.08)}</span>
                            </div>
                            <div class="total-line final-total">
                                <span>Total:</span>
                                <span>${formatNaira(cartTotal + (cartTotal > 100000 ? 0 : 3,000) + (cartTotal * 0.08))}</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Checkout Form -->
                    <div class="checkout-form-section">
                        <form id="checkoutForm" class="checkout-form">
                            <!-- Contact Information -->
                            <div class="form-section">
                                <h3>Contact Information</h3>
                                <div class="form-row">
                                    <input type="email" id="email" name="email" placeholder="Email Address" required>
                                </div>
                                <div class="form-row">
                                    <input type="tel" id="phone" name="phone" placeholder="Phone Number" required>
                                </div>
                            </div>
                            
                            <!-- Shipping Address -->
                            <div class="form-section">
                                <h3>Shipping Address</h3>
                                <div class="form-row">
                                    <input type="text" id="firstName" name="firstName" placeholder="First Name" required>
                                    <input type="text" id="lastName" name="lastName" placeholder="Last Name" required>
                                </div>
                                <div class="form-row">
                                    <input type="text" id="address" name="address" placeholder="Street Address" required>
                                </div>
                                <div class="form-row">
                                    <input type="text" id="apartment" name="apartment" placeholder="Apartment, suite, etc. (optional)">
                                </div>
                                <div class="form-row">
                                    <input type="text" id="city" name="city" placeholder="City" required>
                                    <select id="state" name="state" required>
                                        <option value="">Select State</option>
                                        <option value="Abia">Abia</option>
                                        <option value="Adamawa">Adamawa</option>
                                        <option value="Akwa Ibom">Akwa Ibom</option>
                                        <option value="Anambra">Anambra</option>
                                        <option value="Bauchi">Bauchi</option>
                                        <option value="Bayelsa">Bayelsa</option>
                                        <option value="Benue">Benue</option>
                                        <option value="Borno">Borno</option>
                                        <option value="Cross River">Cross River</option>
                                        <option value="Delta">Delta</option>
                                        <option value="Ebonyi">Ebonyi</option>
                                        <option value="Edo">Edo</option>
                                        <option value="Ekiti">Ekiti</option>
                                        <option value="Enugu">Enugu</option>
                                        <option value="FCT">FCT</option>
                                        <option value="Gombe">Gombe</option>
                                        <option value="Imo">Imo</option>
                                        <option value="Jigawa">Jigawa</option>
                                        <option value="Kaduna">Kaduna</option>
                                        <option value="Kano">Kano</option>
                                        <option value="Katsina">Katsina</option>
                                        <option value="Kebbi">Kebbi</option>
                                        <option value="Kogi">Kogi</option>
                                        <option value="Kwara">Kwara</option>
                                        <option value="Lagos">Lagos</option>
                                        <option value="Nasarawa">Nasarawa</option>
                                        <option value="Niger">Niger</option>
                                        <option value="Ogun">Ogun</option>
                                        <option value="Ondo">Ondo</option>
                                        <option value="Osun">Osun</option>
                                        <option value="Oyo">Oyo</option>
                                        <option value="Plateau">Plateau</option>
                                        <option value="Rivers">Rivers</option>
                                        <option value="Sokoto">Sokoto</option>
                                        <option value="Taraba">Taraba</option>
                                        <option value="Yobe">Yobe</option>
                                        <option value="Zamfara">Zamfara</option>
                                    </select>
                                    <input type="text" id="zipCode" name="zipCode" placeholder="ZIP Code" required>
                                </div>
                            </div>
                            
                            <!-- Billing Address -->
                            <div class="form-section">
                                <div class="billing-same-as-shipping">
                                    <label>
                                        <input type="checkbox" id="sameAsShipping" checked onchange="toggleBillingAddress()">
                                        Billing address is the same as shipping address
                                    </label>
                                </div>
                                
                                <div id="billingAddressSection" class="billing-address-section" style="display: none;">
                                    <h3>Billing Address</h3>
                                    <div class="form-row">
                                        <input type="text" id="billingFirstName" name="billingFirstName" placeholder="First Name">
                                        <input type="text" id="billingLastName" name="billingLastName" placeholder="Last Name">
                                    </div>
                                    <div class="form-row">
                                        <input type="text" id="billingAddress" name="billingAddress" placeholder="Street Address">
                                    </div>
                                    <div class="form-row">
                                        <input type="text" id="billingApartment" name="billingApartment" placeholder="Apartment, suite, etc. (optional)">
                                    </div>
                                    <div class="form-row">
                                        <input type="text" id="billingCity" name="billingCity" placeholder="City">
                                        <select id="billingState" name="billingState">
                                            <option value="">Select State</option>
                                            <option value="Abia">Abia</option>
                                            <option value="Adamawa">Adamawa</option>
                                            <option value="Akwa Ibom">Akwa Ibom</option>
                                            <option value="Anambra">Anambra</option>
                                            <option value="Bauchi">Bauchi</option>
                                            <option value="Bayelsa">Bayelsa</option>
                                            <option value="Benue">Benue</option>
                                            <option value="Borno">Borno</option>
                                            <option value="Cross River">Cross River</option>
                                            <option value="Delta">Delta</option>
                                            <option value="Ebonyi">Ebonyi</option>
                                            <option value="Edo">Edo</option>
                                            <option value="Ekiti">Ekiti</option>
                                            <option value="Enugu">Enugu</option>
                                            <option value="FCT">FCT</option>
                                            <option value="Gombe">Gombe</option>
                                            <option value="Imo">Imo</option>
                                            <option value="Jigawa">Jigawa</option>
                                            <option value="Kaduna">Kaduna</option>
                                            <option value="Kano">Kano</option>
                                            <option value="Katsina">Katsina</option>
                                            <option value="Kebbi">Kebbi</option>
                                            <option value="Kogi">Kogi</option>
                                            <option value="Kwara">Kwara</option>
                                            <option value="Lagos">Lagos</option>
                                            <option value="Nasarawa">Nasarawa</option>
                                            <option value="Niger">Niger</option>
                                            <option value="Ogun">Ogun</option>
                                            <option value="Ondo">Ondo</option>
                                            <option value="Osun">Osun</option>
                                            <option value="Oyo">Oyo</option>
                                            <option value="Plateau">Plateau</option>
                                            <option value="Rivers">Rivers</option>
                                            <option value="Sokoto">Sokoto</option>
                                            <option value="Taraba">Taraba</option>
                                            <option value="Yobe">Yobe</option>
                                            <option value="Zamfara">Zamfara</option>
                                        </select>
                                        <input type="text" id="billingZipCode" name="billingZipCode" placeholder="ZIP Code">
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Payment Information -->
                            <div class="form-section">
                                <h3>Payment Information</h3>
                                <div class="form-row">
                                    <input type="text" id="cardNumber" name="cardNumber" placeholder="Card Number" maxlength="19" required>
                                </div>
                                <div class="form-row">
                                    <input type="text" id="expiryDate" name="expiryDate" placeholder="MM/YY" maxlength="5" required>
                                    <input type="text" id="cvv" name="cvv" placeholder="CVV" maxlength="4" required>
                                </div>
                                <div class="form-row">
                                    <input type="text" id="cardName" name="cardName" placeholder="Name on Card" required>
                                </div>
                            </div>
                            
                            <!-- Submit Button -->
                            <button type="submit" class="place-order-btn">
                                Place Order - ${formatNaira(cartTotal + (cartTotal > 100000 ? 0 : 0) + (cartTotal * 0.08))}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', checkoutHTML);
    document.body.style.overflow = 'hidden';
    
    // Initialize form functionality
    initializeCheckoutForm();
}

// Close Checkout Modal
function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Toggle Billing Address
function toggleBillingAddress() {
    const checkbox = document.getElementById('sameAsShipping');
    const billingSection = document.getElementById('billingAddressSection');
    
    if (checkbox.checked) {
        billingSection.style.display = 'none';
        // Clear billing fields
        billingSection.querySelectorAll('input, select').forEach(field => {
            field.required = false;
            field.value = '';
        });
    } else {
        billingSection.style.display = 'block';
        // Make billing fields required
        billingSection.querySelectorAll('input[id*="billing"]:not([id*="Apartment"])').forEach(field => {
            field.required = true;
        });
        billingSection.querySelector('#billingState').required = true;
    }
}

// Initialize Checkout Form
function initializeCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    
    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    cardNumberInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
    
    // Expiry date formatting
    const expiryInput = document.getElementById('expiryDate');
    expiryInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
    });
    
    // CVV formatting
    const cvvInput = document.getElementById('cvv');
    cvvInput.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });
    
    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 6) {
            value = '(' + value.substring(0, 3) + ') ' + value.substring(3, 6) + '-' + value.substring(6, 10);
        } else if (value.length >= 3) {
            value = '(' + value.substring(0, 3) + ') ' + value.substring(3);
        }
        e.target.value = value;
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        processOrder();
    });
}

// Process Order
function processOrder() {
    // Simulate order processing
    const orderNumber = Math.floor(Math.random() * 1000000) + 100000;
    
    // Show processing animation
    showProcessingAnimation();
    
    setTimeout(() => {
        // Clear cart
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        // Close checkout modal
        closeCheckoutModal();
        
        // Show success message
        showOrderConfirmation(orderNumber);
    }, 3000);
}

// Show Processing Animation
function showProcessingAnimation() {
    const processingHTML = `
        <div class="processing-overlay">
            <div class="processing-content">
                <div class="spinner"></div>
                <h3>Processing your order...</h3>
                <p>Please wait while we process your payment</p>
            </div>
        </div>
    `;
    
    document.getElementById('checkoutModal').insertAdjacentHTML('beforeend', processingHTML);
}

// Show Order Confirmation
function showOrderConfirmation(orderNumber) {
    const confirmationHTML = `
        <div class="order-confirmation-modal" id="orderConfirmationModal">
            <div class="modal-overlay" onclick="closeOrderConfirmation()"></div>
            <div class="confirmation-content">
                <div class="success-icon">✅</div>
                <h2>Order Confirmed!</h2>
                <p>Thank you for your purchase!</p>
                <div class="order-details">
                    <p><strong>Order Number:</strong> #${orderNumber}</p>
                    <p><strong>Confirmation Email:</strong> Sent to your email address</p>
                    <p><strong>Estimated Delivery:</strong> 3-5 business days</p>
                </div>
                <button class="continue-shopping-btn" onclick="closeOrderConfirmation()">
                    Continue Shopping
                </button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', confirmationHTML);
}

// Close Order Confirmation
function closeOrderConfirmation() {
    const modal = document.getElementById('orderConfirmationModal');
    if (modal) {
        modal.remove();
    }
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Search Functionality
document.querySelector('.search-icon').addEventListener('click', function() {
    alert('Search functionality would be implemented here!');
});

// Newsletter Form
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('.newsletter-input').value;
    showNotification('Thank you for subscribing!');
    this.reset();
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Helper function for Naira formatting
function formatNaira(amount) {
    return '₦' + Number(amount).toLocaleString();
}