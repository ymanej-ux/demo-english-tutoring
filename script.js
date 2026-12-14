// Sinag English landing page: small helpers only.
// The page works without this file, except the booking form.

// 1. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Phone sticky button: hide it while the big hero button or the form is on screen
//    (two "Book" buttons on screen at once is noise)
const mobileCta = document.getElementById("mobile-cta");
const watched = [document.querySelector(".hero-actions"), document.getElementById("book")];

if ("IntersectionObserver" in window && mobileCta) {
  const visible = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    mobileCta.classList.toggle("is-hidden", visible.size > 0);
  });
  watched.forEach((el) => el && observer.observe(el));
}

// 3. Booking form: friendly checks, then a thank-you message.
//    DEMO: nothing is sent anywhere. For a real client, connect it to a form service
//    (for example Web3Forms, like the portfolio contact form).
const form = document.getElementById("book-form");
const status = document.getElementById("form-status");

const messages = {
  name: "Please write your name.",
  email: "Please write an email like name@example.com.",
  country: "Please choose where you live.",
  time: "Please choose a time.",
};

function showError(field, text) {
  const id = field.id + "-error";
  let msg = document.getElementById(id);
  if (!msg) {
    msg = document.createElement("p");
    msg.id = id;
    msg.className = "error-msg";
    field.after(msg);
  }
  msg.textContent = text;
  field.setAttribute("aria-invalid", "true");
  field.setAttribute("aria-describedby", id);
}

function clearError(field) {
  const msg = document.getElementById(field.id + "-error");
  if (msg) msg.remove();
  field.removeAttribute("aria-invalid");
  field.removeAttribute("aria-describedby");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";
  status.classList.remove("is-ok");

  let firstBad = null;
  [...form.elements].forEach((field) => {
    if (!field.name) return;
    clearError(field);
    if (!field.checkValidity()) {
      showError(field, messages[field.name]);
      if (!firstBad) firstBad = field;
    }
  });

  if (firstBad) {
    firstBad.focus();
    return;
  }

  const name = form.elements.name.value.trim().split(" ")[0];
  status.textContent = `Thank you, ${name}! We will email you within 24 hours with your teacher and class link. (Demo: no message was sent.)`;
  status.classList.add("is-ok");
  form.reset();
});

// Remove an error as soon as the visitor fixes it
form.addEventListener("input", (event) => {
  if (event.target.checkValidity()) clearError(event.target);
});
