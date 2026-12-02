/* Services: rAF scroll engine — active block spotlight + multi-plane parallax + progress rail */
(function(){
 [].forEach.call(document.querySelectorAll('.sv'),function(root){
  var bands=[].slice.call(root.querySelectorAll('.sv-band'));
  if(!bands.length)return;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rail=root.querySelector('.sv-rail');
  var ticks=rail?[].slice.call(rail.querySelectorAll('.sv-tick')):[];
  root.classList.add('sv-js');
  var active=-1,ticking=false,vh=window.innerHeight;
  function setActive(i){
    if(i===active)return;
    if(active>-1){bands[active].classList.remove('is-active');if(ticks[active])ticks[active].classList.remove('on');}
    active=i;
    if(i>-1){bands[i].classList.add('is-active');if(ticks[i]){ticks[i].classList.add('on');ticks[i].setAttribute('aria-current','true');}}
    ticks.forEach(function(t,k){if(k!==i)t.removeAttribute('aria-current');});
  }
  function frame(){
    ticking=false;
    var vc=vh/2,best=-1,bestD=1e9;
    for(var i=0;i<bands.length;i++){
      var r=bands[i].getBoundingClientRect();
      var c=r.top+r.height/2,d=c-vc;
      var ad=Math.abs(d);
      if(ad<bestD){bestD=ad;best=i;}
      if(r.bottom<-200||r.top>vh+200)continue;
      if(!reduce){
        var p=Math.max(-1.2,Math.min(1.2,d/vh));
        var f=Math.max(0,1-ad/(vh*0.6));
        bands[i].style.setProperty('--p',p.toFixed(4));
        bands[i].style.setProperty('--f',f.toFixed(4));
      }
    }
    setActive(best);
    if(rail){
      var sr=root.getBoundingClientRect();
      rail.classList.toggle('on',sr.top<vh*0.45&&sr.bottom>vh*0.55);
    }
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(frame);}}
  window.addEventListener('scroll',req,{passive:true});
  window.addEventListener('resize',function(){vh=window.innerHeight;req();});
  ticks.forEach(function(t){
    t.addEventListener('click',function(){
      var el=document.getElementById(t.getAttribute('data-to'));
      if(el)el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
    });
  });
  frame();
 });
})();
