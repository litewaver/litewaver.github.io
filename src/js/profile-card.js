
const card = document.querySelector("#profileCard");

if (card) {
    const scene = card.closest(".profile-card-scene");

    // Track mouse position for 3D perspective
    card.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 12;
        const rotateX = ((centerY - y) / centerY) * 12;

        // Move the holographic reflection
        const mouseX = (x / rect.width) * 100;
        const mouseY = (y / rect.height) * 100;

        card.style.setProperty("--mouse-x", `${mouseX}%`);
        card.style.setProperty("--mouse-y", `${mouseY}%`);

        // Apply 3D tilt
        card.style.transform = `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale3d(1.03, 1.03, 1.03)
        `;

        // Move the card's lighting
        card.style.setProperty("--rotate-x", `${rotateX}deg`);
        card.style.setProperty("--rotate-y", `${rotateY}deg`);
    });

    // Reset when the mouse leaves
    card.addEventListener("pointerleave", () => {
        card.style.transform = "";
        card.style.setProperty("--mouse-x", "50%");
        card.style.setProperty("--mouse-y", "50%");
        card.style.setProperty("--rotate-x", "0deg");
        card.style.setProperty("--rotate-y", "0deg");
    });
}
