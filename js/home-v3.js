(function(){
  var btn=document.getElementById('ddBtn'),menu=document.getElementById('ddMenu');
  if(btn&&menu){
    btn.addEventListener('click',function(e){e.stopPropagation();var o=!menu.classList.contains('open');menu.classList.toggle('open',o);btn.setAttribute('aria-expanded',String(o));});
    document.addEventListener('click',function(){menu.classList.remove('open');btn.setAttribute('aria-expanded','false');});
    menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');btn.setAttribute('aria-expanded','false');});});
  }
  document.querySelectorAll('[data-open]').forEach(function(c){
    c.addEventListener('click',function(){var d=document.getElementById(c.getAttribute('data-open'));if(d&&d.showModal){d.showModal();}});
  });
  document.querySelectorAll('.hx-dlg').forEach(function(d){
    d.addEventListener('click',function(e){if(e.target===d)d.close();});
    d.querySelectorAll('[data-close]').forEach(function(x){x.addEventListener('click',function(){d.close();});});
  });
  // news demo
  var play=document.getElementById('nwPlay'),steps=[].slice.call(document.querySelectorAll('#nwSteps li')),art=document.getElementById('nwArt'),timer;
  function runNews(){
    clearTimeout(timer);art.classList.remove('show');steps.forEach(function(s){s.className='';});
    var i=0;(function next(){
      if(i>0)steps[i-1].className='done';
      if(i<steps.length){steps[i].className='on';i++;timer=setTimeout(next,850);}else{art.classList.add('show');}
    })();
  }
  if(play)play.addEventListener('click',runNews);
  var dn=document.getElementById('dlg-news');
  if(dn){new MutationObserver(function(){if(dn.open)runNews();}).observe(dn,{attributes:true,attributeFilter:['open']});}
  // agent demo
  var A=[
    ['כמה זה עולה?','המחיר תלוי בהיקף. לרוב העסקים יש חבילה שמתחילה מסכום חודשי קבוע. רוצה שאשלח הצעה מותאמת?'],
    ['אפשר לקבוע פגישה?','בשמחה. יש לי מחר ב־10:00 או ביום חמישי ב־14:30. מה מתאים לך?'],
    ['אתם עובדים גם בערב?','אני זמין 24/7. אם צריך נציג אנושי, אני מעביר את הפנייה ומתאם שיחה חזרה.']
  ];
  var chat=document.getElementById('agChat'),chips=document.getElementById('agChips');
  function add(cls,txt){var m=document.createElement('div');m.className='ag-m '+cls;m.textContent=txt;chat.appendChild(m);chat.scrollTop=chat.scrollHeight;return m;}
  if(chips)chips.querySelectorAll('button').forEach(function(b){
    b.addEventListener('click',function(){
      var q=A[+b.getAttribute('data-q')];b.disabled=true;add('ag-me',q[0]);
      var t=document.createElement('div');t.className='ag-typing';t.innerHTML='<i></i><i></i><i></i>';chat.appendChild(t);chat.scrollTop=chat.scrollHeight;
      setTimeout(function(){t.remove();add('ag-bot',q[1]);if(+b.getAttribute('data-q')===1){setTimeout(function(){add('ag-bot','✓ הפגישה נקבעה. שלחתי אישור ותזכורת ביומן.');},700);}},900);
    });
  });
})();
