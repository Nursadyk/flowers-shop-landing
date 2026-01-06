const cards = document.querySelectorAll(".card");
const dots = document.querySelectorAll("#indicators div");
const observerOptions = {
  root: document.querySelector("#scroll-container"),
  threshold: 0.6,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const index = entry.target.getAttribute("data-index");
      updateIndicators(index);
    }
  });
}, observerOptions);

cards.forEach((card) => observer.observe(card));

function updateIndicators(activeIndex) {
  dots.forEach((dot, idx) => {
    if (idx == activeIndex) {
      dot.classList.replace("w-2", "w-8");
      dot.classList.replace("bg-gray-300", "bg-green-200");
    } else {
      dot.classList.replace("w-8", "w-2");
      dot.classList.replace("bg-green-200", "bg-gray-300");
    }
  });
}
