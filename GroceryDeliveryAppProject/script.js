// High Volume Enterprise Graded Mock Data Pack
const groceryDataset = [
    // --- Fruits & Vegetables ---
    { id: 201, name: "Fresh Shimla Apple (4 pcs)", category: "Fruits & Veggies", time: "9 mins", price: 140, img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400", desc: "Crisp, sweet and directly sourced from Himachal orchards." },
    { id: 202, name: "Organic Country Tomatoes (500g)", category: "Fruits & Veggies", time: "11 mins", price: 35, img: "https://images.unsplash.com/photo-1595855759920-86582396756a?w=400", desc: "Farm-fresh farm red tomatoes, rich in vitamins and anti-oxidants." },
    { id: 208, name: "Robusta Banana (1 Dozen)", category: "Fruits & Veggies", time: "8 mins", price: 60, img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400", desc: "Premium quality sweet yellow bananas, rich in potassium." },
    { id: 209, name: "Fresh Hybrid Onions (1kg)", category: "Fruits & Veggies", time: "10 mins", price: 45, img: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400", desc: "Perfectly cured all-weather cooking essential onions." },
    { id: 210, name: "New Crop Potatoes (1kg)", category: "Fruits & Veggies", time: "12 mins", price: 38, img: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400", desc: "Low moisture potatoes ideal for everyday cooking and crispy fries." },
    { id: 211, name: "Fresh Cauliflower (1 pc)", category: "Fruits & Veggies", time: "14 mins", price: 42, img: "https://images.unsplash.com/photo-1568584711213-7f254982c8b2?w=400", desc: "Clean and white tightly packed florets, directly from Ooty farms." },
    
    // --- Dairy & Eggs ---
    { id: 203, name: "Amul Premium Butter (100g)", category: "Dairy & Eggs", time: "8 mins", price: 58, img: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400", desc: "Utterly butterly delicious butter block staple." },
    { id: 204, name: "Nandini Toned Pure Milk (500ml)", category: "Dairy & Eggs", time: "7 mins", price: 27, img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400", desc: "Fresh pasteurized standardized milk source packet." },
    { id: 216, name: "Hatsun Fresh Curd Pouch (500g)", category: "Dairy & Eggs", time: "8 mins", price: 35, img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400", desc: "Thick and creamy curd pasteurized perfectly for everyday lunch." },
    { id: 217, name: "Amul Processed Cheese Cubes (200g)", category: "Dairy & Eggs", time: "9 mins", price: 135, img: "https://images.unsplash.com/photo-1523294587484-db6ae4736f44?w=400", desc: "Rich in milk protein, easy to grate over homemade pizzas and bread toasts." },
    { id: 218, name: "Farm Fresh White Eggs (Pack of 6)", category: "Dairy & Eggs", time: "8 mins", price: 42, img: "https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?w=400", desc: "Hygienically packed clean eggs, rich in natural protein." },
    { id: 219, name: "Milky Mist Paneer Premium (200g)", category: "Dairy & Eggs", time: "10 mins", price: 120, img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400", desc: "Super soft and fresh cottage cheese blocks for rich curries." },
    
    // --- Munchies & Snacks ---
    { id: 205, name: "Oreo Chocolate Biscuits Combo", category: "Snacks & Drinks", time: "12 mins", price: 40, img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400", desc: "Twist, lick and dunk premium cream sandwich cookies." },
    { id: 206, name: "Coca-Cola Zero Can (300ml)", category: "Snacks & Drinks", time: "10 mins", price: 45, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400", desc: "Maximum refreshment taste with absolute zero calories." },
    { id: 223, name: "Lay's Classic Salted Chips (Max Pack)", category: "Snacks & Drinks", time: "8 mins", price: 30, img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400", desc: "Crisp golden potato wafers salted to sheer perfection." },
    { id: 224, name: "Kurkure Masala Munch (90g)", category: "Snacks & Drinks", time: "9 mins", price: 20, img: "https://images.unsplash.com/photo-1600189020840-e9918c25269d?w=400", desc: "Classic spicy and crunchy Indian tea-time snack companion." },
    { id: 225, name: "Cadbury Dairy Milk Silk (60g)", category: "Snacks & Drinks", time: "11 mins", price: 80, img: "https://images.unsplash.com/photo-1548907040-4d42b5211514?w=400", desc: "Smooth, velvety chocolate bar that melts elegantly in the mouth." },
    
    // --- Household cleaning Essentials ---
    { id: 207, name: "Vim Lemon Dishwash Liquid (500ml)", category: "Household", time: "15 mins", price: 115, img: "https://images.unsplash.com/photo-1607006342456-ba2755504226?w=400", desc: "Power of 100 lemons removing tough greases instantly." },
    { id: 231, name: "Surf Excel Easy Wash Powder (1kg)", category: "Household", time: "14 mins", price: 140, img: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400", desc: "Removes tough stains within fabric threads inside single washes." },
    { id: 232, name: "Dettol Liquid Handwash Refill (750ml)", category: "Household", time: "10 mins", price: 119, img: "https://images.unsplash.com/photo-1603052875302-d376b7c0638a?w=400", desc: "Provides 100% absolute protection from germs." }
];

let groceryBasket = [];

// Swiper Extension Initialization rules
const bannerSwiper = new Swiper('.banner-swiper', { slidesPerView: 1, spaceBetween: 10, loop: true });
const categorySwiper = new Swiper('.category-swiper', { slidesPerView: 3.5, spaceBetween: 8, freeMode: true });

// Core Page Navigation State Handler Router
function navigateTo(targetPage) {
    document.querySelectorAll('.app-page').forEach(view => view.classList.remove('active'));
    document.getElementById(targetPage).classList.add('active');
    
    if (targetPage === 'checkout-page') {
        renderBasketBillSummary();
    }
}

// Product Grid Mapper Routine
function populateGridDisplay(items) {
    const wrapper = document.getElementById('product-grid-container');
    if (items.length === 0) {
        wrapper.innerHTML = `<p style="grid-column: span 2; text-align:center; padding:50px; color:gray;">No groceries match criteria.</p>`;
        return;
    }
    
    wrapper.innerHTML = items.map(node => `
        <div class="item-node-card" onclick="openProductProfiler(event, ${node.id})">
            <img src="${node.img}" alt="${node.name}" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=400'">
            <div>
                <span class="node-time"><i class="fas fa-clock"></i> ${node.time}</span>
                <h4 class="node-title">${node.name}</h4>
            </div>
            <div class="grid-action-row">
                <span class="node-price">₹${node.price}</span>
                <button class="add-action-btn" onclick="pushGroceryToCart(event, ${node.id})">ADD</button>
            </div>
        </div>
    `).join('');
}

// Open Product Detail Profiler page mapping context strings
function openProductProfiler(event, id) {
    event.stopPropagation();
    const element = groceryDataset.find(x => x.id === id);
    const targetContainer = document.getElementById('detailed-product-container');
    
    targetContainer.innerHTML = `
        <img src="${element.img}" alt="${element.name}" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=400'">
        <h2 style="font-size:20px; margin-bottom:6px; margin-top:15px;">${element.name}</h2>
        <span class="node-time" style="float:none; margin: 10px auto;"><i class="fas fa-clock"></i> Arriving in ${element.time}</span>
        
        <div class="details-meta-box">
            <h4 style="margin-bottom:6px;">Product Description</h4>
            <p style="font-size:13px; color:var(--muted-gray); line-height:1.5;">${element.desc}</p>
            <h3 style="font-size:24px; margin-top:15px; color:var(--mart-green)">₹${element.price}</h3>
        </div>
        <button class="final-order-btn" style="margin-top:25px;" onclick="pushGroceryToCart(event, ${element.id}); navigateTo('home-page');">Add Item to Basket</button>
    `;
    
    navigateTo('product-detail-page');
}

// Push item state into storage array handling strip UI changes
function pushGroceryToCart(event, id) {
    if(event) event.stopPropagation();
    const item = groceryDataset.find(x => x.id === id);
    groceryBasket.push(item);
    
    const sumMoney = groceryBasket.reduce((sum, current) => sum + current.price, 0);
    document.getElementById('cart-indicator-strip').style.display = 'flex';
    document.getElementById('strip-count').innerText = `${groceryBasket.length} ITEM${groceryBasket.length > 1 ? 'S' : ''}`;
    document.getElementById('strip-price').innerText = `Total Bill: ₹${sumMoney}`;
}

// Render summary arrays mapping rows into final billing screen
function renderBasketBillSummary() {
    const summaryList = document.getElementById('checkout-items-list');
    if (groceryBasket.length === 0) {
        summaryList.innerHTML = `<p style="text-align:center; color:gray; padding:20px;">Basket is completely empty!</p>`;
        return;
    }
    
    summaryList.innerHTML = groceryBasket.map(x => `
        <div class="bill-row" style="padding: 6px 0; border-bottom: 1px solid #f5f5f5;">
            <span>• ${x.name}</span>
            <strong>₹${x.price}</strong>
        </div>
    `).join('');
    
    const checkoutTotal = groceryBasket.reduce((sum, i) => sum + i.price, 0);
    document.getElementById('bill-subtotal').innerText = `₹${checkoutTotal}`;
    document.getElementById('bill-grandtotal').innerText = `₹${checkoutTotal}`;
}

// Checkout alert modal trigger router
function checkoutCompletedAlert() {
    if (groceryBasket.length === 0) return alert('Your basket is empty!');
    alert(`🛒 MartGo Delivery Success!\n\nYour order has been captured within the frontend framework memory module!`);
    groceryBasket = [];
    document.getElementById('cart-indicator-strip').style.display = 'none';
    navigateTo('home-page');
}

// Live typing string filter configuration matcher logic
function searchGrocery() {
    const queryStr = document.getElementById('search-input').value.toLowerCase();
    const matches = groceryDataset.filter(x => x.name.toLowerCase().includes(queryStr) || x.category.toLowerCase().includes(queryStr));
    populateGridDisplay(matches);
}

// Horizontal wheels click categorization module handler
function filterGroceries(categoryName) {
    if (categoryName === 'all') {
        populateGridDisplay(groceryDataset);
    } else {
        const matches = groceryDataset.filter(x => x.category === categoryName);
        populateGridDisplay(matches);
    }
}

// Initial runtime populator bootstrap sequences execution loop
populateGridDisplay(groceryDataset);