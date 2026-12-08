// Mobile Menu

let menu = document.getElementById("menu");
let navLinks = document.getElementById("navLinks");

menu.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});


// Close Menu After Clicking

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });

});


// Typing Animation

let words = ["Web Developer", "Programmer", "Software Engineering Student"];

let wordIndex = 0;
let charIndex = 0;

function typingEffect() {

    let currentWord = words[wordIndex];

    document.getElementById("typing").textContent =
        currentWord.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentWord.length) {

        setTimeout(function() {
            charIndex = 0;
            wordIndex = (wordIndex + 1) % words.length;
            typingEffect();
        }, 1500);

    } else {

        setTimeout(typingEffect, 100);

    }

}

typingEffect();


// Contact Form

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been received.");

    this.reset();

});