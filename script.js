// ==============================
// SMART AI AMBULANCE
// script.js
// ==============================


// ------------------------------
// BOOK AMBULANCE
// ------------------------------

const bookBtn = document.querySelector(".book");

if (bookBtn) {

bookBtn.addEventListener("click", function () {

alert("🚑 Ambulance Booked Successfully!\nOur AI is finding the fastest route.");

});

}


// ------------------------------
// EMERGENCY BUTTON
// ------------------------------

const emergencyBtn = document.querySelector(".btn");

if (emergencyBtn) {

emergencyBtn.addEventListener("click", function () {

alert("🚨 Emergency Request Sent Successfully!");

});

}


// ------------------------------
// TRACK BUTTON
// ------------------------------

const trackBtn = document.getElementById("trackBtn");

if (trackBtn) {

trackBtn.addEventListener("click", function () {

alert("📍 Live Tracking Started!");

});

}


// ------------------------------
// CONTACT FORM
// ------------------------------

const form = document.querySelector("form");

if (form) {

form.addEventListener("submit", function (e) {

e.preventDefault();

let name = form.querySelector("input[type='text']").value;

let email = form.querySelector("input[type='email']").value;

let phone = form.querySelector("input[type='number']").value;

let message = form.querySelector("textarea").value;

if (
name === "" ||
email === "" ||
phone === "" ||
message === ""
) {

alert("Please Fill All Fields");

return;

}

alert("✅ Emergency Request Submitted Successfully!");

form.reset();

});

}


// ------------------------------
// STATS COUNTER
// ------------------------------

const counters = document.querySelectorAll(".stats h1");

counters.forEach(counter => {

let target = parseInt(counter.innerText);

let count = 0;

let speed = target / 100;

function updateCounter() {

count += speed;

if (count < target) {

counter.innerText = Math.floor(count) + "+";

requestAnimationFrame(updateCounter);

}

else {

counter.innerText = target + "+";

}

}

updateCounter();

});


// ------------------------------
// SCROLL ANIMATION
// ------------------------------

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", function () {

cards.forEach(card => {

const top = card.getBoundingClientRect().top;

if (top < window.innerHeight - 100) {

card.style.opacity = "1";

card.style.transform = "translateY(0px)";

}

});

});

cards.forEach(card => {

card.style.opacity = "0";

card.style.transform = "translateY(40px)";

card.style.transition = "0.6s";

});


// ------------------------------
// HERO IMAGE FLOAT EFFECT
// ------------------------------

const heroImage = document.querySelector(".right img");

if (heroImage) {

heroImage.addEventListener("mouseover", function () {

heroImage.style.transform = "scale(1.05)";

});

heroImage.addEventListener("mouseleave", function () {

heroImage.style.transform = "scale(1)";

});

}


// ------------------------------
// NAV ACTIVE LINK
// ------------------------------

const links = document.querySelectorAll("nav a");

links.forEach(link => {

link.addEventListener("click", function () {

links.forEach(item => item.classList.remove("active"));

this.classList.add("active");

});

});


// ------------------------------
// PAGE LOADED
// ------------------------------

window.onload = function () {

console.log("🚑 Smart AI Ambulance Loaded Successfully");

};