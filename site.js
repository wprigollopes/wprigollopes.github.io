// PT/EN toggle. Remembers choice; defaults to the browser language.
const saved = localStorage.getItem("lang");
const lang = saved || (navigator.language.startsWith("pt") ? "pt" : "en");
document.documentElement.dataset.lang = lang;
document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

// Show phrase number i from src's data-pt/data-en list in out (light bulb, potion)
function say(src, out, i) {
  const list = src.dataset[document.documentElement.dataset.lang].split("|");
  out.src = src;
  out.dataset.i = i;
  out.textContent = list[i % list.length];
}

// Restart a one-shot CSS animation class
function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

const ledColors = ["#ff3b3b", "#ff8c42", "#ffd23f", "#3bd16f", "#3bceac", "#3b8bff", "#7b5cff", "#ff5d8f"];
const rnd = () => Math.floor(Math.random() * 100);

document.addEventListener("click", (e) => {
  if (e.target.closest(".lang-btn")) {
    const next = document.documentElement.dataset.lang === "pt" ? "en" : "pt";
    localStorage.setItem("lang", next);
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next === "pt" ? "pt-BR" : "en";
    // re-translate phrases already on screen
    document.querySelectorAll("[data-i]").forEach((o) => o.src && say(o.src, o, +o.dataset.i));
  }
  const t = e.target.closest(".bulb, .toy");
  if (!t) return;
  if (t.matches(".bulb")) say(t, document.getElementById("idea"), rnd());
  if (t.matches(".gears")) t.classList.toggle("on");
  if (t.matches(".led-toy")) {
    const led = t.querySelector(".led");
    led.dataset.c = (+(led.dataset.c || 0) + 1) % ledColors.length;
    led.style.color = ledColors[led.dataset.c];
  }
  if (t.matches(".potion")) {
    say(t, t.querySelector(".out"), rnd());
    t.querySelector(".big").style.filter = `hue-rotate(${rnd() * 3.6}deg)`;
    replay(t, "boom");
  }
  if (t.matches(".volcano")) replay(t, "boom");
});
