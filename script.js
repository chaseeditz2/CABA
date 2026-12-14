
/* =====================================================
   CABA | COMBINED ARMS BLUE ANGELS
   COMPLETE WEBSITE JAVASCRIPT
   ===================================================== */


/* =====================================================
   OWNERS
   ===================================================== */

const owners = [
    {
        number: "01",
        name: "Jgoldenpig",
        callsign: "BOSS",
        role: "Flight Leader",
        description: "Leads the flight team and oversees demonstration operations."
    },
    {
        number: "02",
        name: "Vacant",
        role: "Right Wingman",
        description: "Maintains formation position and supports the flight leader.",
        status: "POSITION OPEN",
    },
    {
        number: "03",
        name: "DANIMALS",
        callsign: "SPLASH",
        role: "Left Wingman",
        description: "Maintains formation position and supports coordinated flight operations."
    },
    {
        number: "04",
        name: "PRINGLE",
        callsign: "SLIDE",
        role: "Slot",
        description: "Maintains the slot position within the demonstration formation."
    },
    {
        number: "05",
        name: "VIX",
        callsign: "VAPOR",
        role: "Lead Solo",
        description: "Performs solo demonstrations and specialized flight maneuvers."
    },
    {
        number: "06",
        name: "PROCITEN",
        callsign: "SHARK",
        role: "Opposing Solo",
        description: "Performs opposing solo demonstrations and coordinated maneuvers."
    },
    {
        number: "07",
        name: "VACANT",
        role: "Narrator",
        description: "Provides narration and commentary during demonstrations.",
        status: "POSITION OPEN"
    },
    {
        number: "08",
        name: "JGOLDENPIG",
        role: "Events Coordinator",
        description: "Helps organize events and coordinate demonstration activities."
    }
];


/* =====================================================
   SUPPORT TEAM
   ===================================================== */

const support = [
    {
        number: "01",
        name: "IMSHIP",
        callsign: "TITANIC",
        role: "Maintenance Officer",
        description: "Supports maintenance and helps keep team operations ready."
    },
    {
        number: "02",
        name: "CHASEUU",
        role: "Executive Officer",
        description: "Represents CABA and communicates the team's work with the wider community"
    },
    {
        number: "03",
        name: "THOR",
        role: "Public Affairs Official",
        description: "Supports CABA's public presence and community connections."
    },
    {
        number: "04",
        name: "MYPILOTS",
        role: "Public Affairs Official",
        description: "Communicates CABA activities, events, and team updates."
    },
    {
        number: "05",
        name: "BRISKET",
        role: "Public Relations Support",
        description: "Contributes to CABA's public relations and helps represent the team within the community."
    },
    {
        number: "06",
        name: "FREAK DOG",
        role: "Media Team",
        description: "Helps take photos, videos, and other media items for CABA."
    },
    {
        number: "07",
        name: "SURF",
        role: "Media Team",
        description: "Helps take photos, videos, and other media items for CABA."
    },
    {
        number: "08",
        name: "CRANBERRY",
        role: "Trainee",
        description: "Future member for CABA."
    }
];


/* =====================================================
   PARTNERS
   ===================================================== */

const partners = [
    {
        number: "01",
        name: "Combined Arms International Airshows",
        description: "International airshow organization and aviation event partner.",
        link: "https://discord.gg/kYbY3WF4Nb"
    },
    {
        number: "02",
        name: "Combined Arms F-22 Raptor Demo Team",
        description: "F-22 Raptor demonstration team.",
        link: "https://discord.gg/c4MbKS56NT"
    },
    {
        number: "03",
        name: "Combined Arms F-16 Viper Demo Team",
        description: "F-16 Viper demonstration team.",
        link: "https://discord.gg/ZbneWmQYfj"
    },
    {
      number: "04",
       name: "Combined Arms F-35A Demo Team",
       description: "F-35A Lighting II demonstration team.",
       link: "https://discord.gg/xHwFYFANqz"
    },
    {
      number: "05",
       name: "Combined Arms Thunderbirds",
       description: "Combined Arms Navy Thunderbirds team",
       link: "https://discord.gg/catb"
    }
];


/* =====================================================
   MEDIA GALLERY
   ===================================================== */

const gallery = [
    {
        image: "assets/image.png",
        title: "Flightline Operations",
        category: "CABA MEDIA / 001"
    },
    {
        image: "assets/image2.png",
        title: "Aviation Photography",
        category: "CABA MEDIA / 002"
    },
    {
        image: "assets/image3.png",
        title: "Demonstration Operations",
        category: "CABA MEDIA / 003"
    },
    {
        image: "assets/image4.png",
        title: "Aircraft Collection",
        category: "CABA MEDIA / 004"
    }
];


/* =====================================================
   GENERATE PROFILE CARDS
   ===================================================== */

