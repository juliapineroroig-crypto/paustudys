document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply simple animation setup to feature cards, product cards, and subject cards
    const animatedElements = document.querySelectorAll('.feature-card, .product-card, .subject-card');
    animatedElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
        observer.observe(el);
    });

    // Simple interaction for demo button
    const demoBtn = document.getElementById('demo-btn');
    if(demoBtn) {
        demoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const notebook = document.getElementById('hero-notebook');
            // Give a little spin effect
            notebook.style.animation = 'none';
            notebook.offsetHeight; /* trigger reflow */
            notebook.style.transition = 'transform 1s ease-in-out';
            notebook.style.transform = 'scale(1.1) rotate(5deg) translateY(-20px)';
            
            setTimeout(() => {
                notebook.style.transition = '';
                notebook.style.transform = '';
                notebook.style.animation = 'float 6s ease-in-out infinite';
            }, 1000);
        });
    }

    // Cart Logic
    let cart = [];
    const cartIcon = document.getElementById('cart-icon');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotalPrice = document.getElementById('cart-total-price');

    function toggleCart(e) {
        if(e) e.preventDefault();
        cartOverlay.classList.toggle('active');
        cartSidebar.classList.toggle('active');
    }

    if(cartIcon) cartIcon.addEventListener('click', toggleCart);
    if(closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    if(cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    function updateCartUI() {
        // Update count
        cartCount.textContent = cart.length;

        // Render items
        if(cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">La cistella està buida.</p>';
            cartTotalPrice.textContent = '€0.00';
            return;
        }

        cartItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;
            
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">€${item.price.toFixed(2)}</span>
                </div>
                <button class="remove-item" data-index="${index}">Eliminar</button>
            `;
            cartItemsContainer.appendChild(itemElement);
        });

        cartTotalPrice.textContent = `€${total.toFixed(2)}`;

        // Attach remove listeners
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-index');
                cart.splice(index, 1);
                updateCartUI();
            });
        });
    }

    // Add to cart buttons
    const addBtns = document.querySelectorAll('.add-to-cart-btn');
    addBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));
            
            cart.push({ name, price });
            updateCartUI();
            
            // Pop open cart on add
            cartOverlay.classList.add('active');
            cartSidebar.classList.add('active');
        });
    });

    // Initialize UI
    updateCartUI();

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentNode;
            const answer = question.nextElementSibling;
            const isActive = item.classList.contains('active');

            // Close all other FAQs
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Open clicked FAQ if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });
});
