const arena=document.getElementById('arena');
const target=document.getElementById('target');
const start=document.getElementById('start');
const message=document.getElementById('message');
const scoreEl=document.getElementById('score');
const timeEl=document.getElementById('time');
const bestEl=document.getElementById('best');
const hint=document.getElementById('hint');

let score=0,time=60,timer=null,running=false;
let best=Number(localStorage.getItem('reflexBest')||0);
bestEl.textContent=best;

function moveTarget(){
  const size=Math.max(38,68-Math.floor(score/8)*3);
  target.style.width=size+'px';
  target.style.height=size+'px';
  const pad=12;
  const maxX=arena.clientWidth-size-pad;
  const maxY=arena.clientHeight-size-pad;
  const x=pad+Math.random()*Math.max(1,maxX-pad);
  const y=pad+Math.random()*Math.max(1,maxY-pad);
  target.style.left=x+'px';
  target.style.top=y+'px';
}
function startGame(){
  score=0;time=60;running=true;
  scoreEl.textContent=score;timeEl.textContent=time;
  message.classList.add('hidden');
  target.style.display='block';
  hint.textContent='Попадай точно в центр цели.';
  moveTarget();
  clearInterval(timer);
  timer=setInterval(()=>{
    time--;
    timeEl.textContent=time;
    if(time<=0) endGame();
  },1000);
}
function endGame(){
  running=false;clearInterval(timer);target.style.display='none';
  if(score>best){best=score;localStorage.setItem('reflexBest',best);bestEl.textContent=best;}
  message.innerHTML=`<h1>${score} очков</h1><p>${score>=100?'Молниеносная реакция!':score>=60?'Очень неплохо!':'Попробуй ещё раз и побей свой рекорд.'}</p><button id="restart">ИГРАТЬ СНОВА</button>`;
  message.classList.remove('hidden');
  document.getElementById('restart').onclick=startGame;
}
target.addEventListener('click',()=>{
  if(!running)return;
  score++;
  scoreEl.textContent=score;
  moveTarget();
});
start.onclick=startGame;
window.addEventListener('resize',()=>{if(running)moveTarget();});
