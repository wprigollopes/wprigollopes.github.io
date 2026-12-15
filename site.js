// PT/EN toggle. Remembers choice; defaults to the browser language.
const saved = localStorage.getItem("lang");
const lang = saved || (navigator.language.startsWith("pt") ? "pt" : "en");
document.documentElement.dataset.lang = lang;
document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

document.addEventListener("click", (e) => {
  if (e.target.closest(".lang-btn")) {
    const next = document.documentElement.dataset.lang === "pt" ? "en" : "pt";
    localStorage.setItem("lang", next);
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next === "pt" ? "pt-BR" : "en";
  }
  // Easter egg: click the light bulb for a random idea
  const bulb = e.target.closest(".bulb");
  if (bulb) {
    const ideas = bulb.dataset[document.documentElement.dataset.lang].split("|");
    document.getElementById("idea").textContent = ideas[Math.floor(Math.random() * ideas.length)];
  }
});
