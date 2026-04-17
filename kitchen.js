let progress = 0;
let added = new Set();

function add(item) {

    if (added.has(item)) return;

    added.add(item);

    document.getElementById("status").innerText =
        "Added: " + Array.from(added).join(", ");

    progress += 20;

    document.getElementById("bar").style.width = progress + "%";

    animateBowl();

    if (progress >= 100) {
        startMixing();
    }
}

/* bowl animation */
function animateBowl() {
    let bowl = document.getElementById("bowl");

    bowl.style.transform = "rotate(10deg)";

    setTimeout(() => {
        bowl.style.transform = "rotate(-10deg)";
    }, 150);

    setTimeout(() => {
        bowl.style.transform = "rotate(0deg)";
    }, 300);
}

/* mixing stage */
function startMixing() {

    document.getElementById("status").innerText =
        "🥣 Mixing batter...";

    let bar = document.getElementById("bar");
    bar.style.background = "linear-gradient(90deg, #00f, #0ff)";

    setTimeout(startBaking, 2000);
}

/* baking */
function startBaking() {

    document.getElementById("status").innerText =
        "🔥 Baking in oven...";

    document.getElementById("bowl").innerText = "🔥";

    setTimeout(() => {
        window.location.href = "cake.html";
    }, 2500);
}
