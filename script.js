const CONFIG={
  onlineEndpoint:"https://script.google.com/macros/s/AKfycby3WFRhRrgBQk760_vAI-wWctfU3UhDdv_9K-3_DiOdfzV78Po3p_08bfa51sBFMvoKDQ/exec", // Paste your Google Apps Script Web App URL here.
  autoPlayMusic:true,
  slideshowInterval:5000
};

const slides=[
 {image:"assets/photos/photo-01.jpg",era:"THE BEGINNING",word:"little sunshine",caption:"THE START WHERE THIS KID EVEN DON'T KNOW THAT HER ARRIVAL WILL CAUSE FOR LOTS OF HAPPINESS IN LIVES OF YOUR LOVED ONES.🤗🙌✨"},
 {image:"assets/photos/photo-02.jpg",era:"GROWING UP",word:"pure joy",caption:"OH THAT LITTLE KID, HOW BEAUTIFUL AND CUTE SHE IS, WONDERING HOW BEAUTIFUL,CUTE AND ELEGANT SHE WILL BECOME WHEN SHE WILL GROW UP😭💞"},
 {image:"assets/photos/photo-03.jpg",era:"A LITTLE CHAOS",word:"beautifully chaotic",caption:"OH THIS GORGEOUS CHAOTIC KID THAT BRINGS SMILE ON EVERYONE'S FACE WITH HER CHAOTIC ACTIONS AND LIT UP THEIR DAY UNKNOWINGLY"},
 {image:"assets/photos/photo-04.jpg",era:"THE SMILE",word:"that smile",caption:"OH SHE HAS GROWN UPP, LIKE PREDICTED, THAT GRACEFUL SMILE ON HER FACE, THE ELEGANCY IN HER EYES, OH HER SILKY HAIRS,CUTE CHEEKS , THOSE JUICY LIPS, HER EYELASHES ,EYEBROWS,THAT NOSE ,EVERYTHING IS JUST SO PERFECT INN HERR🥰😭✨, WONDERING HOW LUCKY THOSE PEOPLE WILL BE WHO BECOME A PART OF HER LIFE.😭😭"},
 {image:"assets/photos/photo-05.jpg",era:"THE HER I KNOW",word:"my Saanu",caption:"OHH WAIT A SECOND , SHE IS MINE,SHE IS MY BESTFRIEND 😭OHH MYY GOSSHHH, I AM ONE OF THOSE LUCKIEST PEOPLE, GOD LITERALLY BLESSED ME WITH HER PRESENCE IN MY LIFE😭😭🙌. SHE BECOMES THE CAUSE OF MY SMILE EVERY SINGLE TIME,DUE TO HER PRESENCE MY LIFE HAS NOW BECOME MORE BEAUTIFUL, SWEET AND SMOOTH. OH THISS GORGEOUSSS GIRL SHE AND HER BEAUTY IS JUST UNEXPLAINABLE ,SHE MIGHT DOUBT HERSELF SEVERAL TIMES BUT I WOULD LIKE TO TELL HER THAT HER PRESENCE IS ONLY RESPONSIBLE FOR HAPPINESS IN MOST PEOPLE'S LIFE AND YOU ARE A DAMNNN AMAZING PERSON,SO PLEASE NEVER EVER DOUBT ABOUT YOURSELF ,ALWAYS REMEMBER YOU ARE THE MAINN CHARACTERR ENERGY GURRRRLLLL😁😭💓"}
];

