// Sample data for restaurants and menu items with enhanced properties
// import React from "react";

const restaurants = [
    {
        id: 1,
        name: "Pizza Palace",
        cuisine: "Italian, Pizza",
        rating: 4.5,
        deliveryTime: "25-35 min",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true,
        discount: "20% OFF"
    },
    {
        id: 2,
        name: "Burger Hub",
        cuisine: "American, Burgers",
        rating: 4.3,
        deliveryTime: "20-30 min",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: false,
        discount: "Free Delivery"
    },
    {
        id: 3,
        name: "Sushi Express",
        cuisine: "Japanese, Sushi",
        rating: 4.7,
        deliveryTime: "30-40 min",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true,
        discount: "15% OFF"
    },
    {
        id: 4,
        name: "Taco Fiesta",
        cuisine: "Mexican, Tacos",
        rating: 4.4,
        deliveryTime: "15-25 min",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: false,
        discount: "Buy 1 Get 1"
    }
];

const menuItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        description: "Classic pizza with tomato sauce, mozzarella, and fresh basil leaves",
        price: 12.99,
        category: "Pizza",
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        restaurantId: 1,
        popular: true,
        spicy: false,
        vegetarian: true
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        description: "Pizza with tomato sauce, mozzarella, and premium pepperoni",
        price: 14.99,
        category: "Pizza",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        restaurantId: 1,
        popular: true,
        spicy: false,
        vegetarian: false
    },
    {
        id: 3,
        name: "Classic Cheeseburger",
        description: "Beef patty with cheese, lettuce, tomato, and special sauce",
        price: 9.99,
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        restaurantId: 2,
        popular: true,
        spicy: false,
        vegetarian: false
    },
    {
        id: 4,
        name: "Bacon Burger",
        description: "Beef patty with crispy bacon, cheese, and caramelized onions",
        price: 11.99,
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        restaurantId: 2,
        popular: false,
        spicy: false,
        vegetarian: false
    },
    {
        id: 5,
        name: "California Roll",
        description: "Crab, avocado, and cucumber roll with sesame seeds",
        price: 8.99,
        category: "Sushi",
        image: "https://images.unsplash.com/photo-1617196034796-73dfa7e1f3e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        restaurantId: 3,
        popular: true,
        spicy: false,
        vegetarian: false
    },
    {
        id: 6,
        name: "Salmon Nigiri",
        description: "Fresh salmon slices on seasoned rice with wasabi",
        price: 10.99,
        category: "Sushi",
        image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        restaurantId: 3,
        popular: false,
        spicy: false,
        vegetarian: false
    },
    {
        id: 7,
        name: "Beef Tacos",
        description: "Three soft tacos with seasoned beef, lettuce, and cheese",
        price: 7.99,
        category: "Tacos",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        restaurantId: 4,
        popular: true,
        spicy: true,
        vegetarian: false
    },
    {
        id: 8,
        name: "Chicken Quesadilla",
        description: "Grilled tortilla with chicken, cheese, and peppers",
        price: 9.99,
        category: "Mexican",
        image: "https://images.unsplash.com/photo-1565299585323-38174c13fae8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        restaurantId: 4,
        popular: false,
        spicy: false,
        vegetarian: false
    }
];

// Cart state with enhanced properties
let cart = [];
let cartCount = 0;
let cartTotal = 0;
let currentRestaurant = null;

// DOM elements
const restaurantsContainer = document.getElementById('restaurantsContainer');
const menuCategoriesContainer = document.getElementById('menuCategories');
const menuItemsContainer = document.getElementById('menuItemsContainer');
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const cartCountElement = document.querySelector('.cart-count');
const checkoutBtn = document.getElementById('checkoutBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const searchInput = document.querySelector('.search-box input');
const searchButton = document.querySelector('.search-box button');

// Initialize the app
function init() {
    renderRestaurants();
    renderCategories();
    renderMenuItems();
    setupEventListeners();
    createMobileNav();
    setupScrollAnimations();
    setupHeaderScroll();
    setupLoadingStates();
    
    // Add initial animations
    setTimeout(() => {
        animateHeroElements();
    }, 100);
}

// Enhanced hero animations
function animateHeroElements() {
    const heroElements = document.querySelectorAll('.hero h1, .hero p, .search-box');
    heroElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
        el.classList.add('animate-fade-in');
    });
}

