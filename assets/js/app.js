const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

const typingText = document.getElementById("typing-text");
const text = "Welcome to Meridian Media!";
let index = 0;

function typeHeroText() {
  if (index < text.length) {
    typingText.textContent += text.charAt(index);
    index++;
    setTimeout(typeHeroText, 80);
  }
}

window.addEventListener("load", typeHeroText);


const counters = document.querySelectorAll(".counter");

const startCounters = () => {
  counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    let count = 0;
    const speed = target / 80;

    const updateCounter = () => {
      count += speed;

      if (count < target) {
        counter.textContent = Math.ceil(count);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };

    updateCounter();
  });
};

const statsSection = document.querySelector(".stats-section");

const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    startCounters();
    statsObserver.disconnect();
  }
}, {
  threshold: 0.4
});

statsObserver.observe(statsSection);

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

const contactForm = document.querySelector(".contact-form");
const formMessage = document.querySelector(".form-message");

contactForm.addEventListener("submit", function (e) {

  e.preventDefault();

  if (contactForm.checkValidity()) {

    formMessage.textContent = "Message sent successfully!";
    formMessage.classList.add("show");

    contactForm.reset();

    setTimeout(() => {
      formMessage.classList.remove("show");
    }, 4000);

  }

});