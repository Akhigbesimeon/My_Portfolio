(function(){
 var skills=['Brand identity','Creative direction','Social media','Social carousels','Advocacy design','Data storytelling','Health education','Editorial series','Apparel graphics','Jersey and T-shirt design','Communications','Newsletters','Photography','Video','TypeScript','React','React Native','Node.js','Solidity','Python','Shell scripting','Linux','PostgreSQL','Firebase','Appwrite','Git and GitHub'];
 var t=document.getElementById('tick'),h='';
 for(var r=0;r<2;r++)skills.forEach(function(s){h+='<span>'+s+'</span>'});
 t.innerHTML=h;
 var copy=document.getElementById('copy');
 copy.addEventListener('click',function(){
  try{navigator.clipboard.writeText('akhigbesimeon2@gmail.com').then(function(){copy.textContent='Copied'},function(){copy.textContent='Select the address above'})}
  catch(e){copy.textContent='Select the address above'}
 });
 document.querySelectorAll('.proj').forEach(function(p){
  var rail=p.querySelector('.rail');
  function step(d){var f=rail.querySelector('figure');rail.scrollBy({left:d*(f.getBoundingClientRect().width+18)*2,behavior:'smooth'})}
  p.querySelector('.prev').addEventListener('click',function(){step(-1)});
  p.querySelector('.next').addEventListener('click',function(){step(1)});
  rail.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){step(.5);e.preventDefault()}if(e.key==='ArrowLeft'){step(-.5);e.preventDefault()}});
 });
 var lb=document.getElementById('lb'),lbi=document.getElementById('lbi'),lbc=document.getElementById('lbc'),cur=[],idx=0,opener=null;
 function show(){var b=cur[idx];lbi.src=b.dataset.full;lbi.alt=b.querySelector('img').alt;lbc.textContent=b.dataset.cap}
 document.querySelectorAll('.thumb').forEach(function(b){b.addEventListener('click',function(){
  cur=Array.prototype.slice.call(b.closest('.rail').querySelectorAll('.thumb'));idx=cur.indexOf(b);opener=b;show();lb.classList.add('on');document.getElementById('lbx').focus()})});
 function close(){lb.classList.remove('on');if(opener)opener.focus()}
 function go(d){idx=(idx+d+cur.length)%cur.length;show()}
 document.getElementById('lbx').addEventListener('click',close);
 document.getElementById('lbp').addEventListener('click',function(){go(-1)});
 document.getElementById('lbn').addEventListener('click',function(){go(1)});
 lb.addEventListener('click',function(e){if(e.target===lb)close()});
 document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
})();
