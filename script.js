// OPEN / CLOSE DROPDOWNS
function toggleFilter(id) {
    document.querySelectorAll('.dropdown').forEach(box => {
        if (box.id === id) {
            box.style.display = box.style.display === "block" ? "none" : "block";
        } else {
            box.style.display = "none";
        }
    });
}

// HEART TOGGLE
function toggleHeart(el) {
    el.classList.toggle("active");

    if (el.classList.contains("active")) {
        el.innerHTML = "❤️";   // filled heart
    } else {
        el.innerHTML = "♡";    // outline heart
    }
}
