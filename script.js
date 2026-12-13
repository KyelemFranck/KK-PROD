const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const filterButtons = document.querySelectorAll(".project-filters button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    projectCards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const modal = document.querySelector(".video-modal");
const iframe = modal ? modal.querySelector("iframe") : null;
const videoPlay = document.querySelector(".video-play");
const videoClose = modal ? modal.querySelector(".video-close") : null;

if (videoPlay) {
  videoPlay.addEventListener("click", () => {
    iframe.src = videoPlay.dataset.video + "?autoplay=1";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    videoClose.focus();
  });
}

function closeVideo() {
  if (modal) modal.hidden = true;
  if (iframe) iframe.src = "";
  document.body.style.overflow = "";
  if (videoPlay) videoPlay.focus();
}

if (videoClose) videoClose.addEventListener("click", closeVideo);
if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeVideo();
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) closeVideo();
  if (event.key === "Escape" && certificationModal && !certificationModal.hidden) closeCertificationModal();
});

document.getElementById("year").textContent = new Date().getFullYear();

const whatsappForm = document.getElementById("whatsapp-form");
whatsappForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(whatsappForm);
  const message = [
    "Bonjour KK Prod,",
    "",
    `Nom : ${data.get("name")}`,
    `Téléphone : ${data.get("phone") || "Non renseigné"}`,
    `Objet : ${data.get("subject")}`,
    `Message : ${data.get("message")}`
  ].join("\n");

  window.open(`https://wa.me/22604968824?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

const certificationModal = document.querySelector(".certification-modal");
const certificationModalImage = certificationModal?.querySelector("img");
const certificationClose = certificationModal?.querySelector(".certification-close");

document.querySelectorAll(".certification-image").forEach((button) => {
  button.addEventListener("click", () => {
    certificationModalImage.src = button.dataset.certification;
    certificationModalImage.alt = button.querySelector("img").alt;
    if (certificationModal) certificationModal.hidden = false;
    document.body.style.overflow = "hidden";
    certificationClose.focus();
  });
});

function closeCertificationModal() {
  if (certificationModal) certificationModal.hidden = true;
  if (certificationModalImage) certificationModalImage.src = "";
  document.body.style.overflow = "";
}

if (certificationClose) certificationClose.addEventListener("click", closeCertificationModal);
if (certificationModal) {
  certificationModal.addEventListener("click", (event) => {
    if (event.target === certificationModal) closeCertificationModal();
  });
}

document.querySelectorAll(".project-card[data-project]").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a, button")) return;
    window.open(`project.html?id=${encodeURIComponent(card.dataset.project)}`, "_blank", "noopener");
  });
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "link");
  card.setAttribute("aria-label", `Voir les détails du projet ${card.querySelector("h3").textContent}`);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      window.open(`project.html?id=${encodeURIComponent(card.dataset.project)}`, "_blank", "noopener");
    }
  });
});
