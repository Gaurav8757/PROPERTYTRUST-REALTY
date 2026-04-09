// animations.js — GSAP driven UI polish
document.addEventListener('DOMContentLoaded', function(){
  if(typeof gsap !== 'undefined'){
    try{
      if(typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

      // hero intro
      gsap.from('.hero-content h1, .hero-content p, .hero-content .cta', {
        y: 30, opacity:0, duration:0.9, stagger:0.12, ease:'power3.out'
      });

      // floating shapes
      gsap.to('.shape.s1', { x:-40, y:30, repeat:-1, yoyo:true, duration:6, ease:'sine.inOut' });
      gsap.to('.shape.s2', { x:30, y:-20, repeat:-1, yoyo:true, duration:8, ease:'sine.inOut' });

      // reveal sections on scroll
      const sections = document.querySelectorAll('main section, main .card-shadow');
      sections.forEach(sec => {
        gsap.from(sec, { scrollTrigger:{ trigger:sec, start:'top 85%' }, y:20, opacity:0, duration:0.7, ease:'power2.out' });
      });

    }catch(e){ console.warn('GSAP init error', e); }
  }
});
