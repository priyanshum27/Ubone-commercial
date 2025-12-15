document.addEventListener('DOMContentLoaded', function () {

    const heroCarousel = document.querySelector('#heroCarousel');
    const navButtons = document.querySelectorAll('.btn-nav');
    const slides = document.querySelectorAll('#heroCarousel .carousel-item');

    const carousel = new bootstrap.Carousel(heroCarousel, {
        interval: 3000,
        ride: 'carousel',
        pause: false
    });

   

    function setActiveNav(index) {
        navButtons.forEach(btn => btn.classList.remove('active'));
        if (navButtons[index]) {
            navButtons[index].classList.add('active');
        }
    }


    heroCarousel.addEventListener('slid.bs.carousel', function (e) {
        setActiveNav(e.to);
    });

    

    navButtons.forEach((btn, index) => {
        btn.addEventListener('click', function () {
            carousel.to(index);
            setActiveNav(index);
        });
    });

    slides.forEach(slide => {
        const actionBtn = slide.querySelector('.btn');
        if (!actionBtn) return;

        actionBtn.addEventListener('click', function (e) {
            e.preventDefault();

            const category = slide.dataset.category;

           
            if (category === 'men') {
                window.location.href = 'men.html';
            }
            if (category === 'women') {
                window.location.href = 'women.html';
            }
            if (category === 'children') {
                window.location.href = 'children.html';
            }
        });
    });
    /* NAVBAR HIDE  */

const navbar = document.querySelector('.navbar');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
       
        navbar.style.transform = 'translateY(-100%)';
        navbar.style.transition = 'transform 0.3s ease';
    } else {
        
        navbar.style.transform = 'translateY(0)';
    }

    lastScrollY = currentScrollY;
});


});
