// --- Lillien's Dessert Product Database & Logic ---

const PRODUCTS = [
    // Cakes
    {
        id: 'cake-1',
        name: '經典草莓戚風蛋糕',
        category: 'cake',
        price: 180,
        image: 'images/category_cake.png',
        desc: '蓬鬆柔軟的香草戚風蛋糕，夾入新鮮大湖草莓與香甜清爽的法式鮮奶油，完美平衡甜度。',
        ingredients: '日本宇治麵粉、大湖新鮮草莓、法國愛樂薇鮮奶油、大武山無抗生素雞蛋、馬達加斯加香草莢、蔗糖。',
        allergens: '本產品含有小麥麩質、蛋類及牛奶製品，不適合對其過敏體質者食用。',
        storage: '需冷藏保存於 2~5°C，建議購買當日食用完畢，最長保存期限為 2 天。',
        deliverable: false
    },
    {
        id: 'cake-2',
        name: '法式香草千層蛋糕',
        category: 'cake',
        price: 200,
        image: 'images/category_cake.png',
        desc: '層層手工煎製的極薄餅皮，層疊上濃郁滑順的香草卡士達與鮮奶油，口感綿密、入口即化。',
        ingredients: '小農鮮奶、紐西蘭草飼奶油、大武山雞蛋、日本小麥粉、馬達加斯加香草莢、蔗糖。',
        allergens: '本產品含有小麥麩質、蛋類及牛奶製品。',
        storage: '需冷藏保存，於 3 天內食用完畢口感最佳。',
        deliverable: false
    },

    // Waffles
    {
        id: 'waffle-1',
        name: '經典蜂蜜冰淇淋鬆餅',
        category: 'waffle',
        price: 220,
        image: 'images/category_waffle.png',
        desc: '外酥內軟的現烤比利時格子鬆餅，搭配一球香草冰淇淋與新鮮藍莓，淋上琥珀色純淨蜂蜜。',
        ingredients: '特製鬆餅粉、無鹽奶油、新鮮雞蛋、純天然蜂蜜、明治香草冰淇淋、新鮮藍莓。',
        allergens: '本產品含有蛋類、牛奶及麥類麩質製品。',
        storage: '限現點現烤，建議於 15 分鐘內食用完畢以享受外酥內軟的最佳口感。',
        deliverable: false
    },
    {
        id: 'waffle-2',
        name: '宇治金時抹茶鬆餅',
        category: 'waffle',
        price: 240,
        image: 'images/category_waffle.png',
        desc: '麵糊中拌入靜岡抹茶粉烤製而成，外皮酥脆，配上香甜的屏東蜜紅豆與靜岡抹茶冰淇淋。',
        ingredients: '靜岡抹茶粉、特製鬆餅粉、屏東萬丹紅豆、無糖煉乳、抹茶冰淇淋、純手工白玉小湯圓。',
        allergens: '本產品含有蛋類、牛奶及麥類麩質製品。',
        storage: '限現場享用，不建議外帶或存放。',
        deliverable: false
    },

    // Puddings
    {
        id: 'pudding-1',
        name: '手作焦糖鮮奶布丁',
        category: 'pudding',
        price: 90,
        image: 'images/category_pudding.png',
        desc: '堅持不加一滴水，完全使用鮮乳與土雞蛋製成。滑嫩細緻，底層有微苦的微焦糖液，大人小孩都喜愛。',
        ingredients: '肯寶鮮乳、大武山土雞蛋、手工熬煮焦糖液、海藻糖、馬達加斯加香草籽。',
        allergens: '本產品含有蛋類與牛奶製品。',
        storage: '必須冷藏保存。離開冷藏請勿超過 30 分鐘，保存期限 4 天。',
        deliverable: false
    },
    {
        id: 'pudding-2',
        name: '靜岡抹茶鮮奶布丁',
        category: 'pudding',
        price: 100,
        image: 'images/category_pudding.png',
        desc: '抹茶的微苦甘甜與香濃鮮奶完美融合，布丁質地如絲綢般滑嫩，抹香濃郁持久。',
        ingredients: '小農鮮奶、靜岡小山園抹茶粉、大武山土雞蛋、海藻糖、手工蜜焦糖汁。',
        allergens: '本產品含有蛋類與牛奶製品。',
        storage: '必須冷藏保存。保存期限為 4 天。',
        deliverable: false
    },

    // Coffee
    {
        id: 'coffee-1',
        name: '玫瑰海鹽拿鐵咖啡',
        category: 'coffee',
        price: 150,
        image: 'images/category_coffee.png',
        desc: '中深烘焙精品義式咖啡，與綿密鮮奶泡融合，加入淡淡玫瑰香氣與喜馬拉雅山粉紅海鹽。',
        ingredients: '衣索比亞及巴西調配精品咖啡豆、優質小農鮮奶、有機玫瑰糖漿、喜馬拉雅玫瑰海鹽。',
        allergens: '本產品含有牛奶製品。咖啡因含量約為 120mg。',
        storage: '冷熱飲皆可，建議於調製完成後 30 分鐘內飲用，以維持奶泡最佳綿密度。',
        deliverable: false
    },
    {
        id: 'coffee-2',
        name: '精品美式咖啡 (熱/冰)',
        category: 'coffee',
        price: 110,
        image: 'images/category_coffee.png',
        desc: '選用 100% 阿拉比卡咖啡豆，帶有黑巧克力與核果香氣，尾韻清甜微酸。',
        ingredients: '100% 精選阿拉比卡單品咖啡豆、純淨過濾水。',
        allergens: '無過敏原。咖啡因含量約為 150mg。',
        storage: '建議趁熱或冰涼時儘速飲用，避免室溫放置過久影響香氣。',
        deliverable: false
    },

    // Drinks
    {
        id: 'drink-1',
        name: '綜合莓果森林氣泡飲',
        category: 'drink',
        price: 140,
        image: 'images/category_coffee.png',
        desc: '自製草莓、藍莓、覆盆子綜合莓果醬，加入現打清爽氣泡水，微酸微甜的夏日解暑首選。',
        ingredients: '綜合野生莓果、天然蔗糖、現打微鹼性氣泡水、新鮮薄荷葉、黃檸檬片。',
        allergens: '無。',
        storage: '限現場享用，氣泡感易隨時間流失。',
        deliverable: false
    },
    {
        id: 'drink-2',
        name: '桂花烏龍小農鮮奶茶',
        category: 'drink',
        price: 130,
        image: 'images/category_coffee.png',
        desc: '古法窖製桂花烏龍茶為茶底，搭配濃厚鮮奶，茶香與桂花清香交織，順口甜美。',
        ingredients: '南投黃金桂花烏龍茶葉、小農高品質鮮乳、純蔗糖液。',
        allergens: '本產品含有牛奶製品。',
        storage: '冷熱飲皆可，建議當日飲用完畢。',
        deliverable: false
    },

    // Cookies (Deliverable)
    {
        id: 'cookie-1',
        name: '經典法式布列塔尼酥餅 (禮盒)',
        category: 'cookie',
        price: 280,
        image: 'images/category_cookie.png',
        desc: '【全台宅配】法式傳統宮廷點心，外皮酥香，咬下後有著極致濃郁的發酵奶油香氣與海鹽微鹹。',
        ingredients: '法國 AOP 認證伊斯尼發酵奶油、日清小麥粉、法國葛宏德鹽之花、大武山履歷蛋黃、海藻糖。',
        allergens: '本產品含有麩質、蛋類及牛奶製品。',
        storage: '常溫乾燥保存（免冷藏），避免陽光直射。常溫保存期限為 21 天。',
        deliverable: true
    },
    {
        id: 'cookie-2',
        name: '黑巧克力豆燕麥核桃脆餅',
        category: 'cookie',
        price: 260,
        image: 'images/category_cookie.png',
        desc: '【全台宅配】選用比利時 70% 苦甜巧克力豆，搭配富含膳食纖維的燕麥與低溫烘焙核桃碎。',
        ingredients: '比利時 70% 苦甜黑巧克力豆、發酵奶油、大燕麥片、美國加州核桃、土雞蛋、黑糖、鹽。',
        allergens: '本產品含有堅果類、麥類麩質、蛋類及牛奶製品。',
        storage: '常溫保存，開封後請儘速食用完畢或蓋緊鐵盒，保存期限 25 天。',
        deliverable: true
    },
    {
        id: 'cookie-3',
        name: '靜岡抹茶白巧克力曲奇 (鐵盒裝)',
        category: 'cookie',
        price: 290,
        image: 'images/category_cookie.png',
        desc: '【全台宅配】入口即化的曲奇質地，融入濃郁的靜岡抹茶粉，並夾雜香甜的紐西蘭白巧克力丁。',
        ingredients: '靜岡小山園若竹抹茶粉、紐西蘭特選奶油、比利時進口白巧克力鈕扣、日本海藻糖、麵粉。',
        allergens: '本產品含有麩質及牛奶製品。',
        storage: '常溫保存，為維持酥脆口感，建議開封後於 14 天內食用完畢。總效期 20 天。',
        deliverable: true
    },
    {
        id: 'cookie-4',
        name: '英式皇家伯爵茶香酥餅',
        category: 'cookie',
        price: 270,
        image: 'images/category_cookie.png',
        desc: '【全台宅配】研磨英國唐寧皇家伯爵茶茶葉碎拌入麵糰，烤製時散發高雅的佛手柑清香，口感細緻酥鬆。',
        ingredients: '唐寧皇家伯爵茶葉、紐西蘭奶油、法國紅標麵粉、糖粉、無鉛泡打粉。',
        allergens: '本產品含有小麥麩質及牛奶製品。',
        storage: '常溫保存，避光防潮。保存期限 30 天。',
        deliverable: true
    }
];

