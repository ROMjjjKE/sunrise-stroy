
(function(){
  var dr=document.querySelector('[data-drawer]'), op=document.querySelectorAll('[data-open]'), cl=document.querySelectorAll('[data-close]');
  function openD(){ if(!dr) return; dr.setAttribute('open',''); document.body.classList.add('lock'); var f=dr.querySelector('a,button'); if(f) f.focus(); }
  function closeD(){ if(!dr) return; dr.removeAttribute('open'); document.body.classList.remove('lock'); }
  [].forEach.call(op,function(b){ b.addEventListener('click',openD); });
  [].forEach.call(cl,function(b){ b.addEventListener('click',closeD); });
  document.addEventListener('keydown',function(e){
    if(!dr || !dr.hasAttribute('open')) return;
    if(e.key==='Escape'){ closeD(); return; }
    if(e.key==='Tab'){
      var f=[].slice.call(dr.querySelectorAll('a[href],button')).filter(function(x){return x.offsetParent!==null});
      if(!f.length) return;
      var first=f[0], last=f[f.length-1];
      if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
    }
  });
  dr && dr.addEventListener('click',function(e){ if(e.target===dr) closeD(); });

  /* разрез дома: подсветка слоя */
  var layers=[].slice.call(document.querySelectorAll('.lay')),
      items=[].slice.call(document.querySelectorAll('.cut__list button'));
  if(layers.length && items.length){
    var active=0;
    function paint(i){
      layers.forEach(function(l){ l.classList.toggle('on', l.getAttribute('data-lay')===String(i)); });
      items.forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-lay')===String(i)); });
    }
    function bind(el){
      el.addEventListener('mouseenter',function(){ paint(el.getAttribute('data-lay')); });
      el.addEventListener('focus',function(){ paint(el.getAttribute('data-lay')); });
      el.addEventListener('mouseleave',function(){ paint(active); });
      el.addEventListener('blur',function(){ paint(active); });
      el.addEventListener('click',function(){ active=parseInt(el.getAttribute('data-lay'),10); paint(active); });
      el.addEventListener('keydown',function(e){
        if(e.key==='Enter'||e.key===' '){ e.preventDefault(); active=parseInt(el.getAttribute('data-lay'),10); paint(active); }
      });
    }
    layers.concat(items).forEach(bind);
    paint(0);
  }
  var y=document.getElementById('y'); if(y) y.textContent=new Date().getFullYear();
})();
