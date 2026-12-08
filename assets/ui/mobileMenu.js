export const initMobileMenu = (button, menu) => {
    button.addEventListener("click", () => {
        button.classList.toggle("active")    
        menu.classList.toggle("toggle");
            console.log("clicked")
    });
}