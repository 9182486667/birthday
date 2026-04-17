let items = [
    { name: "Sugar", price: 2, qty: 0 },
    { name: "Flour", price: 3, qty: 0 },
    { name: "Eggs", price: 4, qty: 0 },
    { name: "Milk", price: 3, qty: 0 },
    { name: "Butter", price: 5, qty: 0 }
];

function render() {
    let box = document.getElementById("items");
    box.innerHTML = "";

    let total = 0;

    items.forEach((item, i) => {
        total += item.price * item.qty;

        box.innerHTML += `
        <div class="item">
            <div>
                <h3>${item.name}</h3>
                <p>$${item.price} × ${item.qty}</p>
            </div>

            <div>
                <button onclick="add(${i})">+</button>
                <button onclick="removeItem(${i})">-</button>
            </div>
        </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function add(i) {
    items[i].qty++;
    animateClick(event.target);
    render();
}

function removeItem(i) {
    if (items[i].qty > 0) {
        items[i].qty--;
        render();
    }
}

function animateClick(btn) {
    btn.style.transform = "scale(0.8)";
    setTimeout(() => btn.style.transform = "scale(1)", 150);
}

function checkout() {
    let selected = items.filter(i => i.qty > 0);

    if (selected.length < 5) {
        alert("Buy all ingredients!");
        return;
    }

    localStorage.setItem("ingredients", JSON.stringify(selected));

    document.body.style.opacity = "0";

    setTimeout(() => {
        window.location.href = "kitchen.html";
    }, 500);
}

render();
