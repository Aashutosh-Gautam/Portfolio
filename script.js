/* Minimal vanilla JS: copy-email notice and current footer year */

(() => {
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("is-visible"));

    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      window.setTimeout(() => {
        toast.hidden = true;
      }, 160);
    }, 2000);
  };

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email;
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied");
      } catch {
        const helper = document.createElement("textarea");
        helper.value = email;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
        showToast("Email copied");
      }
    });
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const portrait = document.querySelector(".portrait-img");

  if (portrait && !reducedMotion) {
    portrait.style.opacity = "0";
    portrait.style.transition = "opacity 1800ms ease-out";
    requestAnimationFrame(() => {
      portrait.style.opacity = "1";
    });
  }

  const heroTitle = document.querySelector(".intro-title");
  if (heroTitle && !reducedMotion) {
    heroTitle.style.opacity = "0";
    heroTitle.style.transition = "opacity 600ms ease-out";
    requestAnimationFrame(() => {
      heroTitle.style.opacity = "1";
    });
  }

  const startCharacterTypewriter = (element, duration, startImmediately = false) => {
    if (!element) return;

    const text = element.textContent.trim();
    element.setAttribute("aria-label", text);
    element.style.minHeight = `${element.getBoundingClientRect().height}px`;

    const textSpan = document.createElement("span");
    const cursorSpan = document.createElement("span");
    cursorSpan.className = "typewriter-cursor";
    cursorSpan.setAttribute("aria-hidden", "true");
    cursorSpan.textContent = "|";

    element.replaceChildren(textSpan, cursorSpan);

    const characters = Array.from(text);
    const delayPerCharacter = duration / Math.max(characters.length, 1);
    let index = 0;

    const run = () => {
      const timer = window.setInterval(() => {
        textSpan.textContent += characters[index] || "";
        index += 1;

        if (index >= characters.length) {
          window.clearInterval(timer);
          cursorSpan.classList.add("is-finished");
        }
      }, delayPerCharacter);
    };

    if (startImmediately) {
      requestAnimationFrame(run);
    } else {
      run();
    }
  };

  if (!reducedMotion) {
    const heroParagraph = document.querySelector(".section-intro .body-copy");
    startCharacterTypewriter(heroParagraph, 900, true);
  }

  const sections = document.querySelectorAll(
    "main > section:not(.section-intro)"
  );

  if (reducedMotion) {
    sections.forEach((section) => {
      section.querySelector(":scope > .section-block")?.classList.add("is-visible");
    });
  } else {
    sections.forEach((section) => {
      section.querySelector(":scope > .section-block")?.classList.add("reveal");
    });

    sections.forEach((section) => {
      section.querySelectorAll("h2, h3").forEach((heading) => {
        heading.style.opacity = "0";
        heading.style.transition = "opacity 600ms ease-out";
      });
    });

    const sectionObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.querySelector(":scope > .section-block")?.classList.add("is-visible");

        entry.target.querySelectorAll("h2, h3").forEach((heading) => {
          heading.style.opacity = "1";
        });

        entry.target.querySelectorAll("p").forEach((paragraph) => {
          startCharacterTypewriter(paragraph, 900);
        });

        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -40px" });

    sections.forEach((section) => sectionObserver.observe(section));
  }

})();
