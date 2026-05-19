const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector("button[type=submit]");
    btn.textContent = "¡Mensaje enviado!";
    btn.disabled = true;
    setTimeout(() => {
      contactForm.reset();
      btn.textContent = "Enviar mensaje";
      btn.disabled = false;
    }, 3000);
  });
}
