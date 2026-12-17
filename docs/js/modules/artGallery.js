
const galleryItems = [
    {
        type: "image",
        title: "Absalom Banner",
        image: "/assets/art/samples/absalom-banner.jpg",
        description: "A featured banner illustration of Absalom."
    },
    {
        type: "image",
        title: "Absalom Headshot",
        image: "/assets/art/samples/absalom0.jpg",
        description: "A character portrait of Absalom."
    },
    {
        type: "image",
        title: "Absalom Waist Shot",
        image: "/assets/art/samples/absalom1.jpg",
        description: "A waist-up character illustration."
    },
    {
        type: "image",
        title: "Absalom Fight Scene",
        image: "/assets/art/samples/absalom3.jpg",
        description: "Absalom in a confrontation with the Grim Reaper."
    },
    {
        type: "image",
        title: "Cerberus Emote",
        image: "/assets/art/samples/cerberus-emote.jpg",
        description: "A custom Cerberus emote."
    },
    {
        type: "image",
        title: "Twitch Avatar - Human Superstar",
        image: "/assets/art/samples/twitch-avatar1.jpg",
        description: "A human character avatar."
    },
    {
        type: "image",
        title: "Twitch Avatar - Animatronic",
        image: "/assets/art/samples/twitch-avatar2.jpg",
        description: "An animatronic character avatar."
    },
    {
        type: "image",
        title: "Twitch Avatar - Ghost Face Woman",
        image: "/assets/art/samples/twitch-avatar3.jpg",
        description: "A ghostly character avatar."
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
        if (dialog.open) dialog.close();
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

    dialog.addEventListener("click", event => {
        if (event.target === dialog) closeViewer();
    });

    dialog.addEventListener("close", () => {
        viewerImage.removeAttribute("src");

        if (previousFocus && document.contains(previousFocus)) {
            previousFocus.focus();
        }
    });

    return openViewer;
}


/* =========================================================
   VERTICAL ART EXHIBITION
   ========================================================= */

export function initGallery() {
    const gallery = document.getElementById("art-grid");

    if (!gallery || gallery.dataset.initialized === "true") return;

    gallery.dataset.initialized = "true";
    gallery.innerHTML = "";
    gallery.classList.remove("gallery-grid");
    gallery.classList.add("gallery-showcase");

    const openViewer = createImageViewer();

    galleryItems.forEach((item, index) => {
        const section = document.createElement("article");
        section.className = "artwork-section";
        section.style.setProperty("--art-index", index);

        const heading = document.createElement("h2");
        heading.className = "artwork-title";
        heading.textContent = item.title;

        const description = document.createElement("p");
        description.className = "artwork-description";
        description.textContent = item.description;

        const media = document.createElement("div");
        media.className = "artwork-media";

        if (item.type === "image") {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "artwork-image-button";
            button.setAttribute(
                "aria-label",
                `View ${item.title} enlarged`
            );

            const image = document.createElement("img");
            image.className = "artwork-image";
            image.src = item.image;
            image.alt = item.description || item.title;
            image.loading = "lazy";
            image.decoding = "async";

            image.addEventListener("error", () => {
                button.disabled = true;
                button.setAttribute("aria-label", "Artwork unavailable");
                console.error("Unable to load image:", item.image);
            });

            button.addEventListener("click", () => {
                openViewer(item, button);
            });

            button.appendChild(image);
            media.appendChild(button);

        } else if (item.type === "video") {
            const video = document.createElement("video");

            video.className = "artwork-video";
            video.controls = true;
            video.preload = "metadata";
            video.playsInline = true;
            video.setAttribute("aria-label", item.title);

            const source = document.createElement("source");
            source.src = item.video;
            source.type = "video/mp4";

            video.appendChild(source);
            media.appendChild(video);

            video.addEventListener("error", () => {
                console.error("Unable to load video:", item.video);
            });
        }

        section.append(heading, media, description);
        gallery.appendChild(section);
    });


    /* Scroll reveal */

    const sections = gallery.querySelectorAll(".artwork-section");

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

        sections.forEach(section => observer.observe(section));
    } else {
        sections.forEach(section => section.classList.add("is-visible"));
    }
}