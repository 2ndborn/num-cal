export const createCarousel = (container, data, renderer, prevBtn, nextBtn, dots) => {
    let index = 0;

    const renderDots = (data) => {
    return data.map((_, i )=> `
            <div class="dot ${i === index ? "active" : ""}"></div>
        `).join("");
    };
    
    const showCard = () => {
        container.innerHTML = `${renderer(data[index])}`;
        dots.innerHTML = `${renderDots(data, index)}`;
    };

    prevBtn.addEventListener("click", () => {
        index = (index - 1 + data.length) % data.length;
        showCard();
    });

    nextBtn.addEventListener("click", () => {
        index = (index + 1) % data.length;
        showCard();
    });

    showCard();
};