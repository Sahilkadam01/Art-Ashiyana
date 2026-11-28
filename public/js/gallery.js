
document.addEventListener("DOMContentLoaded", () => {

    // GET GALLERY DATA
    const galleryDataElement = document.getElementById("galleryData");

    if (!galleryDataElement) return;

    let artworks;

    try {
        artworks = JSON.parse(galleryDataElement.textContent);
    } catch (error) {
        console.error("Unable to read gallery data:", error);
        return;
    }

    if (!Array.isArray(artworks) || artworks.length === 0) return;


    // ELEMENTS
    const mainImage = document.getElementById("mainImage");
    const mainTitle = document.getElementById("mainTitle");
    const mainCategory = document.getElementById("mainCategory");
    const mainDescription = document.getElementById("mainDescription");
    const mainYear = document.getElementById("mainYear");

    const counter = document.getElementById("counter");

    const thumbnailContainer = document.getElementById("thumbnailContainer");
    const thumbnails = Array.from(
        document.querySelectorAll(".thumbnail")
    );

    const movingHighlight = document.getElementById("movingHighlight");
    const galleryProgress = document.getElementById("galleryProgress");


    // SETTINGS
    const AUTOPLAY_DELAY = 5000;

    let currentIndex = 0;
    let autoplayInterval = null;
    let progressInterval = null;
    let progress = 0;
    let isPaused = false;


    // UPDATE IMAGE AND ARTWORK DETAILS
    function updateGallery(index) {

        currentIndex = (index + artworks.length) % artworks.length;

        const artwork = artworks[currentIndex];

        // FADE OUT IMAGE
        mainImage.style.opacity = "0";
        mainImage.style.transform = "scale(0.99)";


        // LOAD NEXT IMAGE
        const imageLoader = new Image();

        imageLoader.onload = () => {

            mainImage.src = imageLoader.src;
            mainImage.alt = artwork.title || "Artwork";

            requestAnimationFrame(() => {

                mainImage.style.opacity = "1";
                mainImage.style.transform = "scale(1)";

            });

        };

        imageLoader.onerror = () => {

            mainImage.src = artwork.image;
            mainImage.style.opacity = "1";
            mainImage.style.transform = "scale(1)";

        };

        imageLoader.src = artwork.image;


        // UPDATE OVERLAY CONTENT
        mainTitle.textContent = artwork.title || "";
        mainCategory.textContent = artwork.category || "";
        mainDescription.textContent = artwork.description || "";
        mainYear.textContent = artwork.year || "";


        // UPDATE COUNTER
        counter.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ${String(artworks.length).padStart(2, "0")}`;


        // UPDATE ACTIVE THUMBNAIL
        thumbnails.forEach((thumbnail, index) => {

            const active = index === currentIndex;

            thumbnail.setAttribute("aria-current", String(active));

            thumbnail.classList.toggle("opacity-50", !active);
            thumbnail.classList.toggle("opacity-100", active);

        });


        // MOVE YELLOW BORDER
        moveHighlight();


        // KEEP ACTIVE THUMBNAIL VISIBLE
        const activeThumbnail = thumbnails[currentIndex];

        if (activeThumbnail) {

            activeThumbnail.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "nearest"
            });

        }

    }


    // MOVE THUMBNAIL HIGHLIGHT
    function moveHighlight() {

        if (!thumbnailContainer || !movingHighlight) return;

        const activeThumbnail = thumbnails[currentIndex];

        if (!activeThumbnail) return;

        const containerRect = thumbnailContainer.getBoundingClientRect();
        const thumbnailRect = activeThumbnail.getBoundingClientRect();

        const top =
            thumbnailRect.top - containerRect.top + thumbnailContainer.scrollTop;

        const left =
            thumbnailRect.left - containerRect.left + thumbnailContainer.scrollLeft;


        movingHighlight.style.width = `${thumbnailRect.width}px`;
        movingHighlight.style.height = `${thumbnailRect.height}px`;

        movingHighlight.style.transform =
            `translate(${left}px, ${top}px)`;

        movingHighlight.style.opacity = "1";

    }


    // RESET PROGRESS BAR
    function resetProgress() {

        progress = 0;

        if (galleryProgress) {
            galleryProgress.style.width = "0%";
        }

    }


    // START PROGRESS BAR
    function startProgress() {

        clearInterval(progressInterval);

        progressInterval = setInterval(() => {

            if (isPaused) return;

            progress += 100 / (AUTOPLAY_DELAY / 100);

            if (galleryProgress) {

                galleryProgress.style.width =
                    `${Math.min(progress, 100)}%`;

            }

        }, 100);

    }


    // STOP AUTOPLAY
    function stopAutoplay() {

        clearInterval(autoplayInterval);
        clearInterval(progressInterval);

        autoplayInterval = null;
        progressInterval = null;

    }


    // START AUTOPLAY
    function startAutoplay() {

        stopAutoplay();

        if (artworks.length <= 1 || isPaused) return;

        autoplayInterval = setInterval(() => {

            updateGallery(currentIndex + 1);
            resetProgress();

        }, AUTOPLAY_DELAY);

        startProgress();

    }


    // RESTART AFTER THUMBNAIL CLICK
    function restartAutoplay() {

        resetProgress();
        startAutoplay();

    }


    // THUMBNAIL CLICK EVENTS
    thumbnails.forEach((thumbnail, index) => {

        thumbnail.addEventListener("click", () => {

            updateGallery(index);
            restartAutoplay();

        });

    });


    // PAUSE ON HOVER
    const gallery = document.getElementById("gallery");

    if (gallery) {

        gallery.addEventListener("mouseenter", () => {

            isPaused = true;

        });

        gallery.addEventListener("mouseleave", () => {

            isPaused = false;
            startAutoplay();

        });

    }


    // PAUSE WHILE TOUCHING GALLERY
    if (gallery) {

        gallery.addEventListener("touchstart", () => {

            isPaused = true;

        }, { passive: true });


        gallery.addEventListener("touchend", () => {

            isPaused = false;
            startAutoplay();

        }, { passive: true });

        gallery.addEventListener("touchcancel", () => {

            isPaused = false;
            startAutoplay();

        }, { passive: true });

    }


    // UPDATE BORDER ON RESIZE
    let resizeTimeout;

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimeout);

        resizeTimeout = setTimeout(() => {

            moveHighlight();

        }, 150);

    });


    // INITIALIZE GALLERY
    updateGallery(0);
    startAutoplay();

});
