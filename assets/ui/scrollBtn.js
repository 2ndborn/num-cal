export const revealBtn = (btn) => {
    window.addEventListener("scroll", () => {
        btn.classList.toggle("show", window.scrollY > 30);
    });
};

export const scrollToTop = (btn) => {
    console.log("Listener attached");
    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
};

export const refresh = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    setTimeout(() => {
        setTimeout(() => {
            location.reload();
        }, 500);
    });
};