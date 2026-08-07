// Replace this with the APS-restricted Google Form URL when it is ready.
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSd4Ut4wM8blrZZm1QQnlNrJS9ax4Fm2Szbr2bBJ-mCIQsjM1g/viewform?usp=publish-editor";

const formLinks = document.querySelectorAll("[data-form-link]");
const formStatus = document.querySelector("[data-form-status]");

if (GOOGLE_FORM_URL) {
  formLinks.forEach((link) => {
    link.href = GOOGLE_FORM_URL;
    link.textContent = "Open the Student Voice Form";
    link.removeAttribute("aria-disabled");
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });
  if (formStatus) {
    formStatus.textContent = "Use your APS account to submit the form.";
  }
} else {
  formLinks.forEach((link) => {
    link.href = "#form";
    link.setAttribute("aria-disabled", "true");
  });
}
