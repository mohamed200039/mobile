document.addEventListener("DOMContentLoaded", function () {
  const slides = ["images/slider/mobile1.png", "images/slider/mobile2.png"];
  let currentSlide = 0;
  const showcaseImg = document.getElementById("showcaseImg");
  const dots = document.querySelectorAll(".slider-dot");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  function updateSlide() {
    showcaseImg.src = slides[currentSlide];
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });
  }

  prevBtn.addEventListener("click", function () {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide();
  });

  nextBtn.addEventListener("click", function () {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", function () {
      currentSlide = index;
      updateSlide();
    });
  });
});
