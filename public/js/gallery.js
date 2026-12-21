




document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("slider");
    const gallery = document.querySelector(".artwork-gallery");


    // -----------------------------------
    // GALLERY ELEMENTS
    // -----------------------------------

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
    let direction = 1;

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

        // Keep both navigation buttons interactive
        if (leftButton) {
            leftButton.classList.remove("disabled");
            leftButton.removeAttribute("disabled");
            leftButton.setAttribute("aria-disabled", "false");
        }

        if (rightButton) {
            rightButton.classList.remove("disabled");
            rightButton.removeAttribute("disabled");
            rightButton.setAttribute("aria-disabled", "false");
        }

        thumbnails.forEach((thumbnail, index) => {
            thumbnail.classList.toggle("active", index === selected);
        });

        const activeThumbnail = document.querySelector(".thumbnail.active");
        const thumbnailHighlight = document.querySelector(".thumbnail-highlight");

        if (activeThumbnail && thumbnailHighlight) {
            thumbnailHighlight.style.width = `${activeThumbnail.offsetWidth}px`;
            thumbnailHighlight.style.height = `${activeThumbnail.offsetHeight}px`;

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
    // AUTOPLAY: FORWARD THEN REVERSE
    // -----------------------------------

    function nextArtwork() {
        if (images.length <= 1) return;

        selected += direction;

        if (selected >= images.length - 1) {
            selected = images.length - 1;
            direction = -1;
        } else if (selected <= 0) {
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
    // POPUP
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

        function closeArtworkPopup() {
            artworkPopup.classList.remove("active");
            document.body.classList.remove("popup-open");

            popupImage.src = "";

            startAutoplay();
        }

        popupClose.addEventListener("click", closeArtworkPopup);

        artworkPopup.addEventListener("click", (e) => {
            if (e.target === artworkPopup) {
                closeArtworkPopup();
            }
        });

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
