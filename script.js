
// 1. Animated Typing Effect

const typingText = document.querySelector(".typing");

const words = [
    "CSBS Student",
    "Web Developer",
    "Programmer",
    "Cricketer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {
        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {
        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 120);
}

if (typingText) {
    typeEffect();
}


// 2. Contact Form Interaction

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = contactForm.querySelector(
            'input[type="text"]'
        ).value;

        const email = contactForm.querySelector(
            'input[type="email"]'
        ).value;

        const message = contactForm.querySelector(
            "textarea"
        ).value;

        const subject = encodeURIComponent(
            "Portfolio Contact from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const mailURL =
            "mailto:prian7547@gmail.com?subject=" +
            subject + "&body=" + body;

        alert("Thank you " + name +
              "! Your email application will open.");

        window.location.href = mailURL;

    });

}


// 3. Navigation Active Link

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function() {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// 4. Scroll Reveal Animation

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


// 5. Current Year in Footer

const footer = document.querySelector("footer");

if (footer) {

    const yearText = footer.querySelector("p");

    if (yearText) {
        yearText.innerHTML =
            "© " + new Date().getFullYear() +
            " PRIAN S | All Rights Reserved.";
    }

}

console.log("PRIAN Portfolio Website Loaded Successfully!");
