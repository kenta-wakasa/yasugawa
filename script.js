const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

const ACCESS_KEY = "yasugawa-site-access";
const SITE_PASSWORD = "yasugawa2026";
const loginGate = document.querySelector("#login-gate");
const loginForm = document.querySelector("#login-form");
const loginError = document.querySelector("#login-error");
const passwordInput = document.querySelector("#site-password");

const unlockSite = () => {
  if (!loginGate) {
    return;
  }

  loginGate.classList.remove("is-visible");
  loginGate.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
};

const lockSite = () => {
  if (!loginGate) {
    return;
  }

  loginGate.classList.add("is-visible");
  loginGate.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");

  window.setTimeout(() => {
    passwordInput?.focus();
  }, 50);
};

if (localStorage.getItem(ACCESS_KEY) === "granted") {
  unlockSite();
} else {
  lockSite();
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const value = passwordInput?.value ?? "";

    if (value === SITE_PASSWORD) {
      localStorage.setItem(ACCESS_KEY, "granted");
      if (loginError) {
        loginError.textContent = "";
      }
      loginForm.reset();
      unlockSite();
      return;
    }

    if (loginError) {
      loginError.textContent = "パスワードが違います。";
    }
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
