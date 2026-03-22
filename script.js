// JavaScript for interactive navigation menu

// Get the navbar element
const navbar = document.getElementById('navbar');

// Function to handle scroll event
function handleScroll() {
    if (window.scrollY > 50) { // Change 50 to adjust when the change happens
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Add scroll event listener
window.addEventListener('scroll', handleScroll);

// Optional: Smooth scrolling for menu links
const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});