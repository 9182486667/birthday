let order = JSON.parse(localStorage.getItem("order")) || [];
let progress = 0;

window.onload = () => {
    if (!order.length) {
        alert("No ingredients found! Go to shop first 🛒");
        window.location.href = "shop.html";
    }

    document.getElementById("status").innerText =
        "Cooking with: " + order.join(", ");
};

function add(item) {
    if (!order.includes(item)) return;

    progress += 20;

    document.getElementById("bar").style.width = progress + "%";

    animateBowl();

    if (progress >= 100) {
        startBake();
    }
}

function animateBowl() {
    let bowl = document.getElementById("bowl");

    bowl.innerText = "🥣 Mixing...";

    bowl.style.transform = "rotate(10deg)";
    setTimeout(() => bowl.style.transform = "rotate(-10deg)", 200);
    setTimeout(() => bowl.style.transform = "rotate(0deg)", 400);
}

function startBake() {
    document.getElementById("status").innerText = "🔥 Baking in oven...";

    document.getElementById("bowl").innerText = "🔥 Oven working...";

    setTimeout(() => {
        window.location.href = "cake.html";
    }, 2500);
}
