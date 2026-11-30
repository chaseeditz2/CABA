
/* =================================
   CABA WEBSITE — MAIN JAVASCRIPT
   ================================= */


/* =================================
   OWNERS / FLIGHT POSITIONS
   ================================= */

const owners = [
    {
        number: "01",
        name: "VACANT",
        role: "Flight Leader",
        description: "Leads the flight team and oversees demonstration operations.",
        status: "Position Open"
    },
    {
        number: "02",
        name: "SHREDER",
        callsign: "KITTY",
        role: "Right Wingman",
        description: "Maintains formation position and supports the flight leader."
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
        status: "Position Open"
    },
    {
        number: "08",
        name: "JGOLDENPIG",
        role: "Events Coordinator",
        description: "Helps organize events and coordinate demonstration activities."
    }
];


/* =================================
   SUPPORT TEAM
   ================================= */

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
        name: "JGOLDENPIG",
        role: "Public Affairs Official",
        description: "Represents CABA and communicates the team's work with the wider community."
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
        name: "CHASEUU",
        role: "Web Developer & Moderator",
        description: "Builds, maintains, and fixes the website while helping ensure members follow team rules."
    }
];


/* =================================
   PARTNERS
   ================================= */

const partners = [
    {
        name: "Combined Arms International Airshows",
        description: "International airshow organization and aviation event partner.",
        link: "https://discord.gg/kYbY3WF4Nb"
    },
    {
        name: "Combined Arms F-22 Raptor Demo Team",
        description: "F-22 Raptor demonstration team.",
        link: "https://discord.gg/c4MbKS56NT"
    },
    {
        name: "Combined Arms F-16 Viper Demo Team",
        description: "F-16 Viper demonstration team.",
        link: "https://discord.gg/ZbneWmQYfj"
    },
    {
        name: "Combined Arms F-35A Demo Team",
        description: "F-35A demonstration team.",
        link: "https://discord.gg/x7YBXVpTk"
    }
];


/* =================================
   CREATE OWNER AND SUPPORT CARDS
   ================================= */

function createProfiles(profiles, containerId) {
    const container = document.getElementById(containerId);

    if (!container) {
        console.warn(`Could not find profile container: ${containerId}`);
        return;
    }

    container.innerHTML = "";

    profiles.forEach(person => {
        const card = document.createElement("article");
        card.className = "profile-card";

        const displayName = person.callsign
            ? `${person.name} "${person.callsign}"`
            : person.name;

        const index = document.createElement("span");
        index.className = "profile-index";
        index.textContent = person.number;

        const heading = document.createElement("h3");
        heading.className = "profile-name";
        heading.textContent = displayName;

        const role = document.createElement("p");
        role.className = "profile-role";
        role.textContent = person.role;

        const description = document.createElement("p");
        description.className = "profile-description";
        description.textContent = person.description;

        card.append(index, heading, role, description);

        if (person.status) {
            const status = document.createElement("span");
            status.className = "profile-status";
            status.textContent = person.status;
            card.appendChild(status);
        }

        container.appendChild(card);
    });
}


/* =================================
   CREATE PARTNER CARDS
   ================================= */

function createPartners() {
    const container = document.getElementById("partner-grid");

    if (!container) {
        console.warn("Could not find partner container.");
        return;
    }

    container.innerHTML = "";

    partners.forEach(partner => {
        const card = document.createElement("article");
        card.className = "partner-card";

        const heading = document.createElement("h3");
        heading.textContent = partner.name;

        const description = document.createElement("p");
        description.textContent = partner.description;

        const link = document.createElement("a");
        link.href = partner.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "partner-link";
        link.textContent = "VISIT DISCORD →";

        card.append(heading, description, link);
        container.appendChild(card);
    });
}


/* =================================
   ACTIVE NAVIGATION
   ================================= */

function setupNavigation() {
    const navLinks = document.querySelectorAll(".navbar nav a");
    const sections = document.querySelectorAll("section[id]");

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );
                });
            }
        });
    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => observer.observe(section));
}


/* =================================
   INITIALIZE WEBSITE
   ================================= */

document.addEventListener("DOMContentLoaded", () => {
    createProfiles(owners, "owners-grid");
    createProfiles(support, "support-grid");
    createPartners();
    setupNavigation();

    console.log("CABA website initialized successfully.");
});
