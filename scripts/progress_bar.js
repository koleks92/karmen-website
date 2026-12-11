const progressBars = document.querySelectorAll(".progress__bar__percent");

progressBars.forEach((p) => {
  const percent = p.querySelector("p").textContent;
  p.style.width = percent;
});
