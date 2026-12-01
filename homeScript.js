document.addEventListener("mousemove", (e) => {
    document.body.style.setProperty("--x", e.clientX + "px");
    document.body.style.setProperty("--y", e.clientY + "px");
  });

  const themeBtn = document.querySelector(".theme-btn");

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

const guitarLink = document.getElementById("guitarLink");
const guitarBox = document.getElementById("guitarBox");

guitarLink.addEventListener("click", (e) => {
  e.preventDefault();
  guitarBox.classList.toggle("emerge");
});

document.addEventListener("click", (e) => {
  if (
    guitarBox.classList.contains("emerge") &&
    !guitarBox.contains(e.target) &&
    e.target !== guitarLink &&
    e.target !== themeBtn &&
    !e.target.closest(".langSelector")
  ) {
    guitarBox.classList.remove("emerge");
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
    guitarText: `A Guitar Minigame: <br> description <br> <a class="projectLink" href="guitar-minigame.php">Guitar Minigame</a>`
  },
  it: {
    themeBtn: "Cambia Tema",
    heroTitle: "Benvenuto nel mio Portfolio",
    contactLink: "Contatti",
    aboutLink: "Chi Sono",
    aboutText: "Sto ancora imparando le basi dello sviluppo web, un passo alla volta. Sono un programmatore alle prime armi e sto costruendo questo portfolio da zero per fare esperimenti e accrescere le mie competenze.",
    platinumText: `A Platinum Tracker: <br> descrizione <br> <a class="projectLink" href="platinum-tracker.php">Platinum Tracker</a>`,
    barText: `A Bar Minigame: <br> descrizione <br> <a class="projectLink" href="bar-minigame.php">Bar Minigame</a>`,
    guitarText: `A Guitar Minigame: <br> descrizione <br> <a class="projectLink" href="guitar-minigame.php">Guitar Minigame</a>`
  },
  fr: {
    themeBtn: "Changer de Thème",
    heroTitle: "Bienvenue sur mon Portfolio",
    contactLink: "Contacts",
    aboutLink: "À Propos",
    aboutText: "J’apprends encore les ficelles du développement web, étape par étape. En tant que développeur débutant, je conçois ce portfolio de toutes pièces pour expérimenter et développer mes compétences.",
    platinumText: `A Platinum Tracker: <br> description <br> <a class="projectLink" href="platinum-tracker.php">Platinum Tracker</a>`,
    barText: `A Bar Minigame: <br> description <br> <a class="projectLink" href="bar-minigame.php">Bar Minigame</a>`,
    guitarText: `A Guitar Minigame: <br> description <br> <a class="projectLink" href="guitar-minigame.php">Guitar Minigame</a>`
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