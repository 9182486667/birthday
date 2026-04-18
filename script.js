/* START CELEBRATION */

function startCelebration() {

let btn =
document.getElementById("lanternBtn");

/* Hide Start Button */

btn.style.display = "none";

/* Lantern Animation */

for (let i = 0; i < 30; i++) {

let lantern =
document.createElement("div");

lantern.className = "lantern";

lantern.style.left =
Math.random() * window.innerWidth + "px";

lantern.style.animationDuration =
(5 + Math.random() * 5) + "s";

document.body.appendChild(lantern);

/* Remove Lantern */

setTimeout(() => {

lantern.remove();

}, 9000);

}

/* IMAGE FADE CHANGE */

let img =
document.getElementById("mainImage");

/* Fade Out */

setTimeout(() => {

img.classList.add("fade-out");

}, 1500);

/* Change Image */

setTimeout(() => {

img.src = "lantern.jpg";

img.classList.remove("fade-out");

}, 3500);

/* SHOW POPUP */

setTimeout(() => {

let popup =
document.getElementById("notification");

popup.classList.add("showPopup");

/* SHOW NEXT BUTTON */

document.getElementById("nextBtn")
.style.display = "inline-block";

}, 5000);

}


/* NEXT PAGE REDIRECT */

function goNext() {

window.location.href = "story.html";

}