// Setup scroll animations for elements
function setupScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                
                // Special animation for section titles
                if (entry.target.classList.contains('section-title')) {
                    entry.target.classList.add('in-view');
                }
            }
        });
    }, observerOptions);
    
    // Observe all animate-able elements
    const animatedElements = document.querySelectorAll('.restaurant-card, .menu-item, .section-title');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Setup header scroll effect
function setupHeaderScroll() {
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });
}

// Setup loading states
function setupLoadingStates() {
    // Add loading state to buttons when clicked
    document.addEventListener('click', (e) => {
        if (e.target.matches('.btn, .add-to-cart, .category-btn')) {
            const btn = e.target.closest('.btn, .add-to-cart, .category-btn');
            if (btn && !btn.classList.contains('loading')) {
                btn.classList.add('loading');
                setTimeout(() => {
                    btn.classList.remove('loading');
                }, 1000);
            }
        }
    });
}

// Enhanced restaurant rendering with animations
function renderRestaurants() {
    restaurantsContainer.innerHTML = '';
    
    restaurants.forEach((restaurant, index) => {
        const restaurantCard = document.createElement('div');
        restaurantCard.className = 'col-md-6 col-lg-3';
        restaurantCard.innerHTML = `
            <div class="restaurant-card h-100 shadow-sm rounded overflow-hidden bg-white" 
                 style="animation-delay: ${index * 0.1}s">
                <div class="position-relative overflow-hidden">
                    <img src="${restaurant.image}" alt="${restaurant.name}" 
                         class="restaurant-img w-100" style="height: 200px; object-fit: cover;">
                    ${restaurant.featured ? `
                        <div class="position-absolute top-0 start-0 bg-accent text-dark px-3 py-1 m-2 rounded-pill fw-bold">
                            <i class="fas fa-star me-1"></i> Featured
                        </div>
                    ` : ''}
                    <div class="position-absolute top-0 end-0 bg-primary text-white px-2 py-1 m-2 rounded">
                        <i class="fas fa-star me-1"></i> ${restaurant.rating}
                    </div>
                    <div class="position-absolute bottom-0 start-0 end-0 bg-dark bg-opacity-75 text-white p-2">
                        <div class="fw-bold">${restaurant.discount}</div>
                    </div>
                </div>
                <div class="restaurant-info p-3">
                    <div class="restaurant-name fw-bold fs-5 mb-1">${restaurant.name}</div>
                    <div class="restaurant-cuisine text-muted mb-2">${restaurant.cuisine}</div>
                    <div class="restaurant-details d-flex justify-content-between text-muted small">
                        <div><i class="fas fa-clock me-1"></i> ${restaurant.deliveryTime}</div>
                        <div class="text-primary fw-medium">
                            <i class="fas fa-bolt me-1"></i>Fast
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        restaurantsContainer.appendChild(restaurantCard);
    });
}

// Enhanced categories with animations
function renderCategories() {
    const categories = [...new Set(menuItems.map(item => item.category))];
    categories.unshift('All');
    
    menuCategoriesContainer.innerHTML = '';
    
    categories.forEach((category, index) => {
        const categoryBtn = document.createElement('button');
        categoryBtn.className = `category-btn btn ${index === 0 ? 'btn-primary' : 'btn-outline-primary'} rounded-pill px-4 py-2`;
        categoryBtn.style.animationDelay = `${index * 0.05}s`;
        categoryBtn.innerHTML = `
            ${category === 'All' ? '<i class="fas fa-th-large me-2"></i>' : ''}
            ${category}
            ${category !== 'All' ? `<span class="badge bg-light text-dark ms-2">${
                menuItems.filter(item => item.category === category).length
            }</span>` : ''}
        `;
        categoryBtn.dataset.category = category;
        
        categoryBtn.addEventListener('click', (e) => {
            // Remove active class from all buttons
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.classList.remove('btn-primary', 'animate-pulse-gentle');
                btn.classList.add('btn-outline-primary');
            });
            
            // Add active class to clicked button
            categoryBtn.classList.remove('btn-outline-primary');
            categoryBtn.classList.add('btn-primary', 'animate-pulse-gentle');
            
            // Remove animation after 1 second
            setTimeout(() => {
                categoryBtn.classList.remove('animate-pulse-gentle');
            }, 1000);
            
            // Filter menu items with transition
            menuItemsContainer.style.opacity = '0';
            setTimeout(() => {
                if (category === 'All') {
                    renderMenuItems();
                } else {
                    renderMenuItems(category);
                }
                menuItemsContainer.style.opacity = '1';
            }, 300);
        });
        
        menuCategoriesContainer.appendChild(categoryBtn);
    });
}

// Enhanced menu items with advanced features
function renderMenuItems(category = null) {
    menuItemsContainer.innerHTML = '';
    
    const filteredItems = category ? 
        menuItems.filter(item => item.category === category) : 
        menuItems;
    
    if (filteredItems.length === 0) {
        menuItemsContainer.innerHTML = `
            <div class="col-12 text-center py-5 animate-fade-in">
                <i class="fas fa-utensils fs-1 text-muted mb-3"></i>
                <h4 class="text-muted mb-3">No items found</h4>
                <p class="text-muted">Try selecting a different category</p>
            </div>
        `;
        return;
    }
    
    filteredItems.forEach((item, index) => {
        const menuItem = document.createElement('div');
        menuItem.className = 'col-md-6 col-lg-4';
        menuItem.innerHTML = `
            <div class="menu-item h-100 bg-white rounded shadow-sm overflow-hidden" 
                 style="animation-delay: ${index * 0.1}s">
                <div class="d-flex">
                    <div class="position-relative flex-shrink-0">
                        <img src="${item.image}" alt="${item.name}" 
                             class="item-img" style="width: 140px; height: 140px; object-fit: cover;">
                        ${item.popular ? `
                            <div class="position-absolute top-0 start-0 bg-warning text-dark px-2 py-1 small">
                                <i class="fas fa-fire me-1"></i> Popular
                            </div>
                        ` : ''}
                        ${item.spicy ? `
                            <div class="position-absolute top-0 end-0 bg-danger text-white px-2 py-1 small">
                                <i class="fas fa-pepper-hot"></i>
                            </div>
                        ` : ''}
                        ${item.vegetarian ? `
                            <div class="position-absolute bottom-0 start-0 bg-success text-white px-2 py-1 small">
                                <i class="fas fa-leaf"></i> Veg
                            </div>
                        ` : ''}
                    </div>
                    <div class="item-info p-3 d-flex flex-column justify-content-between flex-grow-1">
                        <div>
                            <div class="item-name fw-bold mb-1">${item.name}</div>
                            <div class="item-description text-muted small mb-2">${item.description}</div>
                            <div class="d-flex gap-2 mb-2">
                                ${item.spicy ? '<span class="badge bg-danger">Spicy</span>' : ''}
                                ${item.vegetarian ? '<span class="badge bg-success">Vegetarian</span>' : ''}
                                ${item.popular ? '<span class="badge bg-warning text-dark">Popular</span>' : ''}
                            </div>
                        </div>
                        <div class="item-footer d-flex justify-content-between align-items-center">
                            <div class="item-price text-primary fw-bold fs-5">$${item.price.toFixed(2)}</div>
                            <button class="add-to-cart btn btn-primary btn-sm rounded-pill px-3 py-2" 
                                    data-id="${item.id}">
                                <i class="fas fa-plus me-1"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        menuItemsContainer.appendChild(menuItem);
    });
    
    // Add event listeners with enhanced animations
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.closest('.add-to-cart').dataset.id);
            addToCart(itemId);
            
            // Enhanced button animation
            const btn = e.target.closest('.add-to-cart');
            btn.classList.add('animate-pulse-gentle', 'hover-lift');
            btn.innerHTML = '<i class="fas fa-check me-1"></i> Added!';
            
            setTimeout(() => {
                btn.classList.remove('animate-pulse-gentle', 'hover-lift');
                btn.innerHTML = '<i class="fas fa-plus me-1"></i> Add';
            }, 1500);
        });
    });
}

