// Get DOM elements
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentIndex = 0;
let filteredItems = Array.from(galleryItems);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    const category = button.getAttribute("data-category");

    if (category === "all") {
      filteredItems = Array.from(galleryItems);
      galleryItems.forEach((item) => {
        item.style.display = "block";
      });
    } else {
      filteredItems = Array.from(galleryItems).filter(
        (item) => item.getAttribute("data-category") === category
      );
      galleryItems.forEach((item) => {
        if (item.getAttribute("data-category") === category) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    }
  });
});

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentIndex = Array.from(filteredItems).indexOf(item);
    showImage(currentIndex);
    lightbox.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

prevBtn.addEventListener("click", () => {
  currentIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
  showImage(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
  showImage(currentIndex);
});

document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowLeft") {
      prevBtn.click();
    } else if (e.key === "ArrowRight") {
      nextBtn.click();
    } else if (e.key === "Escape") {
      closeBtn.click();
    }
  }
});

function showImage(index) {
  const imgSrc = filteredItems[index].querySelector("img").src;
  lightboxImg.src = imgSrc;
}
