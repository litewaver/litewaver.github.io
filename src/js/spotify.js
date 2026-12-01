
const songs = [
    {
        track: "Blinding Lights",
        artist: "The Weeknd",
        album: "After Hours",
        cover: "https://placehold.co/500x500/241447/ffffff?text=After+Hours"
    },
    {
        track: "Die For You",
        artist: "The Weeknd",
        album: "Starboy",
        cover: "https://placehold.co/500x500/171717/ffffff?text=Starboy"
    },
    {
        track: "One of the Girls",
        artist: "The Weeknd",
        album: "The Idol",
        cover: "https://placehold.co/500x500/35203d/ffffff?text=The+Idol"
    }
];

const song = songs[0];

const player = document.querySelector("#music-player");

if (player) {
    player.innerHTML = `
        <div class="music-player-shell">
            <div class="music-player-card">

                <div class="music-artwork">
                    <img
                        src="${song.cover}"
                        alt="${song.album} album artwork"
                    >
                </div>

                <div class="music-information">
                    <h3>${song.track}</h3>
                    <p>${song.artist}</p>
                    <small>${song.album}</small>
                </div>

                <div class="music-equalizer">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>

                    <span class="music-status">
                        Currently Playing
                    </span>
                </div>

            </div>
        </div>
    `;

    // 3D mouse interaction

    const card = player.querySelector(".music-player-card");

    card.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 10;
        const rotateX = ((centerY - y) / centerY) * 10;

        card.style.setProperty(
            "--rotate-x",
            `${rotateX}deg`
        );

        card.style.setProperty(
            "--rotate-y",
            `${rotateY}deg`
        );
    });

    card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rotate-x", "0deg");
        card.style.setProperty("--rotate-y", "0deg");
    });
}
