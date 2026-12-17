
const galleryItems = [
    {
        type: "image",
        title: "Absalom Banner",
        image: "/assets/art/samples/absalom-banner.jpg",
        description: "Eye Shot of Absalom."
    },
    {
        type: "image",
        title: "Absalom Headshot",
        image: "/assets/art/samples/absalom0.jpg",
        description: "Headshot of Absalom."
    },
    {
        type: "image",
        title: "Absalom Waist Shot",
        image: "/assets/art/samples/absalom1.jpg",
        description: "Waist up shot of Absalom."
    },
    {
        type: "image",
        title: "Absalom Fight Scene",
        image: "/assets/art/samples/absalom3.jpg",
        description: "Absalom fight with grim reaper."
    },
    {
        type: "image",
        title: "Cerberus Emote",
        image: "/assets/art/samples/cerberus-emote.jpg",
        description: "Cerberus emote."
    },
    {
        type: "image",
        title: "Twitch Avatar - Human Superstar",
        image: "/assets/art/samples/twitch-avatar1.jpg",
        description: "Twitch avatar - Human Superstar."
    },
    {
        type: "image",
        title: "Twitch Avatar - Animatronic",
        image: "/assets/art/samples/twitch-avatar2.jpg",
        description: "Twitch avatar - Animatronic."
    },
    {
        type: "image",
        title: "Twitch Avatar - Ghost Face Woman",
        image: "/assets/art/samples/twitch-avatar3.jpg",
        description: "Twitch avatar - Ghost Face Woman."
    },
    {
        type: "video",
        title: "Start Menu Animation",
        video: "/assets/art/samples/start-menu_animation.mp4",
        description: "Animated start menu showcase."
    },
    {
        type: "video",
        title: "Weeping Angel Jumpscare",
        video: "/assets/art/samples/weeping-angel_jumpscare.mp4",
        description: "A jumpscare animation featuring a Weeping Angel."
    }
];


/* =========================================================
   ACCESSIBLE IMAGE VIEWER
   ========================================================= */

function createImageViewer() {
    const dialog = document.createElement("dialog");
    dialog.className = "art-lightbox";
    dialog.setAttribute("aria-labelledby", "art-lightbox-title");

    dialog.innerHTML = `
        <div class="art-lightbox__content">
            <div class="art-lightbox__header">
                <h2 id="art-lightbox-title"></h2>
                <button
                    class="art-lightbox__close"
                    type="button"
                    aria-label="Close enlarged artwork"
                >
                    &times;
                </button>
            </div>

            <img class="art-lightbox__image" src="" alt="">
        </div>
    `;

    document.body.appendChild(dialog);

    const closeButton = dialog.querySelector(".art-lightbox__close");
    const viewerImage = dialog.querySelector(".art-lightbox__image");
    const viewerTitle = dialog.querySelector("#art-lightbox-title");

    let previousFocus = null;

    function closeViewer() {
        if (dialog.open) {
            dialog.close();
        }
    }

    function openViewer(item, trigger) {
        previousFocus = trigger;

        viewerTitle.textContent = item.title;
        viewerImage.src = item.image;
        viewerImage.alt = item.description || item.title;

        dialog.showModal();
        closeButton.focus();
    }

    closeButton.addEventListener("click", closeViewer);

    // Clicking the dark backdrop closes the viewer.
    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            closeViewer();
        }
    });

    // Native dialog handles Escape.
    dialog.addEventListener("close", () => {
        viewerImage.removeAttribute("src");

        if (previousFocus && document.contains(previousFocus)) {
            previousFocus.focus();
        }
    });

    return openViewer;
}


/* =========================================================
   GALLERY INITIALIZATION
   ========================================================= */

export function initGallery() {
    const gridContainer = document.getElementById("art-grid");

    if (!gridContainer) return;

    // Prevent duplicate initialization.
    if (gridContainer.dataset.initialized === "true") return;
    gridContainer.dataset.initialized = "true";

    gridContainer.innerHTML = "";

    const openViewer = createImageViewer();

    galleryItems.forEach(item => {
        const card = document.createElement("article");
        card.className = "gallery-card";

        if (item.type === "video") {
            const video = document.createElement("video");
            video.className = "gallery-video";
            video.controls = true;
            video.preload = "metadata";
            video.playsInline = true;
            video.setAttribute("aria-label", item.title);

            const source = document.createElement("source");
            source.src = item.video;
            source.type = "video/mp4";

            video.appendChild(source);

            video.addEventListener("error", () => {
                console.error("Unable to load gallery video:", item.video);
            });

            card.appendChild(video);

        } else {
            const imageButton = document.createElement("button");
            imageButton.type = "button";
            imageButton.className = "gallery-image-button";
            imageButton.setAttribute(
                "aria-label",
                `View ${item.title} enlarged`
            );

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.title;
            image.className = "gallery-image";
            image.loading = "lazy";

            image.onerror = () => {
                imageButton.disabled = true;
                image.alt = "Artwork could not be loaded.";
                console.error("Unable to load gallery image:", item.image);
            };

            imageButton.addEventListener("click", () => {
                openViewer(item, imageButton);
            });

            imageButton.appendChild(image);
            card.appendChild(imageButton);
        }

        const info = document.createElement("div");
        info.className = "gallery-info";

        const heading = document.createElement("h3");
        heading.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        info.append(heading, description);
        card.appendChild(info);

        gridContainer.appendChild(card);
    });


    /* Scroll-triggered reveal */

    const cards = gridContainer.querySelectorAll(".gallery-card");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        cards.forEach(card => observer.observe(card));

    } else {
        cards.forEach(card => card.classList.add("is-visible"));
    }
}
