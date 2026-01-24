const params = new URLSearchParams(window.location.search);
const projectId = params.get("project");

fetch("data/projects.json")
  .then(res => res.json())
  .then(data => {
    const project = data.projects.find(p => p.id === projectId);
    if (!project) {
      console.error("Project not found");
      return;
    }

    /* ================= HERO ================= */

    const hero = document.getElementById("projectHero");
    hero.style.background = `
      linear-gradient(180deg, rgba(245,245,245,0.9), #ffffff),
      url("assets/projects/${project.id}/${project.images.hero}") center / cover no-repeat
    `;

    hero.innerHTML = `
      <div class="project-hero-text">
        <h1>${project.title}</h1>
        <p>${project.description}</p>
      </div>
    `;

    /* ================= SUMMARY ================= */

    document.getElementById("summaryCategory").textContent = project.category;
    document.getElementById("summaryLayout").textContent = project.layout;
    document.getElementById("summarySoftware").textContent = project.software.join(", ");
    document.getElementById("summaryDeliverables").textContent =
      project.deliverables.join(" + ");

    /* ================= OVERVIEW ================= */

    document.getElementById("projectOverview").innerHTML = `
      <div class="overview-grid">
        <div>
          <h2>Project Overview</h2>
          <p>${project.description}</p>
        </div>
        <div class="overview-stats">
          <div>
            <strong>Layout</strong>
            <span>${project.layout}</span>
          </div>
          <div>
            <strong>Finishes</strong>
            <span>${project.finishes}</span>
          </div>
        </div>
      </div>
    `;

    /* ================= GALLERIES ================= */

    const gallery2D = document.getElementById("gallery2D");
    const gallery3D = document.getElementById("gallery3D");

    gallery2D.innerHTML = "";
    gallery3D.innerHTML = "";

    project.images["2d"].forEach(img => {
      const image = document.createElement("img");
      image.src = `assets/projects/${project.id}/${img}`;
      image.alt = `${project.title} 2D Drawing`;
      gallery2D.appendChild(image);
    });

    project.images["3d"].forEach(img => {
      const image = document.createElement("img");
      image.src = `assets/projects/${project.id}/${img}`;
      image.alt = `${project.title} 3D Visualization`;
      gallery3D.appendChild(image);
    });
  })
  .catch(err => {
    console.error("Failed to load projects.json", err);
  });
