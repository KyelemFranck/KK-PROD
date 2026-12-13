const projects = {
  "application-gestion": {
    category: "Application web",
    title: "Application de gestion",
    summary: "Une solution complète pour centraliser les données, suivre les activités et simplifier l'administration.",
    description: "Cette application a été conçue pour offrir une interface claire, des tableaux de bord utiles et une gestion efficace des informations. Elle améliore le suivi des opérations tout en restant accessible aux utilisateurs.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    tags: ["Application web", "Tableau de bord", "Administration"],
    videos: [
      { file: "application-gestion/1.mp4", title: "Présentation générale" },
      { file: "application-gestion/2.mp4", title: "Fonctionnalités principales" },
      { file: "application-gestion/3.mp4", title: "Résultat final" }
    ]
  },
  "solutions-entreprise": {
    category: "Site vitrine",
    title: "Solutions pour entreprise",
    summary: "Une présence numérique professionnelle destinée à présenter les services et convertir les visiteurs.",
    description: "Le projet présente l'activité d'une entreprise avec une navigation simple, des sections structurées et une identité moderne. L'expérience est pensée pour les mobiles comme pour les ordinateurs.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
    tags: ["Site responsive", "Présentation", "Contact"],
    videos: [
      { file: "solutions-entreprise/1.mp4", title: "Présentation générale" },
      { file: "solutions-entreprise/2.mp4", title: "Navigation du site" },
      { file: "solutions-entreprise/3.mp4", title: "Version responsive" }
    ]
  },
  "atelier-web": {
    category: "Formation",
    title: "Atelier développement web",
    summary: "Une formation pratique orientée projets pour apprendre HTML, CSS, JavaScript et les bases professionnelles.",
    description: "Les apprenants réalisent des exercices concrets et construisent progressivement des interfaces web. Chaque module combine explication, pratique, correction et suivi personnalisé.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85",
    tags: ["HTML", "CSS", "JavaScript", "Suivi"],
    videos: [
      { file: "atelier-web/1.mp4", title: "Cours pratique" },
      { file: "atelier-web/2.mp4", title: "Exercice avec les apprenants" },
      { file: "atelier-web/3.mp4", title: "Projet réalisé" }
    ]
  },
  "initiation-cybersecurite": {
    category: "Cybersécurité",
    title: "Initiation à la cybersécurité",
    summary: "Une initiation aux risques numériques, à la protection des données et aux bons réflexes de sécurité.",
    description: "Ce programme sensibilise aux menaces courantes, aux mots de passe, à la protection des appareils et aux pratiques responsables en ligne. Le contenu est accessible aux débutants.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=85",
    tags: ["Sécurité", "Sensibilisation", "Bonnes pratiques"],
    download: "Initiation SI 2025.pdf",
    videos: [
      { file: "initiation-cybersecurite/1.mp4", title: "Introduction à la cybersécurité" },
      { file: "initiation-cybersecurite/2.mp4", title: "Risques et bonnes pratiques" },
      { file: "initiation-cybersecurite/3.mp4", title: "Démonstration pratique" }
    ]
  }
};

const id = new URLSearchParams(window.location.search).get("id");
const project = projects[id] || projects["application-gestion"];

document.title = `${project.title} | KK Prod`;
document.getElementById("project-category").textContent = project.category;
document.getElementById("project-title").textContent = project.title;
document.getElementById("project-summary").textContent = project.summary;
document.getElementById("project-description").textContent = project.description;

const cover = document.getElementById("project-cover");
cover.src = project.image;
cover.alt = project.title;

const meta = document.getElementById("project-meta");
project.tags.forEach((tag) => {
  const item = document.createElement("span");
  item.textContent = tag;
  meta.appendChild(item);
});

if (project.download) {
  const download = document.createElement("a");
  download.className = "download-button";
  download.href = project.download;
  download.download = project.download;
  download.innerHTML = '<span class="download-icon">↓</span><span><strong>Télécharger le fichier</strong><small>Initiation SI 2025</small></span>';
  document.querySelector(".project-description").appendChild(download);
}

document.getElementById("project-year").textContent = new Date().getFullYear();

const videoGrid = document.getElementById("project-video-grid");
project.videos.forEach((item) => {
  const card = document.createElement("article");
  card.innerHTML = `
    <video controls preload="metadata">
      <source src="videos/${item.file}" type="video/mp4">
    </video>
    <h3>${item.title}</h3>
  `;
  card.querySelector("video").addEventListener("error", () => {
    card.classList.add("video-missing");
  });
  videoGrid.appendChild(card);
});
