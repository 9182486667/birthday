let items = [
    { name: "Sugar", price: 2, qty: 0 },
    { name: "Flour", price: 3, qty: 0 },
    { name: "Eggs", price: 4, qty: 0 },
    { name: "Milk", price: 3, qty: 0 },
    { name: "Butter", price: 5, qty: 0 }
];

function render() {
    let html = "";
    let total = 0;

    items.forEach((item, i) => {
        total += item.price * item.qty;

        html += `
        <div style="margin:10px; padding:10px; background:#222; border-radius:10px;">
            <b>${item.name}</b><br>
            $${item.price} × ${item.qty}
            <br>
            <button onclick="add(${i})">+</button>
            <button onclick="removeItem(${i})">-</button>
        </div>
        `;
    });

    document.getElementById("cartBox").innerHTML = html;
    document.getElementById("total").innerText = "Total: $" + total;
}

function add(i) {
    items[i].qty++;
    render();
}

function removeItem(i) {
    if (items[i].qty > 0) {
        items[i].qty--;
        render();
    }
}

function checkout() {
    let selected = items.filter(i => i.qty > 0);

    if (selected.length < 5) {
        alert("Buy all ingredients to continue!");
        return;
    }

    localStorage.setItem("ingredients", JSON.stringify(selected));

    window.location.href = "kitchen.html";
}

render();
