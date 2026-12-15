// PT/EN toggle. Remembers choice; defaults to the browser language.
const saved = localStorage.getItem("lang");
const lang = saved || (navigator.language.startsWith("pt") ? "pt" : "en");
document.documentElement.dataset.lang = lang;
document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

// Light bulb easter egg: show idea number i in the current language
function showIdea(i) {
  const bulb = document.querySelector(".bulb");
  const ideas = bulb.dataset[document.documentElement.dataset.lang].split("|");
  const out = document.getElementById("idea");
  out.dataset.i = i;
  out.textContent = ideas[i % ideas.length];
}

document.addEventListener("click", (e) => {
  if (e.target.closest(".lang-btn")) {
    const next = document.documentElement.dataset.lang === "pt" ? "en" : "pt";
    localStorage.setItem("lang", next);
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next === "pt" ? "pt-BR" : "en";
    const out = document.getElementById("idea");
    if (out && out.dataset.i) showIdea(+out.dataset.i); // re-translate the shown idea
  }
  if (e.target.closest(".bulb")) showIdea(Math.floor(Math.random() * 100));
});