function createProfiles(profiles, containerId) {

    const container = document.getElementById(containerId);

    if (!container) {
        console.warn("Missing profile container:", containerId);
        return;
    }

    container.innerHTML = "";

    profiles.forEach(person => {

        const card = document.createElement("article");
        card.className = "profile-card";

        const index = document.createElement("span");
        index.className = "profile-index";
        index.textContent = person.number;

        const name = document.createElement("h3");
        name.className = "profile-name";

        name.textContent = person.callsign
            ? `${person.name} "${person.callsign}"`
            : person.name;

        const role = document.createElement("p");
        role.className = "profile-role";
        role.textContent = person.role;

        const description = document.createElement("p");
        description.className = "profile-description";
        description.textContent = person.description;

        card.append(index, name, role, description);

        if (person.status) {

            const status = document.createElement("span");
            status.className = "profile-status";
            status.textContent = person.status;

            card.appendChild(status);
        }

        container.appendChild(card);

    });

}


/* =====================================================
   GENERATE PARTNER CARDS
   ===================================================== */

function createPartners() {

    const container = document.getElementById("partner-grid");

    if (!container) {
        console.warn("Missing partner container.");
        return;
    }

    container.innerHTML = "";

    partners.forEach(partner => {

        const card = document.createElement("article");
        card.className = "partner-card";

        const number = document.createElement("span");
        number.className = "partner-number";
        number.textContent = `PARTNER / ${partner.number}`;

        const heading = document.createElement("h3");
        heading.textContent = partner.name;

        const description = document.createElement("p");
        description.textContent = partner.description;

        const link = document.createElement("a");
        link.className = "partner-link";
        link.href = partner.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "VISIT PARTNER DISCORD ↗";

        card.append(number, heading, description, link);

        container.appendChild(card);

    });

}


/* =====================================================
   GENERATE MEDIA GALLERY
   ===================================================== */

function createGallery() {

    const container = document.getElementById("media-grid");

    if (!container) {
        console.warn("Missing media gallery.");
        return;
    }

    container.innerHTML = "";

    gallery.forEach((photo, index) => {

        const card = document.createElement("article");
        card.className = "media-card";
        card.dataset.index = index;

        const imageWrap = document.createElement("div");
        imageWrap.className = "media-image-wrap";

        const image = document.createElement("img");
        image.src = photo.image;
        image.alt = photo.title;
        image.loading = "lazy";

        const caption = document.createElement("div");
        caption.className = "media-caption";

        const category = document.createElement("span");
        category.textContent = photo.category;

        const title = document.createElement("h3");
        title.textContent = photo.title;

        imageWrap.appendChild(image);
        caption.append(category, title);

        card.append(imageWrap, caption);

        card.addEventListener("click", () => {
            openLightbox(index);
        });

        container.appendChild(card);

    });

}


/* =====================================================
   LIGHTBOX
   ===================================================== */

let currentImage = 0;

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");


function openLightbox(index) {

    if (!lightbox) return;

    currentImage = index;

    updateLightbox();

    lightbox.classList.add("active");
    document.body.classList.add("no-scroll");

}


function updateLightbox() {

    const photo = gallery[currentImage];

    if (!photo) return;

    lightboxImage.src = photo.image;
    lightboxImage.alt = photo.title;

    lightboxCaption.textContent =
        `${photo.category} — ${photo.title}`;

}


function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("active");
    document.body.classList.remove("no-scroll");

    lightboxImage.src = "";

}


function nextImage() {

    currentImage++;

    if (currentImage >= gallery.length) {
        currentImage = 0;
    }

    updateLightbox();

}


function previousImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = gallery.length - 1;
    }

    updateLightbox();

}


/* LIGHTBOX BUTTONS */

const closeButton = document.getElementById("lightbox-close");
const nextButton = document.getElementById("lightbox-next");
const previousButton = document.getElementById("lightbox-prev");

if (closeButton) {
    closeButton.addEventListener("click", closeLightbox);
}

if (nextButton) {
    nextButton.addEventListener("click", nextImage);
}

if (previousButton) {
    previousButton.addEventListener("click", previousImage);
}

if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

}


/* KEYBOARD CONTROLS */

document.addEventListener("keydown", event => {

    if (!lightbox || !lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

});


/* =====================================================
   MOBILE NAVIGATION
   ===================================================== */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

}


/* =====================================================
   ACTIVE NAVIGATION
   ===================================================== */

function setupNavigation() {

    const navLinks = document.querySelectorAll("#navigation a");

    const sections = document.querySelectorAll("section[id]");

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            navLinks.forEach(link => {

                const isActive =
                    link.getAttribute("href") === `#${entry.target.id}`;

                link.classList.toggle("active", isActive);

            });

        });

    }, {
        rootMargin: "-25% 0px -65% 0px"
    });

    sections.forEach(section => {
        observer.observe(section);
    });

}


/* =====================================================
   INITIALIZE WEBSITE
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    createProfiles(owners, "owners-grid");

    createProfiles(support, "support-grid");

    createPartners();

    createGallery();

    setupNavigation();

    console.log("CABA website loaded successfully.");

});
