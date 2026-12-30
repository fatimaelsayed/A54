document.addEventListener("DOMContentLoaded", () => {
  const fills = document.querySelectorAll(".fill");
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const percent = fill.getAttribute("data-percent");
        fill.style.width = percent + "%";
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });
  fills.forEach(fill => observer.observe(fill));

  const animateElements = document.querySelectorAll(".about-grid, .level-container");
  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  animateElements.forEach(el => {
    el.classList.add("pre-fade");
    scrollObserver.observe(el);
  });
});
window.addEventListener('load', function() {
   document.getElementById('preloader').style.display = 'none';
});

// Heading letter wave
document.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector(".title");
  const lines = title.querySelectorAll(":scope > span");

  // Screen readers get the whole phrase, not single letters
  title.setAttribute("aria-label", [...lines].map(l => l.textContent.trim()).join(" "));

  let index = 0;
  lines.forEach(line => {
    const words = line.textContent.trim().split(/\s+/);
    line.textContent = "";
    line.setAttribute("aria-hidden", "true");

    words.forEach((word, w) => {
      // Each word stays in one piece so it never breaks mid-word
      const wordEl = document.createElement("span");
      wordEl.className = "word";

      [...word].forEach(letter => {
        const char = document.createElement("span");
        char.className = "char";
        char.textContent = letter;
        char.style.setProperty("--i", index++);
        wordEl.appendChild(char);
      });

      if (w > 0) line.append(" ");
      line.appendChild(wordEl);
    });
  });

  // Start after the preloader is gone, so the wave is actually seen
  const startWave = () => title.classList.add("wave");
  if (document.readyState === "complete") startWave();
  else window.addEventListener("load", startWave);
});