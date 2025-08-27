// Custom script to initialize MixItUp if available
document.addEventListener('DOMContentLoaded', function() {
    // Check if mixitup library is loaded
    if (typeof mixitup === 'function') {
        var containerEl = document.querySelector('#project-container');
        mixitup(containerEl);
    } else {
        console.log('MixItUp library not found. Filtering disabled.');
    }
    // Simple filter buttons functionality
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            buttons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            const projects = document.querySelectorAll('.project-container > div');
            projects.forEach(proj => {
                if (filter === 'all' || proj.classList.contains(filter.substr(1))) {
                    proj.style.display = 'block';
                } else {
                    proj.style.display = 'none';
                }
            });
        });
    });
});
