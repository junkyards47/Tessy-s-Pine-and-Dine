// 30 Food Items across Swallow, Rice & Light Food, and Pastries
const menuItems = [
    // SWALLOW (8)
    { id: 1, name: "Pounded Yam & Egusi Soup", group: "Swallow", price: 3500, desc: "Smooth pounded yam served with rich melon soup & assorted meat.", img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=500&q=80" },
    { id: 2, name: "Amala & Ewedu + Gbegiri", group: "Swallow", price: 3000, desc: "Soft amala paired with traditional ewedu, gbegiri, and stew.", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=80" },
    { id: 3, name: "Eba & Okra Seafood Soup", group: "Swallow", price: 3200, desc: "Garri served with fresh okra, fish, and tender beef.", img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=500&q=80" },
    { id: 4, name: "Semo & Efo Riro", group: "Swallow", price: 3200, desc: "Hot semovita served with rich vegetable soup and pomo.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80" },
    { id: 5, name: "Fufu & Afang Soup", group: "Swallow", price: 3500, desc: "Fresh fufu with Calabar-style Afang soup and stockfish.", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=80" },
    { id: 6, name: "Wheat & Ogbono Soup", group: "Swallow", price: 3000, desc: "Healthy wheat meal with draw ogbono soup and Titus fish.", img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=500&q=80" },
    { id: 7, name: "Pounded Yam & Edikang Ikong", group: "Swallow", price: 3800, desc: "Nutritious leafy vegetable soup loaded with proteins.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80" },
    { id: 8, name: "Starch & Banga Soup", group: "Swallow", price: 3800, desc: "Delta-style palm fruit soup with fresh catfish and starch.", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=80" },

    // RICE & LIGHT FOOD (15)
    { id: 9, name: "Smoky Party Jollof & Chicken", group: "Rice & Light Food", price: 3000, desc: "Authentic Nigerian party jollof rice with fried chicken & plantain.", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=500&q=80" },
    { id: 10, name: "Special Fried Rice & Turkey", group: "Rice & Light Food", price: 3500, desc: "Veggie-packed fried rice served with peppered grilled turkey.", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=80" },
    { id: 11, name: "White Rice & Ayamase Stew", group: "Rice & Light Food", price: 3200, desc: "Steamed white rice with spicy green pepper designer stew.", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=500&q=80" },
    { id: 12, name: "Ofada Rice & Sauce", group: "Rice & Light Food", price: 3500, desc: "Local Ofada rice with spicy bleached palm oil sauce & egg.", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=80" },
    { id: 13, name: "Coconut Rice & Grilled Fish", group: "Rice & Light Food", price: 3500, desc: "Aromatic coconut-infused rice with seasoned croaker fish.", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=500&q=80" },
    { id: 14, name: "Jollof Spaghetti & Beef", group: "Rice & Light Food", price: 2500, desc: "Richly spiced jollof spaghetti with tender fried beef.", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=500&q=80" },
    { id: 15, name: "Stir-Fry Chicken Spaghetti", group: "Rice & Light Food", price: 2800, desc: "Savory stir-fried spaghetti tossed with chicken strips & veggies.", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=500&q=80" },
    { id: 16, name: "Native Palm Oil Rice", group: "Rice & Light Food", price: 2800, desc: "Village rice cooked with smoked fish, scent leaf & locust beans.", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=80" },
    { id: 17, name: "Yam Porridge (Asaro)", group: "Rice & Light Food", price: 2200, desc: "Soft mashed yam pottage cooked with palm oil, fish & greens.", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=80" },
    { id: 18, name: "Ewa Agoyin & Plantain", group: "Rice & Light Food", price: 2000, desc: "Mashed honey beans with dark spicy Agoyin sauce & dodo.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80" },
    { id: 19, name: "Boiled Yam & Egg Sauce", group: "Rice & Light Food", price: 2200, desc: "Soft white yam slices with fresh tomato & sardine egg sauce.", img: "https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=500&q=80" },
    { id: 20, name: "Indomie Noodles & Omelette", group: "Rice & Light Food", price: 1800, desc: "Garnished spicy noodles served with double fried egg & sausage.", img: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=500&q=80" },
    { id: 21, name: "Catfish Pepper Soup", group: "Rice & Light Food", price: 3500, desc: "Hot spicy fresh catfish broth with traditional herbs & yam.", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=80" },
    { id: 22, name: "Moi Moi & Pap / Custard", group: "Rice & Light Food", price: 1500, desc: "Steamed bean pudding with egg & fish, served with hot pap.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80" },
    { id: 23, name: "Chicken Shawarma", group: "Rice & Light Food", price: 2500, desc: "Creamy grilled chicken wrap with double sausage and veggies.", img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=80" },

    // PASTRIES (7)
    { id: 24, name: "Nigerian Meat Pie", group: "Pastries", price: 800, desc: "Flaky golden pastry filled with seasoned minced beef & potatoes.", img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=500&q=80" },
    { id: 25, name: "Chicken Pie", group: "Pastries", price: 900, desc: "Crispy baked pie stuffed with creamy shredded chicken.", img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=500&q=80" },
    { id: 26, name: "Sausage Roll", group: "Pastries", price: 600, desc: "Soft buttery pastry wrapped around spiced beef sausage.", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80" },
    { id: 27, name: "Glazed Jam Doughnut", group: "Pastries", price: 700, desc: "Fluffy sugar-dusted doughnut filled with sweet strawberry jam.", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80" },
    { id: 28, name: "Crispy Scotch Egg", group: "Pastries", price: 800, desc: "Boiled egg wrapped in seasoned sausage meat and breadcrumbs.", img: "https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=500&q=80" },
    { id: 29, name: "Pack of Puff-Puff (10 pcs)", group: "Pastries", price: 1000, desc: "Sweet, soft, golden deep-fried dough balls.", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80" },
    { id: 30, name: "Small Chops Platter", group: "Pastries", price: 2500, desc: "Samosa, spring rolls, puff-puff, and peppered gizzard.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80" }
];

// Persistent Cart stored in localStorage so items remain when switching pages
function getCart() {
    return JSON.parse(localStorage.getItem("atk_cart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("atk_cart", JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll("#nav-cart-count").forEach(el => el.innerText = count);
}

function addToCart(id) {
    const cart = getCart();
    const product = menuItems.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart(cart);
    alert(`${product.name} added to your cart!`);
}

// Render food cards for any page
function displayFoodGrid(groupFilter = "All") {
    const grid = document.getElementById("menu-grid");
    if (!grid) return;

    const searchInput = document.getElementById("search-input");
    const query = searchInput ? searchInput.value.toLowerCase() : "";

    const filtered = menuItems.filter(item => {
        const matchGroup = groupFilter === "All" || item.group === groupFilter;
        const matchText = item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
        return matchGroup && matchText;
    });

    grid.innerHTML = "";
    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; font-size:1.1rem;">No matching meals found.</p>`;
        return;
    }

    filtered.forEach(item => {
        grid.innerHTML += `
            <div class="food-card">
                <img src="${item.img}" alt="${item.name}">
                <div class="food-body">
                    <span class="tag">${item.group}</span>
                    <h3>${item.name}</h3>
                    <p>${item.desc}</p>
                    <div class="card-footer">
                        <span class="price">₦${item.price.toLocaleString()}</span>
                        <button class="add-btn" onclick="addToCart(${item.id})">+ Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Render Cart Page items
function renderCartPage() {
    const container = document.getElementById("cart-list");
    const totalEl = document.getElementById("cart-grand-total");
    if (!container) return;

    const cart = getCart();
    let total = 0;
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = `<p>Your cart is empty. <a href="index.html">Browse our menu</a> to add meals.</p>`;
        totalEl.innerText = "0";
        return;
    }

    cart.forEach((item, idx) => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        container.innerHTML += `
            <div class="cart-row">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>₦${item.price.toLocaleString()} each</small>
                </div>
                <div>
                    <button class="qty-btn" onclick="updateItemQty(${idx}, -1)">-</button>
                    <span style="margin:0 10px; font-weight:bold;">${item.qty}</span>
                    <button class="qty-btn" onclick="updateItemQty(${idx}, 1)">+</button>
                </div>
                <strong>₦${subtotal.toLocaleString()}</strong>
            </div>
        `;
    });

    totalEl.innerText = total.toLocaleString();
}

function updateItemQty(index, delta) {
    const cart = getCart();
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart(cart);
    renderCartPage();
}

// Send Order Notification to Aunty Tessy WhatsApp (09167894939)
function submitWhatsAppOrder(paymentMethod) {
    const cart = getCart();
    if (cart.length === 0) return alert("Your cart is empty!");

    const name = document.getElementById("cust-name").value.trim();
    const phone = document.getElementById("cust-phone").value.trim();
    const address = document.getElementById("cust-address").value.trim();

    if (!name || !phone || !address) {
        return alert("Please enter your Name, Phone Number, and Delivery Address in New Karu.");
    }

    let itemsText = "";
    let total = 0;
    cart.forEach((item, i) => {
        const sub = item.price * item.qty;
        total += sub;
        itemsText += `${i + 1}. ${item.name} x${item.qty} = ₦${sub.toLocaleString()}\n`;
    });

    const msg = `*NEW ORDER - AUNTY TESSY KITCHEN* 🍲\n\n` +
                `*Customer:* ${name}\n` +
                `*Phone:* ${phone}\n` +
                `*Location:* ${address}\n` +
                `*Payment:* ${paymentMethod}\n\n` +
                `*ITEMS ORDERED:*\n${itemsText}\n` +
                `*TOTAL: ₦${total.toLocaleString()}*`;

    saveCart([]); // Clear cart after placing order
    renderCartPage();
    window.open(`https://wa.me/2348167257581?text=${encodeURIComponent(msg)}`, "_blank");
}

// Paystack Online Payment + WhatsApp Receipt
function payWithPaystack() {
    const cart = getCart();
    if (cart.length === 0) return alert("Your cart is empty!");

    const name = document.getElementById("cust-name").value.trim();
    const phone = document.getElementById("cust-phone").value.trim();
    const email = document.getElementById("cust-email").value.trim() || "order@auntytessykitchen.com";
    const address = document.getElementById("cust-address").value.trim();

    if (!name || !phone || !address) {
        return alert("Please fill in your Name, Phone Number, and Delivery Address first.");
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const handler = PaystackPop.setup({
        key: 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // Replace with your Paystack Public Key
        email: email,
        amount: total * 100,
        currency: "NGN",
        ref: 'ATK-' + Date.now(),
        callback: function(response) {
            submitWhatsAppOrder(`PAID ONLINE (Ref: ${response.reference})`);
        }
    });
    handler.openIframe();
}

document.addEventListener("DOMContentLoaded", updateCartBadge);
