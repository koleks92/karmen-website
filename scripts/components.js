async function loadComponents() {
  try {
    // Create slots from the document
    const slots = document.querySelectorAll("[data-component]");
    // Get the components
    await Promise.all(
      [...slots].map(async (el) => {
        const res = await fetch(el.dataset.component);
        // Insert components
        el.outerHTML = await res.text();
      }),
    );

    setCurrentLink();
  } finally {
    // Show the page after loading
    document.body.style.visibility = "visible";
  }
}

// Set active link
function setCurrentLink() {
  // Get the path
  const current = location.pathname.split("/").pop() || "index.html";

  // Search for the links
  document.querySelectorAll("#navbar a").forEach((link) => {
    // If current path matches the link set the class
    if (link.getAttribute("href") === current) {
      link.closest(".navbar__link")?.classList.add("navbar__link--current");
      link.setAttribute("aria-current", "page");
    }
  });

  // Search for the links
  document.querySelectorAll("#footer__navbar a").forEach((link) => {
    // If current path matches the link set the class
    if (link.getAttribute("href") === current) {
      link.closest(".footer__navbar__link")?.classList.add("footer__navbar__link--current");
      link.setAttribute("aria-current", "page");
    }
  });
}

loadComponents();