// Shopping Cart State
let cart = [];

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    // Load cart from LocalStorage
    const storedCart = localStorage.getItem('lilliens_cart');
    if (storedCart) {
        try {
            cart = JSON.parse(storedCart);
            updateCartBadge();
        } catch (e) {
            cart = [];
        }
    }

    // Render Menu
    renderMenuGrid('all');

    // Setup Event Listeners
    setupEventListeners();
});

// Setup DOM Event Listeners
function setupEventListeners() {
    // Menu Category Filtering
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            const filter = e.target.getAttribute('data-filter');
            renderMenuGrid(filter);
        });
    });

    // Cart Drawer Toggle
    const cartToggle = document.getElementById('cart-toggle');
    const closeCart = document.getElementById('close-cart');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartDrawer = document.getElementById('cart-drawer');

    cartToggle.addEventListener('click', () => {
        cartDrawer.classList.add('active');
        renderCartDrawer();
    });

    closeCart.addEventListener('click', () => {
        cartDrawer.classList.remove('active');
    });

    cartOverlay.addEventListener('click', () => {
        cartDrawer.classList.remove('active');
    });

    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const closeMobileNav = document.getElementById('close-mobile-nav');
    const mobileNav = document.getElementById('mobile-nav');

    mobileMenuToggle.addEventListener('click', () => {
        mobileNav.classList.add('active');
    });

    closeMobileNav.addEventListener('click', () => {
        mobileNav.classList.remove('active');
    });

    // Close mobile menu when a link is clicked
    const mobileLinks = document.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    });

    // Modal Close buttons
    const closeModal = document.getElementById('close-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const ingredientModal = document.getElementById('ingredient-modal');

    closeModal.addEventListener('click', () => ingredientModal.classList.remove('active'));
    modalOverlay.addEventListener('click', () => ingredientModal.classList.remove('active'));

    const closeCheckout = document.getElementById('close-checkout');
    const checkoutOverlay = document.getElementById('checkout-overlay');
    const checkoutModal = document.getElementById('checkout-modal');

    closeCheckout.addEventListener('click', () => checkoutModal.classList.remove('active'));
    checkoutOverlay.addEventListener('click', () => checkoutModal.classList.remove('active'));

    // Checkout Trigger
    const checkoutTrigger = document.getElementById('checkout-trigger');
    checkoutTrigger.addEventListener('click', () => {
        cartDrawer.classList.remove('active');
        checkoutModal.classList.add('active');
        setupCheckoutForm();
    });

    // Checkout Form Submission
    const checkoutForm = document.getElementById('checkout-form');
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    // Success Modal Close
    const closeSuccessBtn = document.getElementById('close-success-btn');
    const successModal = document.getElementById('success-modal');
    closeSuccessBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
    });
}

