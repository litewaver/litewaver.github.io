
const card = document.querySelector("#profileCard");

if (card) {
    const scene = card.closest(".profile-card-scene");

    // Disable mouse tilt on touch-based devices.
    const supportsHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (supportsHover) {
        scene.addEventListener("pointermove", (event) => {
            const bounds = card.getBoundingClientRect();

            const x = event.clientX - bounds.left;
            const y = event.clientY - bounds.top;

            const centerX = bounds.width / 2;
            const centerY = bounds.height / 2;

            const rotateY = ((x - centerX) / centerX) * 10;
            const rotateX = ((centerY - y) / centerY) * 10;

            card.style.transform = `
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale3d(1.02, 1.02, 1.02)
            `;

            card.style.setProperty(
                "--mouse-x",
                `${(x / bounds.width) * 100}%`
            );

            card.style.setProperty(
                "--mouse-y",
                `${(y / bounds.height) * 100}%`
            );
        });

        scene.addEventListener("pointerleave", () => {
            card.style.transform =
                "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";

            card.style.setProperty("--mouse-x", "50%");
            card.style.setProperty("--mouse-y", "50%");
        });
    }
}
