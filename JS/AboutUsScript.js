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