const params = new URLSearchParams(window.location.search);
const projectId = params.get("project");

fetch("data/projects.json")
  .then(res => res.json())
  .then(data => {
    const project = data.projects.find(p => p.id === projectId);
    if (!project) return;

    // HERO
    document.getElementById("projectHero").innerHTML = `
      <div class="project-hero-text">
        <h1>${project.title}</h1>
        <p>${project.description}</p>
      </div>
    `;

    // OVERVIEW
    document.getElementById("projectOverview").innerHTML = `
      <div class="overview-grid">
        <div>
          <h2>Project Overview</h2>
          <p>${project.description}</p>
        </div>
        <div class="overview-stats">
          <div><strong>Layout</strong><span>${project.layout}</span></div>
          <div><strong>Finish</strong><span>${project.finishes}</span></div>
        </div>
      </div>
    `;

    // 2D IMAGES
    const gallery2D = document.getElementById("gallery2D");
    project.images["2d"].forEach(img => {
      gallery2D.innerHTML += `
        <img src="assets/projects/${project.id}/${img}">
      `;
    });

    // 3D IMAGES
    const gallery3D = document.getElementById("gallery3D");
    project.images["3d"].forEach(img => {
      gallery3D.innerHTML += `
        <img src="assets/projects/${project.id}/${img}">
      `;
    });
  });
