// 플러그인 스크립트

let visualSwiper = null;

// gsap 스크립트 등

const mainSwiper = new Swiper('.main-banner', {
                 loop: true,

                speed: 500,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
            });
