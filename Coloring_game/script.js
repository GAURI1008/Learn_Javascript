

let selectedColor = "red";

// Change picture
function showPicture(id) {
    document.querySelectorAll(".picture").forEach(p => {
        p.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

// Select colour
function pickColor(color) {
    selectedColor = color;
}

// Colour individual parts
document.querySelectorAll(".paint").forEach(part => {
    part.addEventListener("click", function() {
        this.setAttribute("fill", selectedColor);
    });
});

// Reset colours
function resetPicture() {
    document.querySelectorAll(".paint").forEach(part => {
        part.setAttribute("fill", "white");
    });
}

