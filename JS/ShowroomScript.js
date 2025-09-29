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

const carouseli = document.querySelectorAll('.carousel-img');
const dot = document.querySelectorAll('.dot');

let counter = 1;
slidefun(counter);

let timer = setInterval(autoslide, 8000);
function autoslide() {
    counter += 1;
    slidefun(counter);
}

function plusSlides(n) {
    counter += n;
    slidefun(counter);
    resetTimer();
}

function currentSlide(n) {
    counter = n;
    slidefun(counter);
    resetTimer();
}

function resetTimer() {
    clearInterval(timer);
    timer = setInterval(autoslide, 8000);
}

function slidefun(n) {
    let i;
    for (i = 0; i < carouseli.length; i++) {
        carouseli[i].style.display = "none";
    }
    for (i = 0; i < dot.length; i++) {
        dot[i].classList.remove('active');
    }
    if (n > carouseli.length) {
        counter = 1;
    }
    if (n < 1) {
        counter = carouseli.length;
    }
    carouseli[counter - 1].style.display = 'block';
    dot[counter - 1].classList.add('active');
}