// Enhanced add to cart with advanced animations
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (!item) return;
    
    // Check if item already exists in cart
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCart();
    
    // Enhanced notification
    showNotification(`${item.name} added to cart!`, 'success');
    
    // Enhanced cart icon animation
    cartIcon.classList.add('animate-bounce-in', 'shadow-glow');
    setTimeout(() => {
        cartIcon.classList.remove('animate-bounce-in', 'shadow-glow');
    }, 1000);
}

// Enhanced cart update with animations
function updateCart() {
    // Update cart count with animation
    const newCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    if (newCount !== cartCount) {
        cartCountElement.classList.add('animate-pulse-gentle');
        setTimeout(() => {
            cartCountElement.classList.remove('animate-pulse-gentle');
        }, 1000);
    }
    
    cartCount = newCount;
    cartCountElement.textContent = cartCount;
    
    // Update cart total
    cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
    
    // Render cart items
    renderCartItems();
}

// Enhanced cart items rendering
function renderCartItems() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center py-5 animate-fade-in">
                <i class="fas fa-shopping-cart fs-1 text-muted mb-3"></i>
                <h4 class="text-muted mb-3">Your cart is empty</h4>
                <p class="text-muted mb-4">Add some delicious items to get started!</p>
                <button class="btn btn-outline-primary rounded-pill px-4" id="continueShopping">
                    <i class="fas fa-utensils me-2"></i>Browse Menu
                </button>
            </div>
        `;
        
        document.getElementById('continueShopping')?.addEventListener('click', closeCartModal);
        return;
    }
    
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item bg-light rounded p-3 mb-3';
        cartItem.style.animationDelay = `${index * 0.05}s`;
        cartItem.innerHTML = `
            <div class="d-flex gap-3">
                <div class="position-relative">
                    <img src="${item.image}" alt="${item.name}" 
                         class="cart-item-img rounded" style="width: 80px; height: 80px; object-fit: cover;">
                    ${item.spicy ? `
                        <div class="position-absolute top-0 end-0 bg-danger text-white rounded-circle d-flex align-items-center justify-content-center"
                             style="width: 20px; height: 20px; font-size: 10px;">
                            <i class="fas fa-pepper-hot"></i>
                        </div>
                    ` : ''}
                </div>
                <div class="cart-item-details flex-grow-1">
                    <div class="cart-item-name fw-bold mb-1">${item.name}</div>
                    <div class="cart-item-price text-primary fw-bold mb-2">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls d-flex align-items-center gap-2">
                        <button class="quantity-btn btn btn-outline-secondary btn-sm rounded-circle decrease" 
                                data-id="${item.id}" style="width: 32px; height: 32px;">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="fw-bold mx-2 fs-6">${item.quantity}</span>
                        <button class="quantity-btn btn btn-outline-secondary btn-sm rounded-circle increase" 
                                data-id="${item.id}" style="width: 32px; height: 32px;">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="quantity-btn btn btn-outline-danger btn-sm rounded-circle remove ms-auto" 
                                data-id="${item.id}" style="width: 32px; height: 32px;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Enhanced event listeners for cart controls
    document.querySelectorAll('.decrease').forEach(button => {
        button.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.closest('.decrease').dataset.id);
            decreaseQuantity(itemId);
            animateButton(e.target.closest('.decrease'));
        });
    });
    
    document.querySelectorAll('.increase').forEach(button => {
        button.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.closest('.increase').dataset.id);
            increaseQuantity(itemId);
            animateButton(e.target.closest('.increase'));
        });
    });
    
    document.querySelectorAll('.remove').forEach(button => {
        button.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.closest('.remove').dataset.id);
            removeFromCart(itemId);
            animateButton(e.target.closest('.remove'));
        });
    });
}

