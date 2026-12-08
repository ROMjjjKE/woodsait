
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function lock(on){document.documentElement.style.overflow=on?'hidden':'';}
  function close(){if(!d)return;d.classList.remove('is-open');if(b)b.setAttribute('aria-expanded','false');lock(false);}
  if(b&&d){b.addEventListener('click',function(){var open=d.classList.toggle('is-open');b.setAttribute('aria-expanded',open?'true':'false');lock(open);});
    d.addEventListener('click',function(e){if(e.target===d||e.target.closest('a'))close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});}

  var box=document.getElementById('cfg');
  if(box){
    var W=4,H=5,BR='100×120',OPTS={};
    var fmt=function(x){return (Math.round(x*10)/10).toString().replace('.',',');};
    function rec(w,h){var s=w*h; if(s<=14) return '100×100'; if(s<=22) return '100×120'; return '150×150';}
    function plan(){
      var S=250, maxm=Math.max(W,H)+ (OPTS.ter?1.4:0);
      var sc=S/maxm, w=W*sc, h=H*sc, ox=20, oy=26;
      var out='';
      var x0=ox, y0=oy;
      out+='<rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+h+'" rx="3" fill="#EFEAD9" stroke="#E9C9A0" stroke-width="1.6"/>';
      function room(x,y,rw,rh,label,fill){
        return '<rect x="'+x+'" y="'+y+'" width="'+rw+'" height="'+rh+'" fill="'+fill+'" stroke="#234A3A" stroke-width="1.4"/>'
          +'<text x="'+(x+rw/2)+'" y="'+(y+rh/2+3)+'" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#F7F4EC">'+label+'</text>';
      }
      if(OPTS.ko){
        var lw=w*0.46;
        out+=room(x0,y0,lw,h*0.55,'парная','#8C4F12');
        out+=room(x0,y0+h*0.55,lw,h*0.45,'моечная','#234A3A');
        out+=room(x0+lw,y0,w-lw,h,'отдых','#3C6B52');
        if(OPTS.wc) out+=room(x0+lw+w*0.02,y0+h*0.72,(w-lw)*0.34,h*0.24,'с/у','#5D7B67');
      } else {
        out+=room(x0,y0,w*0.5,h,'парная','#8C4F12');
        out+=room(x0+w*0.5,y0,w*0.5,h,'моечная','#234A3A');
      }
      if(OPTS.ter){
        var tx=x0+w, tw=1.4*sc;
        out+='<rect x="'+tx+'" y="'+(y0+h*0.2)+'" width="'+tw+'" height="'+(h*0.8)+'" fill="url(#hatch)" stroke="#8C4F12" stroke-width="1.4" stroke-dasharray="4 3"/>';
        out+='<text x="'+(tx+tw/2)+'" y="'+(y0+h*0.6)+'" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#5A3A12">терраса</text>';
      }
      out+='<text x="'+(x0+w/2)+'" y="'+(y0+h+16)+'" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#BFCDBF">'+fmt(W)+' м</text>';
      out+='<text x="'+(x0-8)+'" y="'+(y0+h/2)+'" text-anchor="middle" transform="rotate(-90 '+(x0-8)+' '+(y0+h/2)+')" font-family="IBM Plex Mono, monospace" font-size="10" fill="#BFCDBF">'+fmt(H)+' м</text>';
      return '<svg viewBox="0 0 340 300" role="img" aria-label="План бани"><defs><pattern id="hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="6" stroke="#C9A06A" stroke-width="1.6"/></pattern></defs>'+out+'</svg>';
    }
    function render(){
      var area=W*H, r=rec(W,H);
      box.querySelector('#c-plan').innerHTML=plan();
      box.querySelector('#c-area').textContent=fmt(area)+' м²';
      box.querySelector('#c-brus').textContent=BR;
      box.querySelector('#c-term').textContent= area<=14?'3–4 нед.':(area<=22?'4–6 нед.':'6–8 нед.');
      box.querySelector('#c-tag').textContent='рекомендуем брус '+r;
      var diff = r!==BR;
      box.querySelector('#c-title').textContent='Баня '+fmt(W)+' × '+fmt(H)+' м';
      box.querySelector('#c-text').textContent = diff
        ? 'Для '+fmt(area)+' м² обычно берут брус '+r+'. Ваш выбор — '+BR+': обсудим, что важнее, запас прочности или бюджет.'
        : 'Для '+fmt(area)+' м² брус '+BR+' — то, что нужно. Точные сечения и раскладку стен посчитаем после выезда специалиста.';
      var list=['парная и моечная'];
      if(OPTS.ko)list.push('комната отдыха');
      if(OPTS.ter)list.push('терраса');
      if(OPTS.wc)list.push('санузел');
      list.push('каркас из бруса '+BR);
      list.push('обшивка и полки — дерево');
      box.querySelector('#c-list').innerHTML=list.map(function(x){return '<li>'+x+'</li>';}).join('');
    }
    box.addEventListener('click',function(e){
      var t=e.target.closest('button'); if(!t)return;
      var act=t.getAttribute('data-act');
      if(!act && !t.hasAttribute('data-opt'))return;
      if(act==='size'){
        box.querySelectorAll('[data-act="size"]').forEach(function(x){x.setAttribute('aria-pressed','false');});
        t.setAttribute('aria-pressed','true');
        W=parseFloat(t.getAttribute('data-w')); H=parseFloat(t.getAttribute('data-h'));
      } else if(act==='brus'){
        box.querySelectorAll('[data-act="brus"]').forEach(function(x){x.setAttribute('aria-pressed','false');});
        t.setAttribute('aria-pressed','true'); BR=t.getAttribute('data-b');
      } else {
        var k=t.getAttribute('data-opt');
        OPTS[k]=!OPTS[k]; t.setAttribute('aria-pressed',OPTS[k]?'true':'false');
      }
      render();
    });
    render();
  }
})();
