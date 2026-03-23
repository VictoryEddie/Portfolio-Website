// for form collection and whatsapp sending
let submit = document.getElementById("submit-btn");
submit.onclick = function whatsapp(e) {
  e.preventDefault();

  let firstName = document.getElementById("first-name").value;
  let email = document.getElementById("email").value;
  let subject = document.getElementById("subject").value;
  let message = document.getElementById("message").value;

  const message1 = `Hello Victory\n I am ${firstName}, \n I want to talk about: ${subject} in detail\n More information provided on the subject: ${message} you can reach out to me via Email ${email}.`;
  const encodedMessage = encodeURIComponent(message1);

  // Replace this with your correct WhatsApp number (country code, no + or 00)
  const phoneNumber1 = "2349130635266";

  const url = `https://wa.me/${phoneNumber1}?text=${encodedMessage}`;
  window.open(url, "_parent");
};

// for text animation

document.addEventListener("DOMContentLoaded", function () {
  const typedElement = document.querySelector(".typed");
  if (typedElement) {
    const items = typedElement.getAttribute("data-typed-items").split(",");
    new Typed(".typed", {
      strings: items.map((s) => s.trim()),
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000,
      loop: true,
    });
  }

  // Portfolio filtering
  const filterButtons = document.querySelectorAll("#portfolio-filters button");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Remove active ID from all buttons
      filterButtons.forEach(btn => btn.removeAttribute("id"));
      // Add active ID to clicked button
      button.id = "active";

      const filter = button.getAttribute("data-filter");

      portfolioItems.forEach(item => {
        if (filter === "all" || item.getAttribute("data-category") === filter) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
});
