// ==========================================================================
// 1. FILTERING ENGINE (PORTFOLIO SHOWCASE)
// ==========================================================================
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// ==========================================================================
// 2. CONTACT BRIEF SUBMISSION HANDLER
// ==========================================================================
document.getElementById('booking-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const clientName = document.getElementById('name').value;
    const selectedProductionType = document.getElementById('project-type').value;

    alert(`Production Request Received!\n\nThank you, ${clientName}. Our executive producer has logged your project scope for [${selectedProductionType}]. We will review your deliverables guide and contact you within 24 hours.`);
    document.getElementById('booking-form').reset();
});

// ==========================================================================
// 3. SMOOTH SCROLL MOTION ANIMATION MECHANISM
// ==========================================================================
const animatedSections = document.querySelectorAll('.scroll-animate');

const revealOnScroll = () => {
    const triggerBottom = (window.innerHeight / 5) * 4; // Checks if element is 80% up the viewport

    animatedSections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < triggerBottom) {
            section.classList.add('appear'); // Triggers luxury slide-and-fade styling rule
        }
    });
};

// Monitor user scrolling gestures
window.addEventListener('scroll', revealOnScroll);

// Call immediately on mount to show elements already high enough on load
revealOnScroll();

