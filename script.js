// Floating button and modal
// const themeButton = document.getElementById("themeButton");
// const themeModal = document.getElementById("themeModal");
// const closeModal = document.getElementById("closeModal");

// // Open modal
// themeButton.addEventListener("click", () => {
//     themeModal.classList.remove("d-none");
// });

// // Close modal
// closeModal.addEventListener("click", () => {
//     themeModal.classList.add("d-none");
// });

// // Apply theme when swatch is clicked
// document.querySelectorAll(".swatch").forEach(swatch => {
//     swatch.addEventListener("click", () => {
//         const theme = swatch.getAttribute("data-theme");
//         document.body.className = theme;
//         themeModal.classList.add("d-none");
//     });
// });



const date = new Date();
const year = date.getFullYear();
const currentYear = document.getElementById("currentYear");
currentYear.innerHTML = year;

const themeList = [
    "theme-blue", "theme-purple",
    "theme-dark", "theme-light", "theme-transco",
    "theme-ice-blue", "theme-gray-blue", "theme-steel-blue",
    "theme-cool-gray", "theme-misty-aqua", "theme-teal",
    "theme-light-mint", "theme-soft-sage", "theme-golden-olive",
    "theme-orange-brown", "theme-sand-beige", "theme-soft-pink",
    "theme-maroon-rose", "theme-pink-purple", "theme-indigo",
    "theme-red-clay", "theme-orange"
];

function generateSwatches() {
    const container = document.getElementById("swatchContainer");
    container.innerHTML = "";

    themeList.forEach(theme => {
        const swatch = document.createElement("div");
        swatch.className = `swatch ${theme}`;
        swatch.dataset.theme = theme;

        swatch.addEventListener("click", () => {
            document.body.className = theme;
            localStorage.setItem("selectedTheme", theme);
        });

        container.appendChild(swatch);
    });
}

// // Show / hide popup
// document.getElementById("themeButton").addEventListener("click", () => {
//     const popup = document.getElementById("themePopup");
//     popup.classList.toggle("show");
// });

const themeButton = document.getElementById("themeButton");
const themePopup = document.getElementById("themePopup");

// set initial icon
themeButton.innerHTML = "🎨";

themeButton.addEventListener("click", () => {

    const isOpen = themePopup.classList.toggle("show");

    // Toggle button mode
    if (isOpen) {
        themeButton.classList.add("active");
        themeButton.innerHTML = "✕"; // close icon
    } else {
        themeButton.classList.remove("active");
        themeButton.innerHTML = "🎨"; // theme palette icon
    }
});


// Load saved theme
document.addEventListener("DOMContentLoaded", () => {
    generateSwatches();

    const storedTheme = localStorage.getItem("selectedTheme");
    if (storedTheme) document.body.className = storedTheme;



});

