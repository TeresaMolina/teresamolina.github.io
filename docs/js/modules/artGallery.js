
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
        video: "/art/samples/start-menu_animation.mp4",
        description: "Animated start menu showcase."
    },
    {
        type: "video",
        title: "Weeping Angel Jumpscare",
        video: "/art/samples/weeping-angel_jumpscare.mp4",
        description: "A jumpscare animation featuring a Weeping Angel."
    }
];

export function initGallery() {
    const gridContainer = document.getElementById("art-grid");

    if (!gridContainer) return;

    gridContainer.innerHTML = "";

    galleryItems.forEach(item => {
        const card = document.createElement("article");
        card.className = "gallery-card";

        if (item.type === "video") {
            const video = document.createElement("video");
            video.className = "gallery-video";
            video.src = item.video;
            video.controls = true;
            video.preload = "metadata";
            video.playsInline = true;
            video.setAttribute("aria-label", item.title);

            card.appendChild(video);
        } else {
            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.title;
            image.className = "gallery-image";
            image.loading = "lazy";
            image.onerror = () => {
                image.src = "/assets/placeholder.jpg";
            };

            card.appendChild(image);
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

    // Scroll-triggered reveal animation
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

// Automatically initialize the gallery
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGallery);
} else {
    initGallery();
}
