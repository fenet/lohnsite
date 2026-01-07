document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector("#mobile-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", (!expanded).toString());
    navLinks.classList.toggle("open", !expanded);
    toggle.classList.toggle("is-open", !expanded);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Handle inquiry form submission
  const inquiryForm = document.querySelector("#inquiry-form");
  const formMessage = document.querySelector("#form-message");

  if (inquiryForm && formMessage) {
    inquiryForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Get form data
      const formData = {
        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        phone: document.querySelector("#phone").value,
        company: document.querySelector("#company").value,
        message: document.querySelector("#message").value,
      };

      // Create mailto link with form data
      const recipient = "office@lohn-professionell.at";
      const subject = encodeURIComponent(`Neue Anfrage von ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nE-Mail: ${formData.email}\nTelefon: ${formData.phone}\nUnternehmen: ${formData.company || "Nicht angegeben"}\n\nNachricht:\n${formData.message}`
      );

      // Open default email client
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

      // Show success message
      formMessage.textContent = "Ihr E-Mail-Programm wird geöffnet. Bitte senden Sie die vorausgefüllte E-Mail ab.";
      formMessage.className = "form-message success";

      // Reset form after a delay
      setTimeout(() => {
        inquiryForm.reset();
        formMessage.className = "form-message";
      }, 5000);
    });
  }

  // Scroll animation observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = `fadeInUp 0.8s ease-out forwards`;
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe sections and elements for scroll animations
  document.querySelectorAll(".section").forEach((section) => {
    section.style.opacity = "0";
    observer.observe(section);
  });
});
