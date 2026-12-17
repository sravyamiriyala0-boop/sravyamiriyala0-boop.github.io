
// MOBILE NAVIGATION

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {

    const open = nav.classList.toggle('open');

    toggle.setAttribute('aria-expanded', String(open));

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll('.nav a').forEach(link => {

    link.addEventListener('click', () => {

        nav.classList.remove('open');

        toggle.setAttribute('aria-expanded', 'false');

    });

});


// AUTOMATIC CURRENT YEAR

document.getElementById('year').textContent =
    new Date().getFullYear();


// AUTOMATIC CHANGING PROFESSIONAL TITLES

const roles = [
    'Data Science Enthusiast',
    'Python Developer',
    'AI/ML Explorer',
    'Aspiring Software Developer'
];

let roleIndex = 0;

const roleElement = document.getElementById('typed-role');

setInterval(() => {

    roleIndex = (roleIndex + 1) % roles.length;

    roleElement.style.opacity = 0;

    setTimeout(() => {

        roleElement.textContent = roles[roleIndex];

        roleElement.style.opacity = 1;

    }, 220);

}, 2600);


// ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

window.addEventListener('scroll', () => {

    let current = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }

    });

    navLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }

    });

});
