const button = document.querySelector("button");
const slideshowImage = document.querySelector("#slideshow-image");

const images = [
  "images/post%20strunz.png",
  "images/pre%20strunz.png",
  "images/strunz%20momentshi.png",
];

let currentIndex = 0;
let intervalId = null;
let resetTimeoutId = null;

const showImage = (index) => {
  if (!slideshowImage) {
    return;
  }

  slideshowImage.src = images[index];
};

const startSlideshow = () => {
  if (!slideshowImage || images.length === 0) {
    return;
  }

  if (intervalId) {
    return;
  }

  if (resetTimeoutId) {
    clearTimeout(resetTimeoutId);
    resetTimeoutId = null;
  }

  currentIndex = 0;
  showImage(currentIndex);

  if (images.length === 1) {
    return;
  }

  intervalId = setInterval(() => {
    currentIndex += 1;
    showImage(currentIndex);

    if (currentIndex >= images.length - 1) {
      clearInterval(intervalId);
      intervalId = null;
      resetTimeoutId = setTimeout(() => {
        currentIndex = 0;
        showImage(currentIndex);
        resetTimeoutId = null;
      }, 1000);
    }
  }, 1000);
};

if (slideshowImage && images.length > 0) {
  showImage(0);
}

if (button) {
  button.addEventListener("click", startSlideshow);
}
