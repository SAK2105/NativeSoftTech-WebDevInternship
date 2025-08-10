// Toggle Navigation Menu for Mobile
document.getElementById("menu-toggle").addEventListener("click", function() {
    document.querySelector("nav ul").classList.toggle("show-menu");
});

// Read More functionality
document.querySelectorAll(".read-more").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const fullText = this.getAttribute("data-fulltext");
        const paragraph = this.previousElementSibling;
        paragraph.textContent = fullText;
        this.style.display = "none"; // Hide "Read More" after expanding
    });
});
