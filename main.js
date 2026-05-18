const burger = document.querySelector('.burger-menu');
const navLists = document.querySelector('.nav-lists');

function setCustomBulletColors(swiperInstance, colorsArray) {
    setTimeout(() => {
        const bullets = swiperInstance.pagination.bullets;
        if (!bullets || bullets.length === 0) return;
        bullets.forEach((bullet, index) => {
            const color = colorsArray[index % colorsArray.length];
            bullet.style.backgroundColor = color;
        });
    }, 10);
}

document.querySelectorAll('.car-photo-swiper').forEach((swiperContainer, idx) => {
    let colors;
    if (idx === 0) {
        colors = ['#E7E7E7', '#000000', '#A13A21', '#494242'];
    } else {
        colors = ['#E7E7E7', '#A1A1A1', '#000'];
    }

    const swiper = new Swiper(swiperContainer, {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 0,
        pagination: {
            el: swiperContainer.querySelector('.swiper-pagination'),
            clickable: true,
            renderBullet: function (index, className) {
                return '<span class="' + className + '"></span>';
            }
        },
        on: {
            init: function () {
                setCustomBulletColors(this, colors);
            },
            slideChange: function () {
                setCustomBulletColors(this, colors);
            }
        }
    });
});

if (burger && navLists) {
    burger.addEventListener('click', function () {
        const expanded = burger.getAttribute('aria-expanded') === 'true' ? false : true;
        burger.setAttribute('aria-expanded', expanded);
        navLists.classList.toggle('nav-open');
        document.body.classList.toggle('menu-open');
    });
    navLists.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLists.classList.remove('nav-open');
            burger.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('menu-open');
        });
    });
}

document.body.addEventListener('submit', function (e) {
    const form = e.target;
    if (form.id === 'callbackForm') {
        e.preventDefault();

        const phoneInput = form.querySelector('.phone-input');
        const phone = phoneInput ? phoneInput.value : '';
        const titleElement = document.querySelector('.fancybox-content .modal-title');
        const title = titleElement ? titleElement.innerText : 'Заявка';

        alert('Спасибо! Мы свяжемся с вами по номеру ' + phone);

        if (typeof Fancybox !== 'undefined') {
            Fancybox.close();
        } else {
            const closeBtn = document.querySelector('.fancybox-close');
            if (closeBtn) closeBtn.click();
        }
    }
});