const questions=[
 {q:"Your ideal coffee mood?",note:"Noted. I’ll remember that little preference. ☕",options:[
  ["Cold coffee","A chilled little mood","assets/choice-art/cold-coffee.svg"],
  ["Hot coffee","Cozy cup energy","assets/choice-art/hot-coffee.svg"],
  ["Something sweet","Dessert-in-a-cup energy","assets/choice-art/sweet-coffee.svg"],
  ["Surprise me","I don't really have one favourite — you choose!","assets/choice-art/surprise.svg"]
 ]},
 {q:"Choose your chocolate happiness.",note:"Important information has been officially recorded. 🍫",options:[
  ["Milk chocolate","Classic & sweet","assets/choice-art/milk-chocolate.svg"],
  ["Dark chocolate","Rich & bold","assets/choice-art/dark-chocolate.svg"],
  ["Filled chocolate","A surprise inside","assets/choice-art/filled-chocolate.svg"],
  ["All of them","Why choose when chocolate exists?","assets/choice-art/all-chocolate.svg"]
 ]},
 {q:"What instantly sounds like a better day?",note:"Okay, I see what makes you smile a little faster. ✨",options:[
  ["Dance","Music on. World off. 💃","assets/choice-art/dance.svg"],
  ["Movie + snacks","Cozy mode activated","assets/choice-art/movie.svg"],
  ["Go out","A little spontaneous adventure","assets/choice-art/outing.svg"],
  ["Long talk","One of those endless conversations","assets/choice-art/talk.svg"]
 ]},
 {q:"Pick your perfect friendship moment.",note:"Noted. Another tiny piece of the Saanu puzzle. ♡",options:[
  ["Late-night talks","The clock doesn't matter","assets/choice-art/night-talk.svg"],
  ["Coffee & gossip","Important discussions, obviously","assets/choice-art/gossip.svg"],
  ["Laughing at nothing","The best kind of nonsense","assets/choice-art/laugh.svg"],
  ["Making a memory","Something we'll remember later","assets/choice-art/memory.svg"]
 ]}
];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let slideIndex=0,quizIndex=0,selected=null,answers={},slideTimer=null;

function showSection(id){
 const el=$("#"+id);if(!el)return;
 const opening=$("#opening"),app=$("#app");
 if(opening){opening.classList.remove("active");opening.style.display="none";}
 if(app){app.classList.add("active");app.style.display="block";}
 $$(".section").forEach(section=>{section.classList.remove("visible");section.style.display="none"});
 el.style.display="flex";
 requestAnimationFrame(()=>el.classList.add("visible"));
 window.scrollTo(0,0);
 document.documentElement.scrollTop=0;
 document.body.scrollTop=0;
}
function musicStart(){
 const m=$("#bgMusic");m.volume=.42;
 m.play().then(()=>setMusic(true)).catch(()=>setMusic(false));
}
function setMusic(on){$("#musicBtn").classList.toggle("playing",on);$("#musicBtn").innerHTML=on?"♫ <span>playing</span>":"♫ <span>music</span>"}
$("#musicBtn").addEventListener("click",()=>{const m=$("#bgMusic");if(m.paused){m.play().then(()=>setMusic(true)).catch(()=>toast("Add your MP3 as assets/music.mp3 ♡"))}else{m.pause();setMusic(false)}});
$("#openBtn").addEventListener("click",()=>{
 const opening=$("#opening"),app=$("#app");
 opening.classList.remove("active");opening.style.display="none";
 app.classList.add("active");app.style.display="block";
 showSection("hero");
 if(CONFIG.autoPlayMusic)musicStart();
});
$$(".nav-to").forEach(b=>b.addEventListener("click",()=>showSection(b.dataset.target)));

function renderSlide(){
 const s=slides[slideIndex],img=$("#slideImage");img.style.opacity=0;
 setTimeout(()=>{img.src=s.image;img.style.opacity=1},150);
 $("#slideEra").textContent=s.era;$("#slideWord").textContent=s.word;$("#slideCaption").textContent=s.caption;$("#slideNumber").textContent=String(slideIndex+1).padStart(2,"0");
 $("#dots").innerHTML=slides.map((_,i)=>`<span class="dot ${i===slideIndex?"active":""}"></span>`).join("");
}
function nextSlide(){slideIndex=(slideIndex+1)%slides.length;renderSlide()}
function prevSlide(){slideIndex=(slideIndex-1+slides.length)%slides.length;renderSlide()}
$("#nextSlide").addEventListener("click",()=>{nextSlide();restartSlideTimer()});
$("#prevSlide").addEventListener("click",()=>{prevSlide();restartSlideTimer()});
function restartSlideTimer(){clearInterval(slideTimer);slideTimer=setInterval(nextSlide,CONFIG.slideshowInterval)}
renderSlide();restartSlideTimer();

let touchStartX=0;
$("#slideshow").addEventListener("touchstart",e=>touchStartX=e.changedTouches[0].screenX,{passive:true});
$("#slideshow").addEventListener("touchend",e=>{const dx=e.changedTouches[0].screenX-touchStartX;if(Math.abs(dx)>45){dx<0?nextSlide():prevSlide();restartSlideTimer()}},{passive:true});

