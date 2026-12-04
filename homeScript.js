document.addEventListener("mousemove", (e) => {
    document.body.style.setProperty("--x", e.clientX + "px");
    document.body.style.setProperty("--y", e.clientY + "px");
  });

  const themeBtn = document.querySelector(".themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("theme-2");
});

const aboutLink = document.getElementById("aboutLink");
const aboutBox = document.getElementById("aboutBox");
const displacement = document.getElementById("displacement");

aboutLink.addEventListener("click", (e) => {
  e.preventDefault();
  aboutBox.classList.toggle("emerge");
});

document.addEventListener("click", (e) => {
  if (
    aboutBox.classList.contains("emerge") &&
    !aboutBox.contains(e.target) &&
    e.target !== aboutLink &&
    e.target !== themeBtn &&
    !e.target.closest(".langSelector")
  ) {
    aboutBox.classList.remove("emerge");
  }
});

const contactLink = document.getElementById("contactLink");
const contactBox = document.getElementById("contactBox");

contactLink.addEventListener("click", (e) => {
  e.preventDefault();
  contactBox.classList.toggle("emerge");
});

document.addEventListener("click", (e) => {
  if (
    contactBox.classList.contains("emerge") &&
    !contactBox.contains(e.target) &&
    e.target !== contactLink &&
    e.target !== themeBtn &&
    !e.target.closest(".langSelector")
  ) {
    contactBox.classList.remove("emerge");
  }
});

const platinumLink = document.getElementById("platinumLink");
const platinumBox = document.getElementById("platinumBox");

platinumLink.addEventListener("click", (e) => {
  e.preventDefault();
  platinumBox.classList.toggle("emerge");
});

document.addEventListener("click", (e) => {
  if (
    platinumBox.classList.contains("emerge") &&
    !platinumBox.contains(e.target) &&
    e.target !== platinumLink &&
    e.target !== themeBtn &&
    !e.target.closest(".langSelector")
  ) {
    platinumBox.classList.remove("emerge");
  }
});

const barLink = document.getElementById("barLink");
const barBox = document.getElementById("barBox");

barLink.addEventListener("click", (e) => {
  e.preventDefault();
  barBox.classList.toggle("emerge");
});

document.addEventListener("click", (e) => {
  if (
    barBox.classList.contains("emerge") &&
    !barBox.contains(e.target) &&
    e.target !== barLink &&
    e.target !== themeBtn &&
    !e.target.closest(".langSelector")
  ) {
    barBox.classList.remove("emerge");
  }
});

const combatLink = document.getElementById("combatLink");
const combatBox = document.getElementById("combatBox");

combatLink.addEventListener("click", (e) => {
  e.preventDefault();
  combatBox.classList.toggle("emerge");
});

document.addEventListener("click", (e) => {
  if (
    combatBox.classList.contains("emerge") &&
    !combatBox.contains(e.target) &&
    e.target !== combatLink &&
    e.target !== themeBtn &&
    !e.target.closest(".langSelector")
  ) {
    combatBox.classList.remove("emerge");
  }
});

const translations = {
  en: {
    themeBtn: "Change Theme",
    heroTitle: "Welcome to my Portfolio",
    contactLink: "Contacts",
    aboutLink: "About Me",
    aboutText: "Still learning the ropes of web development, one wave at a time. I’m a beginner coder building this portfolio from scratch to experiment and grow my skills.",
    platinumText: `A Platinum Tracker: <br> description <br> <a class="projectLink" href="platinum-tracker.php">Platinum Tracker</a>`,
    barText: `A Bar Minigame: <br> description <br> <a class="projectLink" href="bar-minigame.php">Bar Minigame</a>`,
    combatText: `<span style="color:white;font-weight: bold;text-decoration: underline;">WWE Heroes:</span> <br> WWE Heroes is a wrestling-inspired web application developed in PHP. The project dynamically handles the creation of custom fighters categorized by class (Powerhouse, Cruiserweight, Technician, Brawler) as well as the selection of preset characters, showcasing game logic, form handling, and server-side data manipulation.
 <br> <a class="projectLink" href="https://samuel-jeucombat.prepa.garage404.com/index.php">Play WWE Heroes!</a>`
  },
  it: {
    themeBtn: "Cambia Tema",
    heroTitle: "Benvenuto nel mio Portfolio",
    contactLink: "Contatti",
    aboutLink: "Chi Sono",
    aboutText: "Sto ancora imparando le basi dello sviluppo web, un passo alla volta. Sono un programmatore alle prime armi e sto costruendo questo portfolio da zero per fare esperimenti e accrescere le mie competenze.",
    platinumText: `A Platinum Tracker: <br> descrizione <br> <a class="projectLink" href="platinum-tracker.php">Platinum Tracker</a>`,
    barText: `A Bar Minigame: <br> description <br> <a class="projectLink" href="bar-minigame.php">Bar Minigame</a>`,
    combatText: `<span style="color:white;font-weight: bold;text-decoration: underline;">WWE Heroes:</span> <br> WWE Heroes è una web application sviluppata in PHP ispirata al wrestling. Il progetto gestisce dinamicamente la creazione di lottatori personalizzati suddivisi per classi (Powerhouse, Cruiserweight, Technician, Brawler) e la selezione di personaggi predefiniti, mettendo in pratica logiche di gioco, gestione dei form e manipolazione dei dati lato server.
 <br> <a class="projectLink" href="https://samuel-jeucombat.prepa.garage404.com/index.php">Gioca a WWE Heroes!</a>`
  },
  fr: {
    themeBtn: "Changer de Thème",
    heroTitle: "Bienvenue sur mon Portfolio",
    contactLink: "Contacts",
    aboutLink: "À Propos",
    aboutText: "J’apprends encore les ficelles du développement web, étape par étape. En tant que développeur débutant, je conçois ce portfolio de toutes pièces pour expérimenter et développer mes compétences.",
    platinumText: `A Platinum Tracker: <br> description <br> <a class="projectLink" href="platinum-tracker.php">Platinum Tracker</a>`,
    barText: `A Bar Minigame: <br> description <br> <a class="projectLink" href="bar-minigame.php">Bar Minigame</a>`,
    combatText: `<span style="color:white;font-weight: bold;text-decoration: underline;">WWE Heroes:</span> <br> WWE Heroes est une application web développée en PHP et inspirée de l'univers du catch. Le projet gère dynamiquement la création de combattants personnalisés répartis par classes (Powerhouse, Cruiserweight, Technician, Brawler) ainsi que la sélection de personnages prédéfinis, mettant en pratique la logique de jeu, la gestion des formulaires et la manipulation de données côté serveur.
 <br> <a class="projectLink" href="https://samuel-jeucombat.prepa.garage404.com/index.php">Jouez à WWE Heroes!</a>`
  }
};

const langButtons = document.querySelectorAll(".lang-btn");

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedLang = btn.getAttribute("data-lang");

    langButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[selectedLang][key]) {
        el.innerHTML = translations[selectedLang][key];
      }
    });
  });
});