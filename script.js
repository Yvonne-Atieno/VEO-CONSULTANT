// script.js - hamburger toggle and mobile dropdown handling
document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const dropdowns = document.querySelectorAll('.dropdown');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            const expanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', String(!expanded));
            navMenu.classList.toggle('active');
        });

        // close menu when clicking outside on mobile
        document.addEventListener('click', function (e) {
            if (!e.target.closest('.nav-container')) {
                navMenu.classList.remove('active');
                if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Make dropdowns expandable on mobile
    dropdowns.forEach(function (dd) {
        const trigger = dd.querySelector('a');
        const submenu = dd.querySelector('.dropdown-menu');
        if (!trigger || !submenu) return;

        // Prevent following the link on small screens and toggle submenu
        trigger.addEventListener('click', function (e) {
            if (window.innerWidth <= 1200) {
                e.preventDefault();
                dd.classList.toggle('open');
            }
        });
    });

    // Optional: close mobile menu when resizing to desktop
    window.addEventListener('resize', function () {
        if (window.innerWidth > 1200) {
            if (navMenu) navMenu.classList.remove('active');
            if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
            document.querySelectorAll('.dropdown.open').forEach(function (d) { d.classList.remove('open'); });
        }
    });
});