// Render Menu Items based on Category Filter
function renderMenuGrid(filter) {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = '';

    const filteredProducts = PRODUCTS.filter(prod => {
        if (filter === 'all') return true;
        return prod.category === filter;
    });

    filteredProducts.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.setAttribute('data-category', prod.category);

        const badgeHtml = prod.deliverable 
            ? '<span class="card-badge badge-delivery"><i class="fa-solid fa-truck"></i> 可宅配</span>'
            : '<span class="card-badge badge-pickup"><i class="fa-solid fa-house"></i> 限店用/自取</span>';

        const actionBtnHtml = prod.deliverable
            ? `<button class="btn btn-primary" onclick="addToCart('${prod.id}', 1, true)">加入宅配車</button>`
            : `<button class="btn btn-secondary" onclick="openIngredientModal('${prod.id}')" style="color:var(--color-primary); border-color:var(--color-primary)">現場預訂/詳情</button>`;

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${prod.image}" alt="${prod.name}">
                ${badgeHtml}
            </div>
            <div class="card-body">
                <h3 class="card-title">${prod.name}</h3>
                <p class="card-desc">${prod.desc}</p>
                <div class="card-footer-info">
                    <span class="card-price">${prod.price > 0 ? '$' + prod.price : '時價'}</span>
                    <button class="card-ingredients-btn" onclick="openIngredientModal('${prod.id}')">查看成分</button>
                </div>
                <div class="card-actions">
                    ${actionBtnHtml}
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

// Helper to filter from another section (like Delivery Banner)
function filterCategory(category) {
    // Set active tab styling
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        if (button.getAttribute('data-filter') === category) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
    renderMenuGrid(category);
}

// Open Ingredient / Recipe Details Modal
function openIngredientModal(productId) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;

    document.getElementById('modal-item-image').src = prod.image;
    document.getElementById('modal-item-image').alt = prod.name;
    document.getElementById('modal-item-name').innerText = prod.name;
    document.getElementById('modal-item-price').innerText = `$${prod.price}`;
    document.getElementById('modal-item-ingredients').innerText = prod.ingredients;
    document.getElementById('modal-item-allergens').innerText = prod.allergens;
    document.getElementById('modal-item-storage').innerText = prod.storage;

    const tag = document.getElementById('modal-item-tag');
    const actionContainer = document.getElementById('modal-cart-action-container');

    if (prod.deliverable) {
        tag.innerText = '可宅配產品';
        tag.className = 'modal-tag badge-delivery';
        actionContainer.innerHTML = `
            <button class="btn btn-primary btn-block" onclick="addToCart('${prod.id}', 1, true); closeAllModals();" style="margin-top:20px;">
                <i class="fa-solid fa-cart-plus"></i> 加入宅配購物車
            </button>
        `;
    } else {
        tag.innerText = '限店內取貨 / 內用';
        tag.className = 'modal-tag badge-pickup';
        actionContainer.innerHTML = `
            <div class="modal-warning-text" style="margin-top:20px;">
                <i class="fa-solid fa-circle-exclamation"></i>
                <span>此品項口感嬌嫩，為維護完美口感，僅限門市自取或內用，不提供宅配服務。如有店內大量需求，請來電 (02) 2700-8888 預約。</span>
            </div>
        `;
    }

    document.getElementById('ingredient-modal').classList.add('active');
}

