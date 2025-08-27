// Custom script to initialize MixItUp if available
document.addEventListener('DOMContentLoaded', () => {
    /*
     * Initialise the MixItUp library if it is available. The previous
     * portfolio template included filtering functionality but our
     * flower delivery site does not currently leverage it. The check and
     * console message have been retained to avoid runtime errors if the
     * library is absent.
     */
    if (typeof mixitup === 'function') {
        const containerEl = document.querySelector('#project-container');
        if (containerEl) mixitup(containerEl);
    }

    // Intersection observer to animate elements on scroll
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.animate').forEach(el => {
        observer.observe(el);
    });
});
