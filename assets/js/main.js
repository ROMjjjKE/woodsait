
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function lock(on){document.documentElement.style.overflow=on?'hidden':'';}
  function close(){if(!d)return;d.classList.remove('is-open');if(b)b.setAttribute('aria-expanded','false');lock(false);}
  if(b&&d){
    b.addEventListener('click',function(){var open=!d.classList.contains('is-open');
      d.classList.toggle('is-open',open);b.setAttribute('aria-expanded',open?'true':'false');lock(open);
      if(open){var f=d.querySelector('a,button');if(f)f.focus();}});
    d.addEventListener('click',function(e){if(e.target===d||e.target.closest('a')||e.target.closest('[data-close]'))close();});
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape')close();
      if(e.key!=='Tab'||!d.classList.contains('is-open'))return;
      var f=d.querySelectorAll('a,button');if(!f.length)return;
      var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    });
  }

  /* ---------- каталог: фильтры ---------- */
  var cat=document.querySelector('[data-catalog]');
  if(cat){
    var items=[].slice.call(cat.querySelectorAll('[data-item]'));
    var cnt=cat.querySelector('[data-count]');
    var reset=cat.querySelector('[data-reset]');
    var state={size:'all',brus:'all',opt:'all'};
    function apply(){
      var shown=0;
      items.forEach(function(it){
        var ok=(state.size==='all'||it.getAttribute('data-size')===state.size)
             &&(state.brus==='all'||it.getAttribute('data-brus')===state.brus)
             &&(state.opt==='all'||(it.getAttribute('data-opt')||'').split(' ').indexOf(state.opt)>=0);
        it.style.display=ok?'':'none';
        if(ok)shown++;
      });
      if(cnt)cnt.textContent='Показано '+shown+' из '+items.length;
      var empty=cat.querySelector('[data-empty]');
      if(empty)empty.style.display=shown?'none':'block';
    }
    cat.addEventListener('click',function(e){
      var t=e.target.closest('[data-f]');if(!t)return;
      var g=t.getAttribute('data-f'),v=t.getAttribute('data-v');
      if(!g)return;
      state[g]=v;
      cat.querySelectorAll('[data-f="'+g+'"]').forEach(function(x){
        x.setAttribute('aria-pressed',x===t?'true':'false');});
      apply();
    });
    if(reset)reset.addEventListener('click',function(){
      state={size:'all',brus:'all',opt:'all'};
      cat.querySelectorAll('[data-f]').forEach(function(x){
        x.setAttribute('aria-pressed',x.getAttribute('data-v')==='all'?'true':'false');});
      apply();
    });
    apply();
  }

  /* ---------- конструктор бани ---------- */
  var box=document.getElementById('cfg');
  if(box){
    var W=4,H=5,BR='100×120',OPTS={};
    var fmt=function(x){return (Math.round(x*10)/10).toString().replace('.',',');};
    function rec(w,h){var s=w*h;if(s<=14)return '100×100';if(s<=22)return '100×120';return '150×150';}
    function plan(){
      var S=250,maxm=Math.max(W,H)+(OPTS.ter?1.4:0);
      var sc=S/maxm,w=W*sc,h=H*sc,ox=22,oy=24,out='';
      out+='<rect x="'+ox+'" y="'+oy+'" width="'+w+'" height="'+h+'" rx="3" fill="#F3EADA" stroke="#D9C9A8" stroke-width="1.6"/>';
      function room(x,y,rw,rh,label,fill,fs){
        return '<rect x="'+x+'" y="'+y+'" width="'+rw+'" height="'+rh+'" fill="'+fill+'" stroke="#2C4A38" stroke-width="1.4"/>'
          +'<text x="'+(x+rw/2)+'" y="'+(y+rh/2+3)+'" text-anchor="middle" font-family="Manrope,sans-serif" font-size="'+(fs||9)+'" fill="#FFFFFF">'+label+'</text>';
      }
      if(OPTS.ko){
        var lw=w*0.46;
        out+=room(ox,oy,lw,h*0.55,'парная','#A85C15');
        out+=room(ox,oy+h*0.55,lw,h*0.45,'моечная','#2C4A38');
        out+=room(ox+lw,oy,w-lw,h,'отдых','#3F7A5C');
        if(OPTS.wc)out+=room(ox+lw+w*0.02,oy+h*0.7,(w-lw)*0.36,h*0.26,'с/у','#5F8A6E',8);
      }else{
        out+=room(ox,oy,w*0.5,h,'парная','#A85C15');
        out+=room(ox+w*0.5,oy,w*0.5,h,'моечная','#2C4A38');
      }
      if(OPTS.ter){
        var tx=ox+w,tw=1.4*sc;
        out+='<rect x="'+tx+'" y="'+(oy+h*0.18)+'" width="'+tw+'" height="'+(h*0.82)+'" fill="url(#hatch)" stroke="#B4630F" stroke-width="1.4" stroke-dasharray="4 3"/>';
        out+='<text x="'+(tx+tw/2)+'" y="'+(oy+h*0.58)+'" text-anchor="middle" font-family="Manrope,sans-serif" font-size="9" fill="#7A4A0D">терраса</text>';
      }
      out+='<text x="'+(ox+w/2)+'" y="'+(oy+h+15)+'" text-anchor="middle" font-family="Manrope,sans-serif" font-size="10" fill="#4C4A42">'+fmt(W)+' м</text>';
      out+='<text x="'+(ox-8)+'" y="'+(oy+h/2)+'" text-anchor="middle" transform="rotate(-90 '+(ox-8)+' '+(oy+h/2)+')" font-family="Manrope,sans-serif" font-size="10" fill="#4C4A42">'+fmt(H)+' м</text>';
      return '<svg viewBox="0 0 350 300" role="img" aria-label="План бани"><defs><pattern id="hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="6" stroke="#D3B98A" stroke-width="1.6"/></pattern></defs>'+out+'</svg>';
    }
    function render(){
      var area=W*H,r=rec(W,H),term=area<=14?'3–4 нед.':(area<=22?'4–6 нед.':'6–8 нед.');
      box.querySelector('#c-plan').innerHTML=plan();
      box.querySelector('#c-area').textContent=fmt(area)+' м²';
      box.querySelector('#c-brus').textContent=BR;
      box.querySelector('#c-term').textContent=term;
      box.querySelector('#c-tag').textContent='рекомендуем брус '+r;
      box.querySelector('#c-title').textContent='Баня '+fmt(W)+' × '+fmt(H)+' м';
      box.querySelector('#c-text').textContent=(r!==BR)
        ?'Для '+fmt(area)+' м² обычно берут брус '+r+'. Ваш выбор — '+BR+': обсудим, что важнее, запас прочности или бюджет.'
        :'Для '+fmt(area)+' м² брус '+BR+' — то, что нужно. Точные сечения и раскладку стен посчитаем после выезда специалиста.';
      var list=['парная и моечная'];
      if(OPTS.ko)list.push('комната отдыха');
      if(OPTS.ter)list.push('терраса');
      if(OPTS.wc)list.push('санузел');
      list.push('каркас из бруса '+BR);
      list.push('обшивка и полки — дерево');
      box.querySelector('#c-list').innerHTML=list.map(function(x){return '<li>'+x+'</li>';}).join('');
      var msg=box.querySelector('#c-msg');
      if(msg)msg.textContent='Здравствуйте! Интересует баня '+fmt(W)+'×'+fmt(H)+' м, брус '+BR+'. Состав: '+list.join(', ')+'. Ориентир по сроку — '+term+'. Подскажите стоимость и когда можно посмотреть участок?';
    }
    box.addEventListener('click',function(e){
      var t=e.target.closest('button');if(!t)return;
      var act=t.getAttribute('data-act');
      if(act==='size'){
        box.querySelectorAll('[data-act="size"]').forEach(function(x){x.setAttribute('aria-pressed','false');});
        t.setAttribute('aria-pressed','true');
        W=parseFloat(t.getAttribute('data-w'));H=parseFloat(t.getAttribute('data-h'));
      }else if(act==='brus'){
        box.querySelectorAll('[data-act="brus"]').forEach(function(x){x.setAttribute('aria-pressed','false');});
        t.setAttribute('aria-pressed','true');BR=t.getAttribute('data-b');
      }else if(t.hasAttribute('data-opt')){
        var k=t.getAttribute('data-opt');OPTS[k]=!OPTS[k];
        t.setAttribute('aria-pressed',OPTS[k]?'true':'false');
      }else{return;}
      render();
    });
    var cp=box.querySelector('[data-copy]');
    if(cp)cp.addEventListener('click',function(){
      var t=box.querySelector('#c-msg').textContent;
      function done(){cp.textContent='Скопировано';setTimeout(function(){cp.textContent='Скопировать в Viber';},1800);}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,done);}
      else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();
        try{document.execCommand('copy');}catch(err){}document.body.removeChild(ta);done();}
    });
    render();
  }
})();
/* ===== заявка: отправка в Telegram =====
   Чтобы заявки приходили в Telegram, впишите сюда токен бота и chat_id:
   window.VS_NOTIFY = { tgToken: '123456789:AA...', tgChat: '123456789' };
   Без них форма откроет Telegram с готовым текстом заявки. */
