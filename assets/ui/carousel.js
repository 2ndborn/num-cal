export const createCarousel = (container, data, renderer, prevBtn, nextBtn, dots) => {
    let index = 0;
    let startX = 0;
    let startY = 0;
    let activePointer = null;

    const renderDots = (data) => {
    return data.map((_, i )=> `
            <div class="dot ${i === index ? "active" : ""}"></div>
        `).join("");
    };
    
    const showCard = () => {
        if (data.length === 0) {
            container.innerHTML = "";
            dots.innerHTML = "";
            return;
        }
        container.innerHTML = `${renderer(data[index])}`;
        dots.innerHTML = `${renderDots(data, index)}`;
    };

    const prv = () => {
        index = (index - 1 + data.length) % data.length;
        showCard();
    }

    const nxt = () => {
        index = (index + 1) % data.length;
        showCard();
    }

    const updateNavigation = () => {
        const hide = data.length <= 1;

        prevBtn.style.display = hide ? "none": "";
        nextBtn.style.display = hide ? "none": "";
        dots.style.display = hide ? "none": "";
    }


    prevBtn.addEventListener("click", prv);
    nextBtn.addEventListener("click", nxt);

    container.addEventListener("pointerdown", (event) => {
        // if control is a mouse and the button is not the primary do nothing
        if (event.pointerType === "mouse" && event.button !== 0) return;

        // Ignore non-primary pointers OR if another pointer
        // is already being tracked.
        if (!event.isPrimary || activePointer !== null) return;

        // Store the pointer's unique ID so we can
        // track the same pointer throughout the gesture.
        activePointer = event.pointerId;
        // start X & Y are equal to the pointer location
        startX = event.clientX;
        startY = event.clientY;

        // Ensure the container continues receiving events
        // from this pointer, even when it moves outside.
        container.setPointerCapture(event.pointerId);
    });

    container.addEventListener("pointerup", (e) => {
        // if the pointer release doesn't match the pointer were
        // tracking ignore it.
        if (e.pointerId !== activePointer) return;

        // reset the tracking variable activePointer.
        activePointer = null;

        // calculate the difference between the start/end coordinates
        const distanceX = e.clientX - startX;
        const distanceY = e.clientY - startY;

        // Check whether horizontal movement exceeds 50px
        // and is greater than vertical movement.
        // Math.abs() allows us to compare distances
        // regardless of whether they are positive or negative.
        if (
            Math.abs(distanceX) > 50 &&
            Math.abs(distanceX) > Math.abs(distanceY)
        ) {
            // Negative distance means the pointer moved left.
            if (distanceX < 0) {
                nxt();
            } else {
                // Positive distance means the pointer moved right.
                prv();
            }
        }
    });

    // Reset tracking if the browser interrupts the gesture.
    container.addEventListener("pointercancel", () => {
        activePointer = null;
    });

    showCard();
    updateNavigation();
};