// Close all active modals helper
function closeAllModals() {
    document.getElementById('ingredient-modal').classList.remove('active');
    document.getElementById('checkout-modal').classList.remove('active');
}

// Add Item to Cookie Cart
function addToCart(productId, qty = 1, showCartDrawer = false) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod || !prod.deliverable) return;

    const existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += qty;
    } else {
        cart.push({ id: productId, quantity: qty });
    }

    // Save
    saveCart();
    
    // Update count badge
    updateCartBadge();

    // Optionally show drawer
    if (showCartDrawer) {
        document.getElementById('cart-drawer').classList.add('active');
        renderCartDrawer();
    }
}

// Modify quantity inside cart
function updateQuantity(productId, delta) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex === -1) return;

    cart[itemIndex].quantity += delta;
    if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1);
    }

    saveCart();
    updateCartBadge();
    renderCartDrawer();
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartBadge();
    renderCartDrawer();
}

// Save cart to localstorage
function saveCart() {
    localStorage.setItem('lilliens_cart', JSON.stringify(cart));
}

// Update count on shopping cart badge
function updateCartBadge() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    badge.innerText = count;
    
    // Animate badge
    badge.style.animation = 'none';
    setTimeout(() => {
        badge.style.animation = 'badgePop 0.3s ease-out';
    }, 10);
}

