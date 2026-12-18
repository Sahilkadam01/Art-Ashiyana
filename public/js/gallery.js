
// document.addEventListener("DOMContentLoaded", () => {

//     // GET GALLERY DATA
//     const galleryDataElement = document.getElementById("galleryData");

//     if (!galleryDataElement) return;

//     let artworks;

//     try {
//         artworks = JSON.parse(galleryDataElement.textContent);
//     } catch (error) {
//         console.error("Unable to read gallery data:", error);
//         return;
//     }

//     if (!Array.isArray(artworks) || artworks.length === 0) return;


//     // ELEMENTS
//     const mainImage = document.getElementById("mainImage");
//     const mainTitle = document.getElementById("mainTitle");
//     const mainCategory = document.getElementById("mainCategory");
//     const mainDescription = document.getElementById("mainDescription");
//     const mainYear = document.getElementById("mainYear");

//     const counter = document.getElementById("counter");

//     const thumbnailContainer = document.getElementById("thumbnailContainer");
//     const thumbnails = Array.from(
//         document.querySelectorAll(".thumbnail")
//     );

//     const movingHighlight = document.getElementById("movingHighlight");
//     const galleryProgress = document.getElementById("galleryProgress");


//     // SETTINGS
//     const AUTOPLAY_DELAY = 5000;

//     let currentIndex = 0;
//     let autoplayInterval = null;
//     let progressInterval = null;
//     let progress = 0;
//     let isPaused = false;


//     // UPDATE IMAGE AND ARTWORK DETAILS
//     function updateGallery(index) {

//         currentIndex = (index + artworks.length) % artworks.length;

//         const artwork = artworks[currentIndex];

//         // FADE OUT IMAGE
//         mainImage.style.opacity = "0";
//         mainImage.style.transform = "scale(0.99)";


//         // LOAD NEXT IMAGE
//         const imageLoader = new Image();

//         imageLoader.onload = () => {

//             mainImage.src = imageLoader.src;
//             mainImage.alt = artwork.title || "Artwork";

//             requestAnimationFrame(() => {

//                 mainImage.style.opacity = "1";
//                 mainImage.style.transform = "scale(1)";

//             });

//         };

//         imageLoader.onerror = () => {

//             mainImage.src = artwork.image;
//             mainImage.style.opacity = "1";
//             mainImage.style.transform = "scale(1)";

//         };

//         imageLoader.src = artwork.image;


//         // UPDATE OVERLAY CONTENT
//         mainTitle.textContent = artwork.title || "";
//         mainCategory.textContent = artwork.category || "";
//         mainDescription.textContent = artwork.description || "";
//         mainYear.textContent = artwork.year || "";


//         // UPDATE COUNTER
//         counter.textContent =
//             `${String(currentIndex + 1).padStart(2, "0")} / ${String(artworks.length).padStart(2, "0")}`;


//         // UPDATE ACTIVE THUMBNAIL
//         thumbnails.forEach((thumbnail, index) => {

//             const active = index === currentIndex;

//             thumbnail.setAttribute("aria-current", String(active));

//             thumbnail.classList.toggle("opacity-50", !active);
//             thumbnail.classList.toggle("opacity-100", active);

//         });


//         // MOVE YELLOW BORDER
//         moveHighlight();


//         // KEEP ACTIVE THUMBNAIL VISIBLE
//         const activeThumbnail = thumbnails[currentIndex];

//         if (activeThumbnail) {

//             activeThumbnail.scrollIntoView({
//                 behavior: "smooth",
//                 block: "nearest",
//                 inline: "nearest"
//             });

//         }

//     }


//     // MOVE THUMBNAIL HIGHLIGHT
//     function moveHighlight() {

//         if (!thumbnailContainer || !movingHighlight) return;

//         const activeThumbnail = thumbnails[currentIndex];

//         if (!activeThumbnail) return;

//         const containerRect = thumbnailContainer.getBoundingClientRect();
//         const thumbnailRect = activeThumbnail.getBoundingClientRect();

//         const top =
//             thumbnailRect.top - containerRect.top + thumbnailContainer.scrollTop;

//         const left =
//             thumbnailRect.left - containerRect.left + thumbnailContainer.scrollLeft;


//         movingHighlight.style.width = `${thumbnailRect.width}px`;
//         movingHighlight.style.height = `${thumbnailRect.height}px`;

//         movingHighlight.style.transform =
//             `translate(${left}px, ${top}px)`;

//         movingHighlight.style.opacity = "1";

//     }


//     // RESET PROGRESS BAR
//     function resetProgress() {

//         progress = 0;

//         if (galleryProgress) {
//             galleryProgress.style.width = "0%";
//         }

//     }


//     // START PROGRESS BAR
//     function startProgress() {

//         clearInterval(progressInterval);

