document.addEventListener("DOMContentLoaded", () => {
  const content = document.getElementById("content");
  const navLinks = [...document.querySelectorAll("#navbar a[data-section]")];
  const sections = new Map(navLinks.map((link) => [link.dataset.section, link.textContent]));
  let currentSection = "";
  let requestNumber = 0;

  const moveToContent = (anchor, focus) => {
    const target = anchor ? document.getElementById(anchor) : content;
    if (!target) return;
    let parent = target;
    while (parent && parent !== content) {
      if (parent.tagName === "DETAILS") parent.open = true;
      parent = parent.parentElement;
    }
    if (anchor) target.scrollIntoView({ block: "start" });
    else window.scrollTo({ top: 0 });
    if (focus) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  };

  const loadSection = async (focus = false) => {
    let route;
    try {
      route = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      route = "home";
    }
    if (route === "content") {
      if (currentSection) {
        content.focus();
        return;
      }
      route = "home";
    }
    const [requestedSection, anchor] = route.split("/");
    const section = sections.has(requestedSection) ? requestedSection : "home";
    // Invalidate pending requests, including when returning to the current tab.
    const request = ++requestNumber;
    if (section === currentSection) {
      content.setAttribute("aria-busy", "false");
      moveToContent(anchor, focus);
      return;
    }
    content.setAttribute("aria-busy", "true");
    try {
      const response = await fetch("sections/" + section + ".html");
      if (!response.ok) throw new Error("Section unavailable");
      const html = await response.text();
      if (request !== requestNumber) return;
      content.innerHTML = html;
      currentSection = section;
      navLinks.forEach((link) => {
        if (link.dataset.section === section) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      document.title = section === "home" ? "Yuseop Sim" : sections.get(section) + " | Yuseop Sim";
      moveToContent(anchor, focus);
    } catch {
      if (request !== requestNumber) return;
      currentSection = "";
      content.innerHTML = '<section class="page-section"><h1>Unable to load this section</h1><p>Please reload the page, or <a href="documents/CV_Yuseop.pdf">download my CV</a>.</p></section>';
    } finally {
      if (request === requestNumber) content.setAttribute("aria-busy", "false");
    }
  };
  document.querySelector(".skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    content.focus();
  });
  window.addEventListener("hashchange", () => loadSection(true));
  loadSection();
});
