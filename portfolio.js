const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNavigation.classList.toggle("is-open", !isExpanded);
});

siteNavigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNavigation.classList.remove("is-open");
  }
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const filterStatus = document.querySelector("#filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const isVisible = filter === "all" || card.dataset.category.split(" ").includes(filter);
      card.hidden = !isVisible;
      visibleCount += Number(isVisible);
    });

    filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "activity" : "activities"}`;
  });
});

const projectDialog = document.querySelector(".project-dialog");
const projectFrame = projectDialog.querySelector("iframe");
const dialogTitle = projectDialog.querySelector("#dialog-title");
const openActivityLink = projectDialog.querySelector(".dialog-bottom a");

document.querySelectorAll(".project-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    dialogTitle.textContent = link.dataset.title;
    projectFrame.title = `${link.dataset.title} original project preview`;
    projectFrame.src = link.href;
    openActivityLink.href = link.href;
    projectDialog.showModal();
  });
});

projectDialog.querySelector(".dialog-close").addEventListener("click", () => {
  projectDialog.close();
});

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) {
    projectDialog.close();
  }
});

projectDialog.addEventListener("close", () => {
  projectFrame.src = "about:blank";
});
