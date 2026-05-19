const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Gracias por tu mensaje. Pronto nos comunicaremos contigo.");
    contactForm.reset();
  });
}
