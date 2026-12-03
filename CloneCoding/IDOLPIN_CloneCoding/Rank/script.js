const tabs = document.querySelectorAll(".view-switch .tab");
const views = document.querySelectorAll(".view");
tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabs.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    views.forEach((v) => v.classList.remove("show"));
    const target = document.querySelector(btn.dataset.target);
    if (target) target.classList.add("show");
  });
});
