
// =====================================
// 1. PRODUCT DATABASE
// =====================================

    let products = [
    {
        id: 1,
        name: "Essential Oversized Tee",
        category: "tshirt",
        categoryName: "Футболки",
        price: 850,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        name: "Streetwear Black Hoodie",
        category: "hoodie",
        categoryName: "Худі",
        price: 1650,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        name: "Urban White Tee",
        category: "tshirt",
        categoryName: "Футболки",
        price: 750,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700&auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        name: "Custom Green Hoodie",
        category: "hoodie",
        categoryName: "Худі",
        price: 1850,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=700&auto=format&fit=crop&q=80"
    },
    {
        id: 5,
        name: "Street Cap",
        category: "accessory",
        categoryName: "Аксесуари",
        price: 550,
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=700&auto=format&fit=crop&q=80"
    },
    {
        id: 6,
        name: "Minimalist T-Shirt",
        category: "tshirt",
        categoryName: "Футболки",
        price: 900,
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=700&auto=format&fit=crop&q=80"
    }
];

// =====================================
// 2. VARIABLES
// =====================================

let cart = JSON.parse(localStorage.getItem("customCart")) || [];

const productsGrid = document.getElementById("productsGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


// =====================================
// 3. DISPLAY PRODUCTS
// =====================================

function displayProducts(category = "all") {

    productsGrid.innerHTML = "";

    const filteredProducts = products.filter(product => {
        return category === "all" || product.category === category;
    });

    filteredProducts.forEach(product => {

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>

            <div class="product-info">
                <span class="product-category">${product.categoryName}</span>

                <h3>${product.name}</h3>

                <div class="product-bottom">
                    <span class="product-price">${product.price} ₴</span>

                    <button class="add-button" data-add="${product.id}">
                        + ДО КОШИКА
                    </button>
                </div>
            </div>
        `;

        productsGrid.appendChild(card);
    });

    // Add 3D hover effect
    activate3DEffect();
}


// =====================================
// 4. CATEGORY FILTERS
// =====================================

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        displayProducts(category);
    });

});


// =====================================
// 5. ADD PRODUCT TO CART
// =====================================

productsGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    const productId = Number(button.dataset.add);

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {

        const product = products.find(item => item.id === productId);

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();
    updateCart();

    button.textContent = "ДОДАНО ✓";

    setTimeout(() => {
        button.textContent = "+ ДО КОШИКА";
    }, 1000);

});


// =====================================
// 6. SAVE CART
// =====================================

function saveCart() {

    localStorage.setItem("customCart", JSON.stringify(cart));

}


// =====================================
// 7. UPDATE CART
// =====================================

function updateCart() {

    const totalItems = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    const totalPrice = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    cartCount.textContent = totalItems;

    cartTotal.textContent = totalPrice.toLocaleString("uk-UA") + " ₴";

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">Твій кошик поки порожній.</p>
        `;

        return;
    }

    cart.forEach(item => {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">
                <h4>${item.name}</h4>

                <p>${item.price} ₴</p>

                <div class="quantity-controls">
                    <button data-minus="${item.id}">−</button>

                    <span>${item.quantity}</span>

                    <button data-plus="${item.id}">+</button>
                </div>
            </div>

            <button class="remove-item" data-remove="${item.id}">
                ✕
            </button>
        `;

        cartItems.appendChild(cartItem);

    });

}


// =====================================
// 8. CHANGE QUANTITY / REMOVE PRODUCT
// =====================================

cartItems.addEventListener("click", event => {

    const minus = event.target.closest("[data-minus]");
    const plus = event.target.closest("[data-plus]");
    const remove = event.target.closest("[data-remove]");

    if (minus) {

        const id = Number(minus.dataset.minus);

        const item = cart.find(product => product.id === id);

        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }

    }

    if (plus) {

        const id = Number(plus.dataset.plus);

        const item = cart.find(product => product.id === id);

        item.quantity++;

    }

    if (remove) {

        const id = Number(remove.dataset.remove);

        cart = cart.filter(product => product.id !== id);

    }

    saveCart();
    updateCart();

});


// =====================================
// 9. OPEN AND CLOSE CART
// =====================================

const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {

    cartPanel.classList.add("open");
    cartOverlay.classList.add("open");

}

function closeCart() {

    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("open");

}

document.getElementById("openCart").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);


// =====================================
// 10. BONUS CLUB SYSTEM
// =====================================

let bonusPoints = Number(localStorage.getItem("bonusPoints")) || 0;
let completedOrders = Number(localStorage.getItem("completedOrders")) || 0;

let achievements = JSON.parse(
    localStorage.getItem("achievements") || "{}"
);

function getBonusLevel() {
    if (bonusPoints >= 1500) {
        return { name: "VIP", discount: 10, next: 1500 };
    }

    if (bonusPoints >= 500) {
        return { name: "ACTIVE", discount: 5, next: 1500 };
    }

    return { name: "START", discount: 3, next: 500 };
}

function unlockAchievement(id, points) {
    if (achievements[id]) return;

    achievements[id] = true;
    bonusPoints += points;

    alert("Нове досягнення! +" + points + " бонусів!");
}

function updateBonusClub() {
    const level = getBonusLevel();

    document.getElementById("bonusPoints").textContent = bonusPoints;
    document.getElementById("bonusLevel").textContent = level.name;
    document.getElementById("bonusDiscount").textContent =
        "Знижка " + level.discount + "%";

    let progress = Math.min(bonusPoints / level.next * 100, 100);

    if (bonusPoints >= 1500) {
        progress = 100;
        document.getElementById("progressText").textContent =
            "VIP РІВЕНЬ ДОСЯГНУТО";
        document.getElementById("progressMessage").textContent =
            "Вітаємо! Ти досяг максимального рівня!";
    } else {
        document.getElementById("progressText").textContent =
            bonusPoints + " / " + level.next + " PTS";

        document.getElementById("progressMessage").textContent =
            "До наступного рівня залишилося " +
            (level.next - bonusPoints) + " балів.";
    }

    document.getElementById("progressFill").style.width = progress + "%";

    document.getElementById("achievementFirst")
        .classList.toggle("unlocked", !!achievements.first);

    document.getElementById("achievementActive")
        .classList.toggle("unlocked", !!achievements.active);

    document.getElementById("achievementVip")
        .classList.toggle("unlocked", bonusPoints >= 1500);
}

function saveBonusClub() {
    localStorage.setItem("bonusPoints", bonusPoints);
    localStorage.setItem("completedOrders", completedOrders);
    localStorage.setItem("achievements", JSON.stringify(achievements));
}

// =====================================
// 11. DEMO CHECKOUT WITH REWARDS
// =====================================

document.getElementById("checkoutButton").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Спочатку додай товари до кошика!");
        return;
    }

    const subtotal = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    const level = getBonusLevel();
    const discount = Math.round(subtotal * level.discount / 100);
    const finalPrice = subtotal - discount;

    const earnedPoints = Math.floor(finalPrice / 10);

    completedOrders++;

    bonusPoints += earnedPoints;

    if (completedOrders >= 1) {
        unlockAchievement("first", 50);
    }

    if (completedOrders >= 3) {
        unlockAchievement("active", 100);
    }

    saveBonusClub();

    alert(
        "Дякуємо за замовлення!\n\n" +
        "Сума: " + subtotal + " ₴\n" +
        "Знижка: " + discount + " ₴\n" +
        "До сплати: " + finalPrice + " ₴\n\n" +
        "Ти отримав " + earnedPoints + " бонусів!"
    );

    cart = [];
    saveCart();
    updateCart();
    updateBonusClub();
    closeCart();

});

// =====================================
// 12. START BONUS CLUB
// =====================================

updateBonusClub();



// =====================================
// 13. 3D HOVER EFFECT
// =====================================

function activate3DEffect() {

    const cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {

        card.addEventListener("mousemove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 25;
            const rotateY = (x - centerX) / 25;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg)";

        });

    });

}


// =====================================
// 14. START WEBSITE
// =====================================

displayProducts();

updateCart();


// =====================================
// 15. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08
    });

    revealElements.forEach(element => revealObserver.observe(element));
} else {
    // Fallback for browsers without IntersectionObserver.
    revealElements.forEach(element => element.classList.add("visible"));
}
