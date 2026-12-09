export const revealBtn = (btn) => {
    window.addEventListener("scroll", () => {
        btn.classList.toggle("show", window.scrollY > 30)
    });
}

export const scrollToTop = (btn) => {
    console.log("Listener attached");
    btn.addEventListener("click", () => {
        console.log("clicked")
        window.scrollTo({ top: 0, behavior: "smooth" })
    });
}