// Render cart items list inside Drawer
function renderCartDrawer() {
    const container = document.getElementById('cart-items-container');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart-state">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>您的購物車空空的喔！<br>趕緊去選購美味的手工餅乾吧！</p>
                <button class="btn btn-primary btn-sm" onclick="filterCategory('cookie'); document.getElementById('cart-drawer').classList.remove('active');" style="padding: 8px 16px; font-size:0.8rem;">
                    前往餅乾區
                </button>
            </div>
        `;
        document.getElementById('checkout-trigger').disabled = true;
        updatePricing(0);
        return;
    }

    document.getElementById('checkout-trigger').disabled = false;
    let subtotal = 0;

    cart.forEach(cartItem => {
        const prod = PRODUCTS.find(p => p.id === cartItem.id);
        if (!prod) return;

        const itemTotal = prod.price * cartItem.quantity;
        subtotal += itemTotal;

        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${prod.image}" alt="${prod.name}" class="cart-item-img">
            <div class="cart-item-details">
                <h4>${prod.name}</h4>
                <div class="cart-qty-ctrl">
                    <button class="qty-btn" onclick="updateQuantity('${prod.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                    <span class="qty-val">${cartItem.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity('${prod.id}', 1)"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
            <div class="cart-item-price-side">
                <span class="cart-item-price">$${itemTotal}</span>
                <button class="remove-cart-item" onclick="removeFromCart('${prod.id}')">刪除</button>
            </div>
        `;
        container.appendChild(itemEl);
    });

    updatePricing(subtotal);
}

// Calculate Shipping Fee and Total
function updatePricing(subtotal) {
    const shipping = (subtotal >= 1000 || subtotal === 0) ? 0 : 120;
    const total = subtotal + shipping;

    document.getElementById('cart-subtotal').innerText = `$${subtotal}`;
    document.getElementById('cart-shipping').innerText = shipping === 0 && subtotal > 0 ? '免運' : `$${shipping}`;
    document.getElementById('cart-total').innerText = `$${total}`;
}

// Setup elements when entering Checkout Modal
function setupCheckoutForm() {
    // Setup date picker: min date is today + 3 days (due to bakery baking time)
    const dateInput = document.getElementById('delivery-date');
    const minDeliveryDate = new Date();
    minDeliveryDate.setDate(minDeliveryDate.getDate() + 3);
    const minDateStr = minDeliveryDate.toISOString().split('T')[0];
    dateInput.min = minDateStr;
    dateInput.value = minDateStr;

    // Render Side Panel Order Summary
    const summaryContainer = document.getElementById('checkout-summary-items');
    summaryContainer.innerHTML = '';
    
    let subtotal = 0;
    cart.forEach(cartItem => {
        const prod = PRODUCTS.find(p => p.id === cartItem.id);
        if (!prod) return;

        const itemTotal = prod.price * cartItem.quantity;
        subtotal += itemTotal;

        const row = document.createElement('div');
        row.className = 'summary-item-row';
        row.innerHTML = `
            <span>
                <span class="summary-item-name">${prod.name}</span>
                <span class="summary-item-qty">x ${cartItem.quantity}</span>
            </span>
            <span>$${itemTotal}</span>
        `;
        summaryContainer.appendChild(row);
    });

    const shipping = subtotal >= 1000 ? 0 : 120;
    const total = subtotal + shipping;

    document.getElementById('checkout-subtotal').innerText = `$${subtotal}`;
    document.getElementById('checkout-shipping').innerText = shipping === 0 ? '免運' : `$${shipping}`;
    document.getElementById('checkout-total').innerText = `$${total}`;
}

// Handle Order Form Submit
function handleCheckoutSubmit(e) {
    e.preventDefault();

    // Collect Customer Data
    const name = document.getElementById('cust-name').value;
    const phone = document.getElementById('cust-phone').value;
    const address = document.getElementById('cust-address').value;
    const date = document.getElementById('delivery-date').value;
    const paymentSelect = document.getElementById('payment-method');
    const paymentName = paymentSelect.options[paymentSelect.selectedIndex].text;

    // Calculate Total
    let subtotal = 0;
    cart.forEach(cartItem => {
        const prod = PRODUCTS.find(p => p.id === cartItem.id);
        if (prod) subtotal += prod.price * cartItem.quantity;
    });
    const shipping = subtotal >= 1000 ? 0 : 120;
    const total = subtotal + shipping;

    // Generate Order ID (LSD + Timestamp)
    const orderId = 'LSD' + Date.now().toString().slice(-10);

    // Populate Receipt Modal
    document.getElementById('receipt-id').innerText = `單號：${orderId}`;
    document.getElementById('receipt-name').innerText = name;
    document.getElementById('receipt-phone').innerText = phone;
    document.getElementById('receipt-address').innerText = address;
    document.getElementById('receipt-date').innerText = date;
    document.getElementById('receipt-payment').innerText = paymentName;
    document.getElementById('receipt-total').innerText = `$${total}`;

    // Clear Cart
    cart = [];
    saveCart();
    updateCartBadge();

    // Close checkout and open Success screen
    closeAllModals();
    document.getElementById('success-modal').classList.add('active');
}
