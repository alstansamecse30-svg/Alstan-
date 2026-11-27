const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navigationLinks = document.querySelectorAll(".nav-link, .nav-cta");
const joinForm = document.querySelector("#join-form");
const formStatus = document.querySelector("#form-status");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

joinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.classList.remove("error");

  const fields = [...joinForm.querySelectorAll("input, select")];
  fields.forEach((field) => {
    field.setAttribute("aria-invalid", String(!field.validity.valid));
  });

  if (!joinForm.checkValidity()) {
    formStatus.textContent = "Please complete each field with a valid name and email.";
    formStatus.classList.add("error");
    joinForm.querySelector(":invalid").focus();
    return;
  }

  formStatus.textContent = "You’re on the list! This demo form doesn’t send your details yet.";
});

joinForm.querySelectorAll("input, select").forEach((field) => {
  field.addEventListener("input", () => {
    if (field.validity.valid) {
      field.removeAttribute("aria-invalid");
      if (joinForm.checkValidity()) {
        formStatus.textContent = "";
        formStatus.classList.remove("error");
      }
    }
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
