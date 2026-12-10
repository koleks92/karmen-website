// Gallery scripts
const image = document.querySelector("#product__image");

const leftButton = document.querySelector("#left__button");
const rightButton = document.querySelector("#right__button");

const buttons = document.querySelectorAll(".buttons");

let index = 1;

// Set image function
const setImage = () => {
  image.setAttribute(
    "src",
    image.getAttribute("src").slice(0, -5) + index + ".png",
  );
};

// Set dot image
const setDots = () => {
  buttons.forEach((b) => {
    if (b.getAttribute("id") == index) {
      b.setAttribute("src", "images/full_button.png");
    } else {
      b.setAttribute("src", "images/empty_button.png");
    }
  });
};

// Left button
leftButton.addEventListener("click", () => {
  if (index > 1) {
    index--;
    setImage();
    setDots();
  } else {
    index = 3;
    setImage();
    setDots();
  }
});

// Right button
rightButton.addEventListener("click", () => {
  if (index > 2) {
    index = 1;
    setImage();
    setDots();
  } else {
    index++;
    setImage();
    setDots();
  }
});

// Dots
buttons.forEach((b) => {
  b.addEventListener("click", () => {
    index = b.getAttribute("id");
    setImage();
    setDots();
  });
});
