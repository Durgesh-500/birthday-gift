// PERSONALIZE THESE:
const HER_NAME = "Her Name";
const PIN = "2008"; // Change to any 4 digits.

document.querySelectorAll("#name1,#name2").forEach(x=>x.textContent=HER_NAME);

function go(id){
  document.querySelectorAll(".screen").forEach(x=>x.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
  if(id==="letter") typeLetter();
  if(id==="game") startGame();
}
function openGift(){go("pin");document.querySelector(".pin input").focus()}
const inputs=[...document.querySelectorAll(".pin input")];
inputs.forEach((x,i)=>{
 x.addEventListener("input",()=>{if(x.value && inputs[i+1])inputs[i+1].focus()});
 x.addEventListener("keydown",e=>{if(e.key==="Backspace"&&!x.value&&inputs[i-1])inputs[i-1].focus()});
});
function unlock(){
 const entered=inputs.map(x=>x.value).join("");
 if(entered===PIN){go("welcome");burst(25)}
 else document.getElementById("pinmsg").textContent="Not quite — try again ❤️";
}
let score=0, gameTimer;
function startGame(){
 score=0;document.getElementById("score").textContent=0;
 document.getElementById("nextgame").classList.add("hide");
 const box=document.getElementById("gamebox");box.innerHTML="";
 clearTimeout(gameTimer);spawnHeart();
}
function spawnHeart(){
 const box=document.getElementById("gamebox");
 const h=document.createElement("span");h.className="target";h.textContent="💗";
 h.style.left=(5+Math.random()*88)+"%";h.style.top=(8+Math.random()*78)+"%";
 h.onclick=()=>{score++;document.getElementById("score").textContent=score;h.remove();burst(5);if(score>=5){clearTimeout(gameTimer);document.getElementById("nextgame").classList.remove("hide")}else spawnHeart()};
 box.appendChild(h);gameTimer=setTimeout(()=>{if(h.isConnected){h.remove();spawnHeart()}},1300);
}
function blow(){
 document.getElementById("cakeText").textContent="Wish made! The candles are officially blown out. ✨";
 document.getElementById("cakeNext").classList.remove("hide");burst(35);
}
const letter=`Happy Birthday, ${HER_NAME}! ❤️

I hope today reminds you just how special you are. I’m grateful for every little memory, every laugh, and every conversation that made ordinary days feel a little brighter.

May this year bring you beautiful surprises, peaceful moments, big dreams, and plenty of reasons to smile.

Keep being exactly who you are. You deserve a wonderful birthday and an even more wonderful year ahead.

Happy Birthday once again! 🎂✨`;
let typedDone=false;
function typeLetter(){
 if(typedDone)return;typedDone=true;
 const el=document.getElementById("typed");let i=0;
 const timer=setInterval(()=>{el.textContent=letter.slice(0,i++);if(i>letter.length)clearInterval(timer)},24);
}
function burst(n){
 for(let i=0;i<n;i++){
  const e=document.createElement("div");e.className="conf";e.textContent=["❤️","💖","✨","🌸","🎉"][Math.floor(Math.random()*5)];
  e.style.left=(45+Math.random()*10)+"vw";e.style.top=(45+Math.random()*10)+"vh";document.body.appendChild(e);
  e.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${Math.random()*600-300}px,${-100-Math.random()*500}px) rotate(${Math.random()*500}deg)`,opacity:0}],{duration:1000+Math.random()*900}).onfinish=()=>e.remove();
 }
}
function celebrate(){burst(100)}
