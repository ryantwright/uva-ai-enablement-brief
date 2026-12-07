const filterBar = document.querySelector(".filter-bar");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const requests = [...document.querySelectorAll("[data-category]")];
const count = document.querySelector(".request-count");

function selectRequests(category) {
  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  });

  let visible = 0;
  for (const request of requests) {
    const show = category === "all" || request.dataset.category === category;
    request.hidden = !show;
    if (show) visible += 1;
  }
  count.textContent = visible === 1 ? "1 request" : `${visible} requests`;
}

function revealDestination(hash) {
  if (!hash) return;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  if (target.matches("[data-category]") && target.hidden) selectRequests("all");
  if (target instanceof HTMLDetailsElement) target.open = true;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => selectRequests(button.dataset.filter));
}

// Reveal an anchored request or track before the browser scrolls to it.
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link) revealDestination(link.hash);
});
window.addEventListener("hashchange", () => revealDestination(location.hash));

selectRequests("all");
filterBar.hidden = false;
revealDestination(location.hash);
