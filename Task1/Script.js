const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");

nameError.textContent = "";
emailError.textContent = "";

if (!name) {
    nameError.textContent = "Name is required";
    return
}

const emailPattern = /^[a-zA-Z0-9._]+@[a-zA-Z]+\.[a-z]{2,}$/;

 if (!emailPattern.test(email)) {
    emailError.textContent = "Enter a valid email Address"
    return
}

alert("Form submitted successfully!");
    form.reset();
});