//         progressInterval = setInterval(() => {

//             if (isPaused) return;

//             progress += 100 / (AUTOPLAY_DELAY / 100);

//             if (galleryProgress) {

//                 galleryProgress.style.width =
//                     `${Math.min(progress, 100)}%`;

//             }

//         }, 100);

//     }


//     // STOP AUTOPLAY
//     function stopAutoplay() {

//         clearInterval(autoplayInterval);
//         clearInterval(progressInterval);

//         autoplayInterval = null;
//         progressInterval = null;

//     }


//     // START AUTOPLAY
//     function startAutoplay() {

//         stopAutoplay();

//         if (artworks.length <= 1 || isPaused) return;

//         autoplayInterval = setInterval(() => {

//             updateGallery(currentIndex + 1);
//             resetProgress();

//         }, AUTOPLAY_DELAY);

//         startProgress();

//     }


//     // RESTART AFTER THUMBNAIL CLICK
//     function restartAutoplay() {

//         resetProgress();
//         startAutoplay();

//     }


//     // THUMBNAIL CLICK EVENTS
//     thumbnails.forEach((thumbnail, index) => {

//         thumbnail.addEventListener("click", () => {

//             updateGallery(index);
//             restartAutoplay();

//         });

//     });


//     // PAUSE ON HOVER
//     const gallery = document.getElementById("gallery");

//     if (gallery) {

//         gallery.addEventListener("mouseenter", () => {

//             isPaused = true;

//         });

//         gallery.addEventListener("mouseleave", () => {

//             isPaused = false;
//             startAutoplay();

//         });

//     }


//     // PAUSE WHILE TOUCHING GALLERY
//     if (gallery) {

//         gallery.addEventListener("touchstart", () => {

//             isPaused = true;

//         }, { passive: true });


//         gallery.addEventListener("touchend", () => {

//             isPaused = false;
//             startAutoplay();

//         }, { passive: true });

//         gallery.addEventListener("touchcancel", () => {

//             isPaused = false;
//             startAutoplay();

//         }, { passive: true });

//     }


//     // UPDATE BORDER ON RESIZE
//     let resizeTimeout;

//     window.addEventListener("resize", () => {

//         clearTimeout(resizeTimeout);

//         resizeTimeout = setTimeout(() => {

//             moveHighlight();

//         }, 150);

//     });


//     // INITIALIZE GALLERY
//     updateGallery(0);
//     startAutoplay();

// });




