const button = document.getElementById("themeToggle");

// Apply saved theme on page load
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("body");
}

button.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode")

    // Save preference
    if (document.body.classList.contains("body")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});
