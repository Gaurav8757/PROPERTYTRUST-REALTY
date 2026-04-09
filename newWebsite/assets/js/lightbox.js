// lightweight lightbox for images and videos
document.addEventListener('DOMContentLoaded', function(){
  const overlay = document.createElement('div'); overlay.className='ltbox-overlay';
  overlay.innerHTML = '<div class="ltbox-content"><button class="ltbox-close">✕</button><div class="ltbox-body"></div></div>';
  document.body.appendChild(overlay);
  const body = overlay.querySelector('.ltbox-body');
  const closeBtn = overlay.querySelector('.ltbox-close');

  function openMedia(src, type){
    body.innerHTML = '';
    if(type==='video'){
      const v = document.createElement('video'); v.src=src; v.controls=true; v.autoplay=true; v.className='ltbox-media';
      body.appendChild(v);
    } else if(type==='pdf'){
      const o = document.createElement('iframe'); o.src = src; o.className='ltbox-media'; o.style.height='80vh';
      body.appendChild(o);
    } else {
      const i = document.createElement('img'); i.src = src; i.className='ltbox-media'; i.alt='Preview';
      body.appendChild(i);
    }
    overlay.classList.add('active');
  }

  function close(){ overlay.classList.remove('active'); body.innerHTML=''; }
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) close(); });

  document.querySelectorAll('img[data-lightbox], video[data-lightbox]').forEach(el=>{
    el.style.cursor='zoom-in';
    el.addEventListener('click', ()=>{
      const src = el.tagName.toLowerCase()==='video' ? el.querySelector('source')?.src || el.currentSrc : el.src;
      const type = el.tagName.toLowerCase()==='video' ? 'video' : (src && src.toLowerCase().endsWith('.pdf') ? 'pdf' : 'image');
      openMedia(src, type);
    });
  });
});
