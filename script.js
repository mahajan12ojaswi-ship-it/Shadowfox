function toggleMenu() {
    document.getElementById("nav-links").classList.toggle("active");
}

document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
});