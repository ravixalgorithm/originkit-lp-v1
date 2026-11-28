(function(){
  var fit=document.getElementById('fit'),inn=document.getElementById('fitIn');
  if(!fit||!inn)return;
  function scale(){var s=Math.min(1,fit.clientWidth/1120);inn.style.transform='scale('+s+')';fit.style.height=(680*s)+'px';}
  addEventListener('resize',scale);scale();

  var $=function(s){return document.querySelector(s)},all=function(s){return document.querySelectorAll(s)};
  var cur=$('#cur'),canvas=$('#canvas'),app=$('#app'),sel=$('#sel'),hl=$('#hl'),typed=$('#typed'),ph=$('#ph'),pub=$('#pub'),pubTxt=$('#pubTxt'),url=$('#urlbar');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
  function moveTo(el,dx,dy){var c=app.getBoundingClientRect(),r=el.getBoundingClientRect(),s=c.width/app.offsetWidth;
    cur.style.transform='translate('+((r.left-c.left)/s+(dx||20))+'px,'+((r.top-c.top)/s+(dy||14))+'px)';}
  async function click(){cur.classList.add('press');await wait(140);cur.classList.remove('press');}
  async function type(t){ph.style.display='none';for(var i=0;i<=t.length;i++){typed.textContent=t.slice(0,i);await wait(32);}}
  function frame(){var c=canvas.getBoundingClientRect(),r=hl.getBoundingClientRect(),s=c.width/canvas.offsetWidth;
    sel.style.left=(r.left-c.left)/s+'px';sel.style.top=(r.top-c.top)/s+'px';sel.style.width=r.width/s+'px';sel.style.height=r.height/s+'px';}
  function reset(){all('.blk,.m').forEach(function(e){e.classList.remove('in')});all('#steps li').forEach(function(e){e.classList.remove('ok')});
    hl.classList.remove('swap');sel.classList.remove('on');pub.classList.remove('done');pubTxt.textContent='Publish';url.classList.remove('on');typed.textContent='';ph.style.display='';
    cur.style.transform='translate(640px,560px)';}
  function final(){all('.blk,.m').forEach(function(e){e.classList.add('in')});all('#steps li').forEach(function(e){e.classList.add('ok')});
    hl.classList.add('swap');pub.classList.add('done');pubTxt.textContent='Published';url.classList.add('on');cur.style.opacity=0;}
  if(reduce){final();return;}
  async function run(){
    while(true){
      reset();await wait(700);
      await type('A ceramics studio in Lisbon that sells handmade cups.');await wait(350);
      typed.textContent='';ph.style.display='';$('[data-m="1"]').classList.add('in');await wait(600);
      $('[data-m="2"]').classList.add('in');await wait(500);
      var lis=all('#steps li');
      for(var i=1;i<=4;i++){$('[data-b="'+i+'"]').classList.add('in');await wait(420);lis[i-1].classList.add('ok');await wait(380);}
      await wait(700);
      moveTo(hl,120,30);await wait(1100);await click();frame();sel.classList.add('on');await wait(400);
      await type('Make the headline shorter.');await wait(300);typed.textContent='';ph.style.display='';
      $('[data-m="3"]').classList.add('in');await wait(900);
      hl.classList.add('swap');frame();$('[data-m="4"]').classList.add('in');await wait(1200);
      sel.classList.remove('on');
      var p=pub.getBoundingClientRect(),c=app.getBoundingClientRect(),s=c.width/app.offsetWidth;
      cur.style.transform='translate('+((p.left-c.left)/s+30)+'px,'+((p.top-c.top)/s+10)+'px)';
      await wait(1100);pub.classList.add('press');await wait(150);pub.classList.remove('press');
      pub.classList.add('done');pubTxt.textContent='Published';url.classList.add('on');
      await wait(3200);
    }
  }
  final();setTimeout(function(){cur.style.opacity=1;run();},3500);
})();