function renderQuestion(){
 const item=questions[quizIndex];selected=answers[quizIndex]??null;
 $("#questionText").textContent=item.q;$("#questionCount").textContent=`Question ${quizIndex+1} of ${questions.length}`;
 $("#progressBar").style.width=`${((quizIndex+1)/questions.length)*100}%`;
 $("#quizFeedback").textContent=selected!==null?item.note:"";
 $("#nextQuestion").disabled=selected===null;
 $("#nextQuestion").textContent=quizIndex===questions.length-1?"Finish the little research ♡":"Choose this one →";
 $("#options").innerHTML="";
 item.options.forEach((o,i)=>{
  const b=document.createElement("button");b.className="option"+(selected===i?" selected":"");
  b.innerHTML=`<img src="${o[2]}" alt=""><span><b>${escapeHTML(o[0])}</b><small>${escapeHTML(o[1])}</small></span>`;
  b.addEventListener("click",()=>{selected=i;answers[quizIndex]=i;$$(".option").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("#quizFeedback").textContent=item.note;$("#nextQuestion").disabled=false});
  $("#options").appendChild(b);
 });
}
$("#nextQuestion").addEventListener("click",()=>{
 if(selected===null)return;
 if(quizIndex<questions.length-1){quizIndex++;renderQuestion()}
 else{const run=saveRun();showSection("finale");confetti();sendOnline(run)}
});

function getHistory(){try{return JSON.parse(localStorage.getItem("saanuFriendshipHistory")||"[]")}catch{return[]}}
function saveRun(){
 const run={id:Date.now(),playedAt:new Date().toLocaleString(),answers:questions.map((q,i)=>({question:q.q,answer:q.options[answers[i]][0]}))};
 const h=getHistory();h.unshift(run);localStorage.setItem("saanuFriendshipHistory",JSON.stringify(h.slice(0,50)));return run;
}
async function sendOnline(run){
 if(!CONFIG.onlineEndpoint)return;
 try{
  await fetch(CONFIG.onlineEndpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({source:"Saanu Two Years of Us",playedAt:run.playedAt,answers:run.answers})});
  toast("Your choices have been tucked away safely. ♡");
 }catch(e){toast("Saved on this browser — online sync needs checking.");}
}
function renderHistory(){
 const h=getHistory();$("#historyStatus").textContent=h.length?`${h.length} completed game(s) saved on this browser.`:"No local games yet.";
 $("#historyList").innerHTML=h.length?h.map((r,i)=>`<div class="history-item"><strong>Game #${h.length-i} • ${escapeHTML(r.playedAt)}</strong>${r.answers.map(a=>`<div class="choice-line"><b>${escapeHTML(a.question)}</b><br>→ ${escapeHTML(a.answer)}</div>`).join("")}</div>`).join(""):`<div class="history-item"><span>When the game is completed, its local record will appear here.</span></div>`;
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
$("#adminBtn").addEventListener("click",()=>{$("#adminModal").classList.add("open");renderHistory()});
$$("[data-close]").forEach(x=>x.addEventListener("click",()=>$("#"+x.dataset.close).classList.remove("open")));
$("#clearHistoryBtn").addEventListener("click",()=>{if(confirm("Clear local game history from this browser?")){localStorage.removeItem("saanuFriendshipHistory");renderHistory();toast("Local history cleared.")}});
$("#exportBtn").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(getHistory(),null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="saanu-game-history.json";a.click();URL.revokeObjectURL(url);toast("Local history exported.")});
$("#replayBtn").addEventListener("click",()=>{quizIndex=0;answers={};renderQuestion();showSection("game")});
$("#restartBtn").addEventListener("click",()=>showSection("hero"));
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function confetti(){for(let i=0;i<60;i++){const p=document.createElement("span");p.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:-10px;width:6px;height:10px;border-radius:2px;background:${["#ffb6d8","#a99bff","#fff","#ffd7e8"][Math.floor(Math.random()*4)]};z-index:45;transition:top ${1.5+Math.random()}s linear,transform ${1.5+Math.random()}s linear,opacity 2s`;document.body.appendChild(p);requestAnimationFrame(()=>{p.style.top="110vh";p.style.transform+=" rotate(540deg)";p.style.opacity="0"});setTimeout(()=>p.remove(),3000)}}
renderQuestion();
