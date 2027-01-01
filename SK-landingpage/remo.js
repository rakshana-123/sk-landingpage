
const videoOne = document.getElementById("videoOne");
const videoTwo = document.getElementById("videoTwo");

const videos = [videoOne, videoTwo];

let currentVideo = 0;

function playNextVideo() {

    const previousVideo = videos[currentVideo];

    currentVideo = (currentVideo + 1) % videos.length;

    const nextVideo = videos[currentVideo];

    nextVideo.currentTime = 0;

    nextVideo.play()
        .then(() => {
            nextVideo.classList.add("active");
            previousVideo.classList.remove("active");
            previousVideo.pause();
        })
        .catch(error => {
            console.error("Next video playback failed:", error);
        });
}

videos.forEach(video => {
    video.addEventListener("ended", playNextVideo);
});

videoOne.play().catch(error => {
    console.error("First video playback failed:", error);
});
// THIRD PAGE - WIDE ZIGZAG 3D SPIRAL

const spiralStage = document.querySelector(
    ".third-spiral-stage"
);

const spiralContainer = document.querySelector(
    ".third-spiral-container"
);

if (spiralStage && spiralContainer) {

    const photos = [
        ...spiralStage.querySelectorAll(".third-spiral-photo")
    ];

    let progress = 0;
    let isDragging = false;
    let lastPointerY = 0;

    // SPIRAL CONFIGURATION
    const radius = 205;
    const verticalSpacing = 255;
    const cardsPerTurn = 4;

    function renderSpiral() {

        const half = photos.length / 2;

        photos.forEach((photo, index) => {

            let offset = index - progress;

            // Continuous circular positioning
            offset =
                ((offset + half) % photos.length
                + photos.length) % photos.length - half;

            // Zigzag spiral angle
            const angle =
                offset * (360 / cardsPerTurn);

            const radians = angle * Math.PI / 180;

            // Left-right movement
            const x = Math.sin(radians) * radius;

            // 3D depth
            const z = Math.cos(radians) * radius;

            // Vertical movement
            const y = offset * verticalSpacing;

            const depthScale =
                0.88 + ((z / radius + 1) / 2) * 0.18;

            photo.style.transform = `
                translate(-50%, -50%)
                translate3d(${x}px, ${y}px, ${z}px)
                rotateY(${Math.sin(radians) * 12}deg)
                scale(${depthScale})
            `;

            photo.style.zIndex = String(
                Math.round(z + radius + 100)
            );

            photo.style.opacity = Math.max(
                0.35,
                1 - Math.abs(offset) / (half + 1)
            );

        });
    }

    // Initial static spiral
    renderSpiral();

    // Drag start
    spiralContainer.addEventListener(
        "pointerdown",
        (event) => {

            isDragging = true;
            lastPointerY = event.clientY;

            spiralContainer.setPointerCapture(
                event.pointerId
            );
        }
    );

    // Drag movement
    spiralContainer.addEventListener(
        "pointermove",
        (event) => {

            if (!isDragging) return;

            const deltaY =
                event.clientY - lastPointerY;

            lastPointerY = event.clientY;

            progress -= deltaY / verticalSpacing;

            renderSpiral();
        }
    );

    // Drag stop
    function stopDragging() {
        isDragging = false;
    }

    spiralContainer.addEventListener(
        "pointerup",
        stopDragging
    );

    spiralContainer.addEventListener(
        "pointercancel",
        stopDragging
    );

}