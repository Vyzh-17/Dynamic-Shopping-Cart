const products = [
    { name: "Wireless Headphones", price: 1500, icon: "🎧" },
    { name: "Smart Watch", price: 3000, icon: "⌚" },
    { name: "Mechanical Keyboard", price: 2500, icon: "⌨️" },
    { name: "Gaming Mouse", price: 1200, icon: "🖱️" },
    { name: "Bluetooth Speaker", price: 1800, icon: "🔊" },
    { name: "HD Webcam", price: 2000, icon: "📷" }
];

let cart = [];

function showProducts() {
    let grid = document.getElementById("products-grid");
    grid.innerHTML = ""; 

    for (let i = 0; i < products.length; i++) {
        let p = products[i];
        grid.innerHTML += `
            <div class="product-card">
                <div class="product-icon">${p.icon}</div>
                <div class="product-name">${p.name}</div>
                <div class="product-price">₹${p.price}</div>
                <button class="add-btn" onclick="add(${i})">Add</button>
            </div>
        `;
    }
}

function add(index) {
    cart.push(products[index]);
    showCart();
}

function remove(index) {
    cart.splice(index, 1);
    showCart();
}

function empty() {
    cart = [];
    showCart();
}

function showCart() {
    let list = document.getElementById("cart-list");
    let countDisplay = document.getElementById("total-count");
    let priceDisplay = document.getElementById("total-price");
    
    list.innerHTML = "";
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price;
        list.innerHTML += `
            <li class="cart-item">
                <div class="item-info">
                    <span class="item-title">${cart[i].name}</span>
                    <span class="item-price">₹${cart[i].price}</span>
                </div>
                <button class="remove-btn" onclick="remove(${i})">Remove</button>
            </li>
        `;
    }

    countDisplay.textContent = cart.length;
    priceDisplay.textContent = "₹" + total;
}

function buy() {
    if (cart.length === 0) {
        alert("Cart is empty!");
    } else {
        alert("Success! Total paid: " + document.getElementById("total-price").textContent);
        empty();
    }
}

// -------------------------------
// Starts the page here!
// -------------------------------
window.onload = function() {
    showProducts();
    showCart();
};
