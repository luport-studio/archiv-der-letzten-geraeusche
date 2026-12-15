(function(){
  var d=document.documentElement;

  /* Sprache: DE/EN, gemerkt unter luport-lang, folgt auch der Host-Seite */
  function setLang(l){
    if(l!=='de'&&l!=='en')return;
    d.lang=l;
    try{localStorage.setItem('luport-lang',l);}catch(e){}
    [].forEach.call(document.querySelectorAll('[data-set-lang]'),function(b){
      b.setAttribute('aria-pressed',b.getAttribute('data-set-lang')===l?'true':'false');
    });
    [].forEach.call(document.querySelectorAll('img[data-alt-'+l+']'),function(i){i.alt=i.getAttribute('data-alt-'+l);});
    document.title=l==='en'?'Archive of the Last Sounds — Official trailer':'Archiv der letzten Geräusche — Offizieller Trailer';
  }
  [].forEach.call(document.querySelectorAll('[data-set-lang]'),function(b){
    b.addEventListener('click',function(){setLang(b.getAttribute('data-set-lang'));});
  });
  window.addEventListener('message',function(e){
    if(e.source===window.parent&&e.data&&e.data.type==='luport:lang')setLang(e.data.lang);
  });
  setLang(d.lang);

  /* Zwei-Klick-Video: erst nach Klick wird YouTube geladen */
  var player=document.getElementById('player'),btn=document.getElementById('play');
  btn.addEventListener('click',function(){
    var f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+player.getAttribute('data-video')+'?autoplay=1';
    f.title=d.lang==='en'?'Archive of the Last Sounds – official trailer':'Archiv der letzten Geräusche – Offizieller Trailer';
    f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
    f.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');
    f.setAttribute('allowfullscreen','');
    player.replaceChild(f,btn);
  });
})();