window.VS_NOTIFY = window.VS_NOTIFY || { tgToken: '', tgChat: '' };

(function(){
  var cfg = window.VS_NOTIFY;
  var TG_PHONE = '375297422227';
  var forms = document.querySelectorAll('[data-lead]');
  if(!forms.length) return;

  function val(f,n){var el=f.elements[n];return el?(el.value||'').trim():'';}

  forms.forEach(function(f){
    var msg = f.querySelector('[data-lead-msg]');
    function say(text, err){
      if(!msg) return;
      msg.textContent = text;
      msg.className = 'form__msg' + (err ? ' is-err' : '');
    }

    f.addEventListener('submit', function(e){
      e.preventDefault();
      var name = val(f,'name'), phone = val(f,'phone'), size = val(f,'size'),
          brus = val(f,'brus'), note = val(f,'note'), agree = f.elements['agree'];
      var digits = phone.replace(/\D/g,'');
      if(name.length < 2){ say('Укажите имя — как к вам обращаться.', true); f.elements['name'].focus(); return; }
      if(digits.length < 9){ say('Проверьте телефон: нужно не меньше 9 цифр.', true); f.elements['phone'].focus(); return; }
      if(agree && !agree.checked){ say('Отметьте согласие на обработку данных.', true); agree.focus(); return; }

      var text = 'Заявка с сайта ВудСайт\n'
        + 'Имя: ' + name + '\n'
        + 'Телефон: ' + phone + '\n'
        + 'Размер бани: ' + size + '\n'
        + 'Брус: ' + brus + '\n'
        + 'Комментарий: ' + (note || '—') + '\n'
        + 'Страница: ' + location.href;

      function ok(){
        say('Заявка отправлена. Перезвоним в рабочее время.');
        f.reset();
      }

      if(cfg.tgToken && cfg.tgChat){
        var btn = f.querySelector('button[type="submit"]');
        if(btn){ btn.disabled = true; btn.dataset.t = btn.textContent; btn.textContent = 'Отправляем…'; }
        say('Отправляем заявку…');
        fetch('https://api.telegram.org/bot' + cfg.tgToken + '/sendMessage', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ chat_id: cfg.tgChat, text: text, disable_web_page_preview: true })
        }).then(function(r){ return r.json(); }).then(function(j){
          if(btn){ btn.disabled = false; btn.textContent = btn.dataset.t || 'Отправить заявку'; }
          if(j && j.ok){ ok(); } else { say('Не получилось отправить. Позвоните: +375 (29) 742-22-27', true); }
        }).catch(function(){
          if(btn){ btn.disabled = false; btn.textContent = btn.dataset.t || 'Отправить заявку'; }
          say('Связь пропала. Позвоните: +375 (29) 742-22-27', true);
        });
      } else {
        window.open('tg://resolve?phone=' + TG_PHONE + '&text=' + encodeURIComponent(text), '_blank');
        say('Открыл Telegram — текст заявки уже заполнен, осталось отправить.');
      }
    });
  });
})();
