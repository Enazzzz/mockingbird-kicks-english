// Cart Module - Handles all cart functionality
class CartManager {
    constructor() {
        this.cart = [];
        this.init();
    }

    init() {
        this.loadCart();
        this.setupEventListeners();
        this.updateCartDisplay();
    }

    setupEventListeners() {
        // Cart icon click
        const cartIcon = document.getElementById('cart-icon');
        if (cartIcon) {
            cartIcon.addEventListener('click', () => {
                this.openCart();
            });
        }

        // Close cart
        const closeCart = document.getElementById('close-cart');
        if (closeCart) {
            closeCart.addEventListener('click', () => {
                this.closeCart();
            });
        }

        // Close cart when clicking overlay
        const cartModal = document.getElementById('cart-modal');
        if (cartModal) {
            cartModal.addEventListener('click', (e) => {
                if (e.target === cartModal) {
                    this.closeCart();
                }
            });
        }

        // Checkout button
        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                this.checkout();
            });
        }
    }

    addToCart(productId, buttonElement) {
        // First try to find product in global products array
        let product = this.findProduct(productId);

        // If not found globally, try to extract from current page (for product pages)
        if (!product && window.products) {
            product = window.products.find(p => p.id === productId);
        }

        // If still not found, create a minimal product object from page data
        if (!product) {
            // Try to extract product data from the current page
            const productName = document.querySelector('.product-title, .brand-title');
            const productPrice = document.querySelector('.product-price, .price');
            const productImage = document.querySelector('.product-image, .product-img');

            if (productName && productPrice && productImage) {
                product = {
                    id: productId,
                    name: productName.textContent.split('(')[0].trim(),
                    price: productPrice.textContent.trim(),
                    image: productImage.src,
                    character: productName.textContent.split('(')[1]?.replace(')', '').trim() || 'Character'
                };
            }
        }

        if (product) {
            this.cart.push(product);

            // Button animation
            if (buttonElement) {
                buttonElement.classList.add('clicked');
                setTimeout(() => {
                    buttonElement.classList.remove('clicked');
                }, 200);
            }

            this.saveCart();
            this.updateCartDisplay();
            this.showNotification(`${product.name} added to cart! (${this.cart.length} items)`);
        }
    }

    removeFromCart(index) {
        if (index >= 0 && index < this.cart.length) {
            const removedItem = this.cart.splice(index, 1)[0];
            this.saveCart();
            this.updateCartDisplay();
            this.showNotification('Item removed from cart');
        }
    }

    findProduct(productId) {
        return products.find(p => p.id === productId);
    }

    updateCartDisplay() {
        this.updateCartCount();
        this.updateCartItems();
        this.updateCartTotal();
    }

    updateCartCount() {
        const cartCountElement = document.getElementById('cart-count');
        if (cartCountElement) {
            cartCountElement.textContent = this.cart.length;
            if (this.cart.length === 0) {
                cartCountElement.style.display = 'none';
            } else {
                cartCountElement.style.display = 'block';
            }
        }
    }

    updateCartItems() {
        const cartItems = document.getElementById('cart-items');
        if (!cartItems) return;

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            return;
        }

        const cartHTML = this.cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" />
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-character">${item.character}</div>
                    <div class="cart-item-price">${item.price}</div>
                </div>
                <button class="remove-item" data-index="${index}" title="Remove item">&times;</button>
            </div>
        `).join('');

        cartItems.innerHTML = cartHTML;

        // Add remove button event listeners
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.removeFromCart(index);
            });
        });
    }

    updateCartTotal() {
        const cartTotal = document.getElementById('cart-total');
        if (cartTotal) {
            cartTotal.textContent = this.calculateTotal().toFixed(2);
        }
    }

    calculateTotal() {
        return this.cart.reduce((total, item) => {
            const price = parseFloat(item.price.replace('$', ''));
            return total + price;
        }, 0);
    }

    openCart() {
        const cartModal = document.getElementById('cart-modal');
        if (cartModal) {
            cartModal.classList.add('show');
        }
    }

    closeCart() {
        const cartModal = document.getElementById('cart-modal');
        if (cartModal) {
            cartModal.classList.remove('show');
        }
    }

    checkout() {
        if (this.cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        alert(`Checkout functionality would process ${this.cart.length} items for $${this.calculateTotal().toFixed(2)}`);
    }

    showNotification(message) {
        const notification = document.getElementById('cart-notification');
        if (notification) {
            notification.textContent = message;
            notification.classList.add('show');
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }
    }

    loadCart() {
        const savedCart = localStorage.getItem('finchCart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }

    saveCart() {
        localStorage.setItem('finchCart', JSON.stringify(this.cart));
    }
}
