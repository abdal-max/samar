// Services Carousel Auto-Slide
document.addEventListener('DOMContentLoaded', () => {
    const servicesContainer = document.querySelector('.services-carousel');
    if (servicesContainer) {
        let currentServiceIndex = 0;
        const serviceCards = servicesContainer.querySelectorAll('.flex-none');
        const totalServices = serviceCards.length;
        let autoSlideInterval;

        function slideToService(index) {
            const cardWidth = serviceCards[0].offsetWidth + 24; // 24px gap
            servicesContainer.scrollTo({
                left: index * cardWidth,
                behavior: 'smooth'
            });
        }

        function nextService() {
            currentServiceIndex = (currentServiceIndex + 1) % totalServices;
            slideToService(currentServiceIndex);
        }

        // Auto-slide every 4 seconds
        autoSlideInterval = setInterval(nextService, 4000);

        // Pause on hover
        servicesContainer.addEventListener('mouseenter', () => {
            clearInterval(autoSlideInterval);
        });

        servicesContainer.addEventListener('mouseleave', () => {
            autoSlideInterval = setInterval(nextService, 4000);
        });
    }
});
