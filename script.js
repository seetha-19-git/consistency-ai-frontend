
// =====================================
// CONSISTENCY.AI - JAVASCRIPT
// =====================================


// 1. FAQ ACCORDION FUNCTIONALITY

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        // Close other FAQ items
        faqItems.forEach((otherItem) => {
            if (otherItem !== item) {
                otherItem.classList.remove("active");
            }
        });

        // Toggle selected FAQ
        item.classList.toggle("active");

    });

});


// 2. SIGNUP FORM VALIDATION

const signupForm = document.getElementById("signupForm");

const successMessage = document.getElementById("successMessage");

signupForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();


    // Name validation
    if (name.length < 2) {

        alert("Please enter a valid name.");

        return;
    }


    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;
    }


    // Phone validation
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");

        return;
    }


    // Display success message
    successMessage.textContent =
        "Thank you, " + name + "! Your registration was successful.";


    // Reset form
    signupForm.reset();

});


// 3. CONSOLE MESSAGE

console.log("Welcome to Consistency.AI!");

console.log("Website JavaScript loaded successfully.");
