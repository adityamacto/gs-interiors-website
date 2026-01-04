document.querySelector(".contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for contacting GS Interiors. We will get back to you shortly.");
    this.reset();
});