// Button animation helper
function animateButton(button) {
    button.classList.add('animate-pulse-gentle');
    setTimeout(() => {
        button.classList.remove('animate-pulse-gentle');
    }, 300);
}

// Cart quantity functions
function decreaseQuantity(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item && item.quantity > 1) {
        item.quantity -= 1;
    } else {
        removeFromCart(itemId);
        return;
    }
    updateCart();
}

function increaseQuantity(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity += 1;
    }
    updateCart();
}

function removeFromCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
    
    if (item) {
        showNotification(`${item.name} removed from cart`, 'warning');
    }
}

// Enhanced notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    
    const icons = {
        success: 'fa-check-circle',
        warning: 'fa-exclamation-triangle',
        error: 'fa-times-circle',
        info: 'fa-info-circle'
    };
    
    const colors = {
        success: 'var(--gradient-primary)',
        warning: 'var(--gradient-accent)',
        error: 'linear-gradient(135deg, #ff6b6b, #ff5252)',
        info: 'var(--gradient-secondary)'
    };
    
    notification.className = 'glass animate-fade-in position-fixed rounded shadow-lg z-50';
    notification.style.cssText = `
        bottom: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 20px;
        max-width: 300px;
        transform: translateX(400px);
        opacity: 0;
        transition: all 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55);
        z-index: 1100;
    `;
    
    notification.innerHTML = `
        <div class="d-flex align-items-center gap-3">
            <i class="fas ${icons[type]} fs-5"></i>
            <span class="flex-grow-1">${message}</span>
            <button class="btn-close btn-close-white" style="filter: brightness(0) invert(1);"></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 10);
    
    // Close button
    const closeBtn = notification.querySelector('.btn-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto remove
    setTimeout(() => {
        closeNotification(notification);
    }, 4000);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    notification.style.opacity = '0';
    setTimeout(() => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    }, 500);
}

// Enhanced mobile navigation
function createMobileNav() {
    const mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav position-fixed top-0 start-0 h-100 bg-white shadow-lg';
    mobileNav.style.cssText = 'width: 85%; max-width: 320px; z-index: 1001; transform: translateX(-100%); transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);';
    
    mobileNav.innerHTML = `
        <div class="mobile-nav-header d-flex justify-content-between align-items-center p-4 border-bottom">
            <div class="logo d-flex align-items-center gap-2 text-primary fs-4 fw-bold">
                <i class="fas fa-utensils"></i>
                <span>FoodExpress</span>
            </div>
            <button class="close-mobile-nav btn-close fs-5"></button>
        </div>
        <ul class="mobile-nav-links list-unstyled p-4 m-0">
            <li class="mb-3">
                <a href="#" class="text-decoration-none text-dark fw-medium d-block p-2 rounded active">
                    <i class="fas fa-home me-3"></i>Home
                </a>
            </li>
            <li class="mb-3">
                <a href="#" class="text-decoration-none text-dark fw-medium d-block p-2 rounded">
                    <i class="fas fa-utensils me-3"></i>Restaurants
                </a>
            </li>
            <li class="mb-3">
                <a href="#" class="text-decoration-none text-dark fw-medium d-block p-2 rounded">
                    <i class="fas fa-tag me-3"></i>Deals
                </a>
            </li>
            <li class="mb-3">
                <a href="#" class="text-decoration-none text-dark fw-medium d-block p-2 rounded">
                    <i class="fas fa-info-circle me-3"></i>About
                </a>
            </li>
            <li class="mb-3">
                <a href="#" class="text-decoration-none text-dark fw-medium d-block p-2 rounded">
                    <i class="fas fa-phone me-3"></i>Contact
                </a>
            </li>
            <li class="mt-4 pt-3 border-top">
                <button class="btn btn-outline-primary w-100 mb-2 rounded-pill py-2">
                    <i class="fas fa-sign-in-alt me-2"></i>Login
                </button>
                <button class="btn btn-primary w-100 rounded-pill py-2">
                    <i class="fas fa-user-plus me-2"></i>Sign Up
                </button>
            </li>
        </ul>
    `;
    
    document.body.appendChild(mobileNav);
    
    // Mobile nav event listeners
    const closeMobileNav = mobileNav.querySelector('.close-mobile-nav');
    const mobileNavLinks = mobileNav.querySelectorAll('.mobile-nav-links a, .mobile-nav-links button');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.style.transform = 'translateX(0)';
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeMobileNav.addEventListener('click', closeMobileNavFunc);
    
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileNavFunc);
    });
    
    function closeMobileNavFunc() {
        mobileNav.style.transform = 'translateX(-100%)';
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Enhanced event listeners setup
function setupEventListeners() {
    // Enhanced cart toggle
    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeCart.addEventListener('click', closeCartModal);
    overlay.addEventListener('click', closeCartModal);
    
    // Enhanced checkout with loading state
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'warning');
            return;
        }
        
        // Loading state
        const originalText = checkoutBtn.innerHTML;
        checkoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Processing...';
        checkoutBtn.disabled = true;
        checkoutBtn.classList.add('loading');
        
        // Simulate order processing
        setTimeout(() => {
            showNotification('Order placed successfully! 🎉', 'success');
            cart = [];
            updateCart();
            closeCartModal();
            
            // Reset button
            checkoutBtn.innerHTML = originalText;
            checkoutBtn.disabled = false;
            checkoutBtn.classList.remove('loading');
        }, 2000);
    });
    
    // Enhanced search with debouncing
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(e.target.value);
        }, 500);
    });
    
    searchButton.addEventListener('click', () => {
        performSearch(searchInput.value);
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCartModal();
            closeMobileNavFunc();
        }
    });
}

// Enhanced search functionality
function performSearch(searchTerm) {
    if (!searchTerm.trim()) return;
    
    // Show loading state
    const originalHtml = searchButton.innerHTML;
    searchButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    searchButton.disabled = true;
    
    // Simulate search
    setTimeout(() => {
        const results = [
            ...menuItems.filter(item => 
                item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.description.toLowerCase().includes(searchTerm.toLowerCase())
            ),
            ...restaurants.filter(restaurant =>
                restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
            )
        ];
        
        if (results.length > 0) {
            showNotification(`Found ${results.length} results for "${searchTerm}"`, 'info');
            highlightSearchResults(searchTerm);
        } else {
            showNotification(`No results found for "${searchTerm}"`, 'warning');
        }
        
        // Reset search button
        searchButton.innerHTML = originalHtml;
        searchButton.disabled = false;
    }, 1000);
}

// Highlight search results
function highlightSearchResults(searchTerm) {
    const allItems = document.querySelectorAll('.restaurant-name, .item-name, .item-description');
    
    allItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(searchTerm.toLowerCase())) {
            // Add highlight animation
            const parent = item.closest('.restaurant-card, .menu-item');
            if (parent) {
                parent.classList.add('animate-pulse-gentle', 'shadow-glow');
                setTimeout(() => {
                    parent.classList.remove('animate-pulse-gentle', 'shadow-glow');
                }, 2000);
                
                // Scroll to first result
                if (parent === document.querySelector('.restaurant-card, .menu-item')) {
                    parent.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        }
    });
}

// Close cart modal
function closeCartModal() {
    cartModal.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Close mobile nav
function closeMobileNavFunc() {
    const mobileNav = document.querySelector('.mobile-nav');
    if (mobileNav) {
        mobileNav.style.transform = 'translateX(-100%)';
    }
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Initialize the app
document.addEventListener('DOMContentLoaded', init);

// Add service worker for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // This is where you would register your service worker
        // navigator.serviceWorker.register('/sw.js');
    });
}