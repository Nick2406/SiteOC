document.addEventListener('DOMContentLoaded', function() {
    const slide = document.getElementById('carouselSlide');
    const items = document.querySelectorAll('.carousel-item');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.getElementById('carouselIndicators');

    let currentIndex = 0;
    const totalItems = items.length;
    
    indicators.innerHTML = '';
    for (let i = 0; i < totalItems; i++) {
        const btn = document.createElement('button');
        if (i === 0) btn.classList.add('active');
        btn.addEventListener('click', () => goToSlide(i));
        indicators.appendChild(btn);
    }

    function updateCarousel() {
        slide.style.transform = `translateX(-${currentIndex * 100}vw)`;
        Array.from(indicators.children).forEach((btn, idx) => {
            btn.classList.toggle('active', idx === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalItems;
        updateCarousel();
    });

    setInterval(() => {
        nextBtn.click();
    }, 6000);

    updateCarousel();
});