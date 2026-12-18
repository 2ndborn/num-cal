export const initMobileMenu = (button, menu) => {
    const closeMenu = () => {
        button.classList.remove("active");
        menu.classList.remove("toggle");
    };

    button.addEventListener("click", () => {
        button.classList.toggle("active");
        menu.classList.toggle("toggle");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (
            !menu.contains(e.target) &&
            !button.contains(e.target)
        ) {
            closeMenu();
        }
    });
    document.addEventListener("click", (e) => {
    console.log(!menu.contains(e.target), !button.contains(e.target));
    });

    document.body.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeMenu();
        }
    })
};