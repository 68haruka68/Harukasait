(() => {
 const canvas=document.getElementById('world'),ctx=canvas.getContext('2d');
 const W=960,H=600,saveKey='codewaveQuestSaveV1';
 const player={x:115,y:455,r:13,speed:3.1,face:'down'};
 const state={stage:0,xp:0,coins:0,dialogue:null,line:0,done:false};
 const missions=['Знайомство','Знайти CodeWave','Створити сайт','Перший клієнт'];
 const actors=[
  {id:'friend',x:235,y:445,name:'Макс · Друг',avatar:'M',color:'#e5a34d',label:'!',lines:['Привіт! Ти ж давно мрієш відкрити власну компанію?','Крута ідея! Але для старту тобі точно знадобиться сайт.','Я б почав із пошуку команди, яка допоможе з цифровою частиною.'],complete:0},
  {id:'pc',x:450,y:180,name:'Пошуковий термінал',avatar:'⌕',color:'#39d7e8',label:'⌕',lines:['Ти відкрив пошук і ввів: «створення сайтів для бізнесу».','Серед результатів бачиш CodeWave Studio. Виглядає саме те, що потрібно!'],complete:1},
  {id:'studio',x:720,y:235,name:'Алекс · CodeWave Studio',avatar:'CW',color:'#8b5cf6',label:'!',lines:['Вітаю в CodeWave Studio! Допомагаємо перетворювати ідеї на цифрові продукти.','Для твоєї компанії можемо створити бізнес-сайт, додати форму звернення та адаптацію для смартфонів.','Домовились! Твоя перша місія — зібрати основу сайту. Уяви, що обираєш послуги в нашому конструкторі.'],complete:2},
  {id:'client',x:760,y:445,name:'Оля · Перший клієнт',avatar:'O',color:'#55c9b2',label:'!',lines:['Привіт! Я побачила твій сайт і хочу замовити послугу.','Вітаю! Твоя компанія отримала першого клієнта. Це лише початок!','Ти пройшов шлях від ідеї до запуску. CodeWave підготував для тебе бонус — промокод на знижку!'],complete:3}
 ];
 const obstacles=[{x:0,y:0,w:960,h:65},{x:0,y:535,w:960,h:65},{x:0,y:0,w:35,h:600},{x:925,y:0,w:35,h:600},
 {x:65,y:105,w:175,h:100},{x:315,y:100,w:160,h:75},{x:560,y:90,w:300,h:105},
 {x:85,y:285,w:160,h:90},{x:345,y:340,w:185,h:75},{x:630,y:350,w:220,h:80}];
 function rounded(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}}
 function drawWorld(){
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#172b36';ctx.fillRect(0,0,W,H);
  // floor tiles
  for(let y=65;y<535;y+=48)for(let x=35;x<925;x+=48){ctx.fillStyle=((x/48+y/48)%2<1)?'#1b3440':'#1d3742';ctx.fillRect(x,y,47,47);ctx.strokeStyle='#294652';ctx.lineWidth=1;ctx.strokeRect(x,y,47,47)}
  // paths
  ctx.fillStyle='#344253';ctx.fillRect(260,390,365,58);ctx.fillRect(600,260,58,188);ctx.fillRect(425,175,58,215);
  for(let i=0;i<9;i++){ctx.fillStyle='#596579';ctx.fillRect(275+i*38,416,18,3)}
  // green areas / planters
  [[80,80],[830,80],[80,470],[845,470]].forEach(([x,y])=>{rounded(x,y,55,42,9,'#244d45','#3e7560');ctx.fillStyle='#3f9b71';ctx.beginPath();ctx.arc(x+27,y+17,13,0,Math.PI*2);ctx.fill();ctx.fillStyle='#7bd69b';ctx.beginPath();ctx.arc(x+22,y+12,5,0,Math.PI*2);ctx.fill()});
  // buildings and furniture
  rounded(65,105,175,100,13,'#293d58','#58718e');ctx.fillStyle='#d6e5ff';ctx.font='bold 14px Manrope';ctx.fillText('YOUR STARTUP',82,135);ctx.fillStyle='#9fb4d1';ctx.font='11px Manrope';ctx.fillText('Ідея починається тут',82,157);rounded(90,165,45,23,5,'#3b5b78');
  rounded(315,100,160,75,12,'#263d52','#52718c');ctx.fillStyle='#7ce2ed';ctx.fillRect(335,117,120,35);ctx.fillStyle='#102331';ctx.fillRect(340,122,110,25);ctx.fillStyle='#8be7ed';ctx.font='11px monospace';ctx.fillText('SEARCH...',350,139);
  rounded(560,90,300,105,14,'#302c55','#7567b8');ctx.fillStyle='#f4f2ff';ctx.font='bold 18px Manrope';ctx.fillText('CodeWave Studio',582,127);ctx.fillStyle='#9fdcf0';ctx.font='11px Manrope';ctx.fillText('DIGITAL SOLUTIONS',584,151);rounded(780,155,54,25,5,'#5d50a0');
  rounded(85,285,160,90,12,'#294a48','#4e8c7e');ctx.fillStyle='#c9f4e6';ctx.font='bold 12px Manrope';ctx.fillText('COFFEE POINT',103,315);ctx.fillStyle='#85bfae';ctx.font='10px Manrope';ctx.fillText('Take a break',103,337);
  rounded(345,340,185,75,12,'#34415a','#657795');ctx.fillStyle='#d4ddf4';ctx.font='bold 12px Manrope';ctx.fillText('WORKSHOP',365,370);ctx.fillStyle='#aab8d0';ctx.font='10px Manrope';ctx.fillText('Build your idea',365,390);
  rounded(630,350,220,80,12,'#3c344f','#78628f');ctx.fillStyle='#f3dafa';ctx.font='bold 13px Manrope';ctx.fillText('CLIENT LOUNGE',651,380);ctx.fillStyle='#c3a8d6';ctx.font='10px Manrope';ctx.fillText('Meet your first client',651,401);
  // signs
  ctx.fillStyle='#d4e1ee';ctx.font='10px Manrope';ctx.fillText('START',120,230);ctx.fillText('DISCOVER',365,220);ctx.fillText('STUDIO',675,220);ctx.fillText('CLIENTS',700,475);
  actors.forEach(a=>{const active=state.stage===a.complete&&!state.done;const unlocked=a.complete<=state.stage; if(!unlocked)return;
   ctx.fillStyle='#0008';ctx.beginPath();ctx.ellipse(a.x,a.y+15,19,7,0,0,Math.PI*2);ctx.fill();
   ctx.fillStyle=a.color;ctx.beginPath();ctx.arc(a.x,a.y,15,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#e9f2ff';ctx.lineWidth=2;ctx.stroke();
   ctx.fillStyle='#10182a';ctx.font='bold 12px Manrope';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(a.avatar,a.x,a.y);ctx.textAlign='left';ctx.textBaseline='alphabetic';
   if(active){ctx.fillStyle='#d7e9ff';ctx.font='bold 20px Manrope';ctx.textAlign='center';ctx.fillText(a.label,a.x,a.y-28);ctx.textAlign='left'}
  });
  // player
  ctx.fillStyle='#0008';ctx.beginPath();ctx.ellipse(player.x,player.y+15,17,7,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#4b8cff';ctx.beginPath();ctx.arc(player.x,player.y,14,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#cfe3ff';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(player.x,player.y-3,5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#192b4b';ctx.fillRect(player.x-8,player.y+7,16,7);
  // proximity ring
  const near=getNear();if(near&&!state.dialogue){ctx.strokeStyle='#c5f36b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(near.x,near.y,23,0,Math.PI*2);ctx.stroke()}
 }
 function getNear(){let best=null,dist=58;actors.forEach(a=>{if(a.complete!==state.stage||state.done)return;let d=Math.hypot(player.x-a.x,player.y-a.y);if(d<dist){dist=d;best=a}});return best}
 function blocked(x,y){if(x<50||x>910||y<78||y>520)return true;return obstacles.slice(4).some(o=>x>o.x-15&&x<o.x+o.w+15&&y>o.y-15&&y<o.y+o.h+15)}
 const $=id=>document.getElementById(id);
 function save(){try{localStorage.setItem(saveKey,JSON.stringify({stage:state.stage,xp:state.xp,coins:state.coins,done:state.done,px:player.x,py:player.y}))}catch(e){}}
 function load(){try{const v=JSON.parse(localStorage.getItem(saveKey)||'null');if(v){state.stage=Math.min(4,v.stage||0);state.xp=v.xp||0;state.coins=v.coins||0;state.done=!!v.done;player.x=v.px||115;player.y=v.py||455}}catch(e){}}
 function updateUI(){
  $('xp').textContent=state.xp;$('coins').textContent=state.coins;
  $('stageLabel').textContent=state.done?'Фінал / Нагороду відкрито':`Місія ${String(Math.min(state.stage+1,4)).padStart(2,'0')} / ${missions[Math.min(state.stage,3)]}`;
  $('progressBar').style.width=(state.stage/4*100)+'%';$('progressText').textContent=`${state.stage} із 4 місій завершено`;
  $('missionList').innerHTML=missions.map((m,i)=>`<li class="${i<state.stage?'done':i===state.stage?'active':''}"><i>0${i+1}</i><span>${m}</span><b>${i<state.stage?'✓':i===state.stage?'●':'○'}</b></li>`).join('');
  $('rewardLink').classList.toggle('disabled-link',!state.done);
  $('hintText').textContent=state.done?'Ти молодець! Промокод уже чекає на сторінці нагороди.':(['Поговори з Максом біля стартового офісу.','Знайди пошуковий термінал і відкрий CodeWave Studio.','Підійди до команди CodeWave та підтверди створення сайту.','Знайди першого клієнта в зоні CLIENT LOUNGE.'][state.stage]);
 }
 function startDialogue(a){state.dialogue=a;state.line=0;$('dialogueAvatar').textContent=a.avatar;$('dialogueName').textContent=a.name;$('dialogueText').textContent=a.lines[0];$('dialogue').classList.remove('hidden');$('toast').textContent='Триває діалог…'}
 function nextDialogue(){const a=state.dialogue;if(!a)return;state.line++;if(state.line<a.lines.length){$('dialogueText').textContent=a.lines[state.line];return}
  $('dialogue').classList.add('hidden');state.dialogue=null;state.stage++;state.xp+=100;state.coins+=50;if(state.stage>=4){state.done=true;state.stage=4;state.xp+=200;state.coins+=100;localStorage.setItem('codewavePromoUnlocked','CWQUEST20')}
  save();updateUI();$('toast').textContent=state.done?'Місію завершено! Натисни «Отримати знижку» праворуч.':'Місію виконано! Шукай наступний об’єкт із позначкою.';
 }
 function interact(){if(state.dialogue){nextDialogue();return}const a=getNear();if(a){startDialogue(a);return}$('toast').textContent='Підійди ближче до персонажа з позначкою !'}
 function move(dx,dy){if(state.dialogue)return;const nx=player.x+dx,ny=player.y+dy;if(!blocked(nx,player.y))player.x=nx;if(!blocked(player.x,ny))player.y=ny;if(dx)player.face=dx>0?'right':'left';if(dy)player.face=dy>0?'down':'up';}
 const keys={};window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();if(k==='e'||k==='enter'){if(!keys[k])interact();keys[k]=true;return}if(k==='escape'&&state.dialogue){$('dialogue').classList.add('hidden');state.dialogue=null;return}keys[k]=true});
 window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
 $('dialogueNext').addEventListener('click',nextDialogue);
 $('resetGame').addEventListener('click',()=>{if(confirm('Скинути весь прогрес CodeWave Quest?')){localStorage.removeItem(saveKey);localStorage.removeItem('codewavePromoUnlocked');state.stage=0;state.xp=0;state.coins=0;state.done=false;player.x=115;player.y=455;updateUI();$('toast').textContent='Прогрес скинуто. Починай пригоду!'}});
 document.querySelectorAll('[data-dir]').forEach(b=>{const dir=b.dataset.dir;const delta={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[dir];let timer;const begin=()=>{if(timer)return;move(delta[0]*4,delta[1]*4);timer=setInterval(()=>move(delta[0]*4,delta[1]*4),35)};const end=()=>{clearInterval(timer);timer=null};b.addEventListener('pointerdown',begin);['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,end))});
 $('touchInteract').addEventListener('click',interact);
 function loop(){let dx=0,dy=0;if(keys.w||keys.arrowup)dy--;if(keys.s||keys.arrowdown)dy++;if(keys.a||keys.arrowleft)dx--;if(keys.d||keys.arrowright)dx++;if(dx&&dy){dx*=.707;dy*=.707}if(dx||dy)move(dx*player.speed,dy*player.speed);drawWorld();requestAnimationFrame(loop)}
 load();updateUI();$('toast').textContent=state.done?'Пригоду завершено! Твоя знижка відкрита.':'Знайди персонажа з позначкою ! та натисни E';loop();
})();