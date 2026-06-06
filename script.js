 // Shopping Cart Functionality
        let cart = [];
        
        // DOM Elements
        const cartToggle = document.getElementById('cart-toggle');
        const closeCart = document.getElementById('close-cart');
        const cartSidebar = document.getElementById('cart-sidebar');
        const cartOverlay = document.getElementById('cart-overlay');
        const cartCount = document.getElementById('cart-count');
        const sidebarCartCount = document.getElementById('sidebar-cart-count');
        const cartItemsContainer = document.getElementById('cart-items');
        const emptyCartMessage = document.getElementById('empty-cart-message');
        const cartSubtotal = document.getElementById('cart-subtotal');
        const cartTotal = document.getElementById('cart-total');
        const checkoutBtn = document.getElementById('checkout-btn');
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        
        // Toggle Cart
        cartToggle.addEventListener('click', () => {
            cartSidebar.classList.remove('translate-x-full');
            cartOverlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
        
        // Close Cart
        closeCart.addEventListener('click', () => {
            cartSidebar.classList.add('translate-x-full');
            cartOverlay.classList.add('hidden');
            document.body.style.overflow = '';
        });
        
        // Close cart when clicking overlay
        cartOverlay.addEventListener('click', () => {
            cartSidebar.classList.add('translate-x-full');
            cartOverlay.classList.add('hidden');
            document.body.style.overflow = '';
        });
        
        // Add to Cart
        addToCartButtons.forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                const name = button.getAttribute('data-name');
                const price = parseFloat(button.getAttribute('data-price'));
                const image = button.getAttribute('data-image');
                
                // Check if item already exists in cart
                const existingItem = cart.find(item => item.id === id);
                
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({
                        id,
                        name,
                        price,
                        image,
                        quantity: 1
                    });
                }
                
                updateCart();
                
                // Add pulse animation to cart icon
                cartCount.classList.add('pulse');
                setTimeout(() => {
                    cartCount.classList.remove('pulse');
                }, 500);
            });
        });
        
        // Update Cart
        function updateCart() {
            // Update cart count
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
            sidebarCartCount.textContent = totalItems;
            
            // Update cart items display
            cartItemsContainer.innerHTML = '';
            
            if (cart.length === 0) {
                cartItemsContainer.appendChild(emptyCartMessage);
                checkoutBtn.disabled = true;
            } else {
                emptyCartMessage.remove();
                
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'flex items-center py-4 border-b cart-item';
                    cartItem.innerHTML = `
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded mr-4">
                        <div class="flex-grow">
                            <h4 class="font-medium">${item.name}</h4>
                            <div class="flex justify-between mt-1">
                                <span>$${item.price.toFixed(2)}</span>
                                <div class="flex items-center">
                                    <button class="decrease-quantity px-2" data-id="${item.id}">-</button>
                                    <span class="mx-2">${item.quantity}</span>
                                    <button class="increase-quantity px-2" data-id="${item.id}">+</button>
                                </div>
                            </div>
                        </div>
                        <button class="remove-item ml-4 text-red-500 hover:text-red-700" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    `;
                    cartItemsContainer.appendChild(cartItem);
                });
                
                checkoutBtn.disabled = false;
            }
            
            // Calculate and update totals
            const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
            cartTotal.textContent = `$${subtotal.toFixed(2)}`;
        }
        
        // Event delegation for quantity changes and removal
        cartItemsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('decrease-quantity') || e.target.parentElement.classList.contains('decrease-quantity')) {
                const button = e.target.classList.contains('decrease-quantity') ? e.target : e.target.parentElement;
                const id = button.getAttribute('data-id');
                const item = cart.find(item => item.id === id);
                
                if (item.quantity > 1) {
                    item.quantity -= 1;
                } else {
                    cart = cart.filter(item => item.id !== id);
                }
                
                updateCart();
            }
            
            if (e.target.classList.contains('increase-quantity') || e.target.parentElement.classList.contains('increase-quantity')) {
                const button = e.target.classList.contains('increase-quantity') ? e.target : e.target.parentElement;
                const id = button.getAttribute('data-id');
                const item = cart.find(item => item.id === id);
                
                item.quantity += 1;
                updateCart();
            }
            
            if (e.target.classList.contains('remove-item') || e.target.parentElement.classList.contains('remove-item')) {
                const button = e.target.classList.contains('remove-item') ? e.target : e.target.parentElement;
                const id = button.getAttribute('data-id');
                
                cart = cart.filter(item => item.id !== id);
                updateCart();
            }
        });
        
        // Checkout button
        checkoutBtn.addEventListener('click', () => {
            alert('Proceeding to checkout! This would normally redirect to a payment page.');
        });
        
        // Mobile menu toggle (would need additional HTML and CSS)
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        mobileMenuBtn.addEventListener('click', () => {
            alert('Mobile menu would open here in a full implementation.');
        });