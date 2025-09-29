function toggleMenu() {
    const menu = document.querySelector('.menu');
    const menuIcon = document.querySelector('.menu-icon i');
    if (menu.style.display === 'flex') {
        menu.style.display = 'none';
        menuIcon.className = 'ri-menu-line';
    } else {
        menu.style.display = 'flex';
        menuIcon.className = 'ri-close-line';
    }
}

function redirectToLogin() {
    window.location.href = 'Login.html';
}

const wrapper = document.querySelector(".wrapper");
const carousel = document.querySelector(".carousel");
const firstCardWidth = carousel.querySelector(".card").offsetWidth;
const arrowBtns = document.querySelectorAll(".wrapper i");
const carouselChildrens = [...carousel.children];

let isDragging = false,
  startX,
  startScrollLeft,
  timeoutId;

let cardPerView = Math.round(carousel.offsetWidth / firstCardWidth);

carouselChildrens.slice(-cardPerView).reverse().forEach(card => {
  carousel.insertAdjacentHTML("afterbegin", card.outerHTML);
});

carouselChildrens.slice(0, cardPerView).forEach(card => {
  carousel.insertAdjacentHTML("beforeend", card.outerHTML);
});

const dragStart = (e) => {
  isDragging = true;
  startX = e.pageX;
  startScrollLeft = carousel.scrollLeft;
}

const dragging = (e) => {
  if (!isDragging) return;
  const diff = e.pageX - startX;
  carousel.scrollLeft = startScrollLeft - diff;
}

const dragStop = () => {
  isDragging = false;
}

const handleButtonClick = (direction) => {
  const scrollAmount = direction === 'left' ? -firstCardWidth : firstCardWidth;
  carousel.scrollBy({
    left: scrollAmount,
    behavior: 'smooth'
  });
}

arrowBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    handleButtonClick(btn.id);
  });
});

carousel.addEventListener("mousedown", dragStart);
carousel.addEventListener("mousemove", dragging);
document.addEventListener("mouseup", dragStop);
