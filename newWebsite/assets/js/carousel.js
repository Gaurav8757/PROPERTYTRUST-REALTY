document.addEventListener('DOMContentLoaded', function(){
  if(window.Swiper){
    const swiper = new Swiper('.mySwiper',{
      loop:true,
      slidesPerView:1,
      spaceBetween:20,
      pagination:{ el: '.swiper-pagination', clickable:true },
      navigation:{ nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      breakpoints:{ 640:{ slidesPerView:1 }, 768:{ slidesPerView:2 }, 1024:{ slidesPerView:3 } }
    });
  }

  if(window.gsap){
    gsap.from('.swiper-slide', { opacity:0, y:20, stagger:0.08, duration:0.6 });
  }
});
