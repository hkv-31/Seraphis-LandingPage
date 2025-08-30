const testimonials = [
  '"This platform changed my life!"',
  '"I feel more connected and supported."',
  '"The journalling tool is amazing!"',
  '"A safe space for everyone."'
];

let index = 0;
const textEl = document.getElementById("testimonial-text");
const btn = document.getElementById("next-testimonial");

btn.addEventListener("click", () => {
  index = (index + 1) % testimonials.length;
  textEl.textContent = testimonials[index];
});
