const products = [
    { name: "Sugar", emoji: "🧂" },
    { name: "Flour", emoji: "🌾" },
    { name: "Eggs", emoji: "🥚" },
    { name: "Milk", emoji: "🥛" },
    { name: "Butter", emoji: "🧈" }
];

let cart = [];

function renderItems() {
    const container = document.getElementById("items");

    container.innerHTML = products.map((p, i) => `
        <div class="item">
            <span>${p.emoji} ${p.name}</span>
            <button onclick="add(${i})">+</button>
        </div>
    `).join("");
}

function add(i) {
    cart.push(products[i]);

    // small animation feel
    document.body.style.transform = "scale(1.01)";
    setTimeout(() => document.body.style.transform = "scale(1)", 100);

    updateTotal();
}

function updateTotal() {
    document.getElementById("total").innerText = cart.length;
}

function checkout() {
    if (cart.length === 0) {
        alert("Add ingredients first 💖");
        return;
    }

    let order = cart.map(i => i.name);

    localStorage.setItem("ingredients", JSON.stringify(order));

    // cinematic effect
    document.body.innerHTML += `
        <div style="
            position:fixed;top:0;left:0;
            width:100%;height:100%;
            background:black;color:white;
            display:flex;justify-content:center;
            align-items:center;font-size:30px;
        ">
        🛒 Sending ingredients to kitchen...
        </div>
    `;

    setTimeout(() => {
        window.location.href = "kitchen.html";
    }, 2000);
}

renderItems();