document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("slider");
    const gallery = document.querySelector(".artwork-gallery");

    if (!slider || !gallery) return;

    const images = Array.from(
        slider.querySelectorAll(".artwork-wrapper")
    );

    const leftButton = document.getElementById("galleryLeft");
    const rightButton = document.getElementById("galleryRight");
    const counter = document.getElementById("coverflowCounter");

    const artworkPopup = document.getElementById("artworkPopup");
    const popupImage = document.getElementById("popupImage");
    const popupClose = document.getElementById("popupClose");

    const thumbnails = document.querySelectorAll(".thumbnail");

    const AUTOPLAY_DELAY = 3000;

    if (!images.length) return;

    let selected = 0;
    let direction = 1; // 1 = forward, -1 = reverse

    let autoplayInterval = null;
    let isPaused = false;
    let touchStartX = 0;

    // -----------------------------------
    // UPDATE ACTIVE ARTWORK
    // -----------------------------------

    function handleSelection() {
        images.forEach((image, index) => {
            image.classList.toggle("selected", index === selected);
        });

        if (counter) {
            counter.textContent = String(selected + 1).padStart(2, "0");
        }

        thumbnails.forEach((thumbnail, index) => {
            thumbnail.classList.toggle("active", index === selected);
        });

        const activeThumbnail = document.querySelector(
            ".thumbnail.active"
        );

        const thumbnailHighlight = document.querySelector(
            ".thumbnail-highlight"
        );

        if (activeThumbnail && thumbnailHighlight) {
            thumbnailHighlight.style.width =
                `${activeThumbnail.offsetWidth}px`;

            thumbnailHighlight.style.height =
                `${activeThumbnail.offsetHeight}px`;

            thumbnailHighlight.style.transform =
                `translate(${activeThumbnail.offsetLeft}px, ${activeThumbnail.offsetTop}px)`;
        }

        if (activeThumbnail) {
            activeThumbnail.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "center"
            });
        }
    }

    // -----------------------------------
    // AUTOPLAY MOVEMENT
    // FORWARD THEN REVERSE
    // -----------------------------------

    function nextArtwork() {
        if (images.length <= 1) return;

        selected += direction;

        // Reached the last image: reverse
        if (selected >= images.length - 1) {
            selected = images.length - 1;
            direction = -1;
        }

        // Reached the first image: move forward
        else if (selected <= 0) {
            selected = 0;
            direction = 1;
        }

        handleSelection();
    }

    // -----------------------------------
    // MANUAL NEXT
    // -----------------------------------

    function manualNextArtwork() {
        if (images.length <= 1) return;

        selected = (selected + 1) % images.length;
        direction = 1;

        handleSelection();
        restartAutoplay();
    }

    // -----------------------------------
    // MANUAL PREVIOUS
    // -----------------------------------

    function previousArtwork() {
        if (images.length <= 1) return;

        selected = (selected - 1 + images.length) % images.length;
        direction = -1;

        handleSelection();
        restartAutoplay();
    }

    // -----------------------------------
    // AUTOPLAY CONTROLS
    // -----------------------------------

    function stopAutoplay() {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = null;
        }
    }

    function startAutoplay() {
        stopAutoplay();

        if (
            !isPaused &&
            images.length > 1 &&
            !artworkPopup?.classList.contains("active")
        ) {
            autoplayInterval = setInterval(() => {
                nextArtwork();
            }, AUTOPLAY_DELAY);
        }
    }

    function restartAutoplay() {
        stopAutoplay();
        startAutoplay();
    }

    // -----------------------------------
    // NAVIGATION BUTTONS
    // -----------------------------------

    if (rightButton) {
        rightButton.addEventListener("click", manualNextArtwork);
    }

    if (leftButton) {
        leftButton.addEventListener("click", previousArtwork);
    }

    // -----------------------------------
    // THUMBNAIL CLICK
    // -----------------------------------

    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener("click", () => {
            if (index >= images.length) return;

            selected = index;

            // Continue toward the nearest end
            direction = selected === images.length - 1 ? -1 : 1;

            handleSelection();
            restartAutoplay();
        });
    });

    // -----------------------------------
    // PAUSE ON HOVER
    // -----------------------------------

    gallery.addEventListener("mouseenter", () => {
        isPaused = true;
        stopAutoplay();
    });

    gallery.addEventListener("mouseleave", () => {
        isPaused = false;
        startAutoplay();
    });

    // -----------------------------------
    // TOUCH / SWIPE
    // -----------------------------------

    slider.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
        isPaused = true;
        stopAutoplay();
    }, { passive: true });

    slider.addEventListener("touchend", (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 50) {
            if (difference > 0) {
                manualNextArtwork();
            } else {
                previousArtwork();
            }
        }

        isPaused = false;
        startAutoplay();
    }, { passive: true });

    slider.addEventListener("touchcancel", () => {
        isPaused = false;
        startAutoplay();
    });

    // -----------------------------------
    // KEYBOARD NAVIGATION
    // -----------------------------------

    document.addEventListener("keydown", (e) => {
        if (artworkPopup?.classList.contains("active")) return;

        if (
            e.target instanceof HTMLElement &&
            (
                e.target.isContentEditable ||
                ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)
            )
        ) {
            return;
        }

        if (e.key === "ArrowRight") {
            manualNextArtwork();
        }

        if (e.key === "ArrowLeft") {
            previousArtwork();
        }
    });

    // -----------------------------------
    // POPUP - OPEN ACTIVE IMAGE
    // -----------------------------------

    if (artworkPopup && popupImage && popupClose) {

        slider.addEventListener("click", (e) => {
            const clickedArtwork = e.target.closest(".artwork-wrapper");

            if (
                !clickedArtwork ||
                !clickedArtwork.classList.contains("selected")
            ) {
                return;
            }

            const activeImage = clickedArtwork.querySelector(
                "img:not(.artwork-reflection)"
            );

            if (!activeImage) return;

            popupImage.src = activeImage.currentSrc || activeImage.src;
            popupImage.alt = activeImage.alt || "";

            artworkPopup.classList.add("active");
            document.body.classList.add("popup-open");

            stopAutoplay();
        });

        // CLOSE POPUP
        function closeArtworkPopup() {
            artworkPopup.classList.remove("active");
            document.body.classList.remove("popup-open");

            popupImage.src = "";

            startAutoplay();
        }

        popupClose.addEventListener("click", closeArtworkPopup);

        // CLICK OUTSIDE IMAGE
        artworkPopup.addEventListener("click", (e) => {
            if (e.target === artworkPopup) {
                closeArtworkPopup();
            }
        });

        // ESCAPE KEY
        document.addEventListener("keydown", (e) => {
            if (
                e.key === "Escape" &&
                artworkPopup.classList.contains("active")
            ) {
                closeArtworkPopup();
            }
        });
    }

    // -----------------------------------
    // RESIZE
    // -----------------------------------

    window.addEventListener("resize", handleSelection);

    // -----------------------------------
    // INITIALIZE
    // -----------------------------------

    handleSelection();
    startAutoplay();
});

