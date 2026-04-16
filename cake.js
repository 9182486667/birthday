let level = 0;

function addIngredient(type) {

let mix =
document.getElementById("mix-area");

/* Increase fill level */

level += 15;

mix.style.height = level + "%";

/* Change color based on ingredient */

mix.className = type;

/* After all ingredients */

if (level >= 90) {

startMixing();

}

}

/* MIXING */

function startMixing() {

let mix =
document.getElementById("mix-area");

/* Mixing animation */

mix.style.background =
"linear-gradient(45deg,#fff,#ffd633,#ffe066)";

/* Show Oven */

setTimeout(() => {

document.getElementById("oven")
.style.opacity = "1";

startBaking();

},2000);

}

/* BAKING */

function startBaking() {

setTimeout(() => {

document.getElementById("cake")
.style.opacity = "1";

alert("🎂 Cake Ready!");

},4000);

}
