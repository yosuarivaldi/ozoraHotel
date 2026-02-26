const swiperCustom = new Swiper('.swiper-custom', {
  loop: true,
  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },
  autoplay: {
    delay: 8000,
  },
  speed: 4000,
});

const swiperHotel = new Swiper('.swiper-hotel', {
  loop: true,
  slidesPerView: "auto",
  centeredSlides: true,
  spaceBetween: 45,
  autoplay: {
    delay: 3000,
  }
});

const swipercamping = new Swiper('.swiper-camping', {
  loop: true,
  slidesPerView: 1,
  centeredSlides: true,
  autoplay: {
    delay: 2500,
  }
  
});