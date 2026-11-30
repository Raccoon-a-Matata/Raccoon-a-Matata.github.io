
let projects = [];

// ----------------------------------------
// LOAD PROJECT DATA
// ----------------------------------------

fetch("projecten.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Could not find projecten.json");
        }
        return response.json();
    })
    .then(data => {
        projects = data;

        // Homepage
        if (document.getElementById("projectGrid")) {
            loadProjects();
        }

        // Individual project page
        if (document.getElementById("project-title")) {
            loadProject();
        }
    })
    .catch(error => {
        console.error("Could not load projects:", error);
    });


// ----------------------------------------
// HOME PAGE
// ----------------------------------------

function loadProjects() {

    const container = document.getElementById("projectGrid");

    container.innerHTML = "";

    projects.forEach(project => {

        const card = document.createElement("a");

        card.classList.add("project-card");

        // Link to individual project page
        card.href = `project.html?id=${encodeURIComponent(project.id)}`;

        // Image container
        const imageContainer = document.createElement("div");
        imageContainer.classList.add("project-image");

        const image = document.createElement("img");
        image.src = project.poster;
        image.alt = project.title;
        image.loading = "lazy";

        imageContainer.appendChild(image);

        // Project information
        const info = document.createElement("div");
        info.classList.add("project-info");

        const text = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = project.title;

        const category = document.createElement("p");
        category.textContent = `${project.year} — ${project.type}`;

        text.appendChild(title);
        text.appendChild(category);

        const arrow = document.createElement("span");
        arrow.classList.add("project-arrow");
        arrow.textContent = "↗";

        info.appendChild(text);
        info.appendChild(arrow);

        // Put everything together
        card.appendChild(imageContainer);
        card.appendChild(info);

        container.appendChild(card);

    });

}


// ----------------------------------------
// INDIVIDUAL PROJECT PAGE
// ----------------------------------------

function loadProject() {

    // Get project ID from URL

    const params = new URLSearchParams(
        window.location.search
    );

    const projectID = params.get("id");


    // Find matching project

    const project = projects.find(
        item => String(item.id) === projectID
    );


    // Project does not exist

    if (!project) {

        document.querySelector("main").innerHTML = `
            <h1>Project not found</h1>
            <p>
                <a href="index.html">
                    Return to portfolio
                </a>
            </p>
        `;

        return;
    }


    // Update browser title

    document.title = `${project.title} — Elia Mitalas`;


    // Basic information

    document.getElementById("project-title").textContent =
        project.title;

    document.getElementById("project-year").textContent =
        project.year;

    document.getElementById("project-type").textContent =
        project.type;

    document.getElementById("project-description").textContent =
        project.description;


    // Video

    const video = document.getElementById("project-video");

    video.src = project.video;


    // ----------------------------------------
    // CREDITS
    // ----------------------------------------

    const creditsContainer =
        document.getElementById("project-credits");

    creditsContainer.innerHTML = "";


    // Helper function for credits and cast

function addCredit(person) {

    // Check if this entry is a spacer
    if (person.type === "spacer") {

        const spacer = document.createElement("div");
        spacer.classList.add("credit-spacer");

        creditsContainer.appendChild(spacer);

        return;
    }

    const credit = document.createElement("div");
    credit.classList.add("credit");

    const role = document.createElement("span");
    role.textContent = person.role;

    const name = document.createElement("strong");
    name.textContent = person.name;

    credit.appendChild(role);
    credit.appendChild(name);

    creditsContainer.appendChild(credit);
}


// ----------------------------------------
// CAST FIRST
// ----------------------------------------

if (project.cast && project.cast.length > 0) {

    const castTitle = document.createElement("h3");
    castTitle.textContent = "Cast";

    creditsContainer.appendChild(castTitle);

    project.cast.forEach(person => {
        addCredit(person);
    });

}


// ----------------------------------------
// CREW SECOND
// ----------------------------------------

if (project.credits && project.credits.length > 0) {

    const crewTitle = document.createElement("h3");
    crewTitle.textContent = "Crew";

    creditsContainer.appendChild(crewTitle);

    project.credits.forEach(person => {
        addCredit(person);
    });

}


    // ----------------------------------------
    // STILLS
    // ----------------------------------------

    const stillsContainer =
        document.getElementById("project-stills");

    stillsContainer.innerHTML = "";

    (project.stills || []).forEach(still => {

        const image = document.createElement("img");

        image.src = still;
        image.alt = project.title;
        image.loading = "lazy";

        stillsContainer.appendChild(image);

    });

}
