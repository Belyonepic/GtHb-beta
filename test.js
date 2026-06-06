const tooltip = document.getElementById("tooltip");

document.querySelectorAll(".term").forEach(term => {
    term.addEventListener("mouseenter", e => {
        tooltip.textContent = term.dataset.tooltip;
        tooltip.style.display = "block";
    });

    term.addEventListener("mousemove", e => {
        tooltip.style.left = e.pageX + 15 + "px";
        tooltip.style.top = e.pageY + 15 + "px";
    });

    term.addEventListener("mouseleave", () => {
        tooltip.style.display = "none";
    });
});