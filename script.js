const $ = (id) => document.getElementById(id);
const intro = $('intro'), cinematic = $('cinematic'), lobby = $('lobby'), modal = $('modal');
const audio = $('bgMusic');
let musicOn = true, cinemaTimer = null, progressTimer = null, picsTimer = null;
const panels = {
  memories: {
    title: 'OPERATIONS ACCOMPLISHED',
    html: `<div class="mission-intro">Bhai, tere saath jitni bhi memories bani hain, main toh kabhi nahi bhoolne wala. Jitne bhi kaand saath mein kiye, jitni bhi bakchodiyan saath mein maari — never ever. 😭</div>
    <div class="memory-list">
      <article class="memory"><div class="tag">OPERATION 01 // 17 MARKET</div><p>Yaad hai tujhe uss din jab 17 Market mein woh do ladkiyan saamne aa gayi thi? Uss din toh bohot gandi wali phatti thi meri, but tune jis tarah situation handle kari... 🫡🫡</p></article>
      <article class="memory"><div class="tag">OPERATION 02 // COMPUTER LAB</div><p>Kaise computer wali ma'am hum dono ke peeche padi rehti thi. Ek alag hi struggle chal raha tha apna. 😭</p></article>
      <article class="memory"><div class="tag">OPERATION 03 // INTERN</div><p>Kaise uss din intern ki jamkar taang kheechi thi humne. Woh din bhi kya din tha! 😝😝</p></article>
      <article class="memory"><div class="tag">OPERATION 04 // BUDHI</div><p>Aur kaise humne budhi ki bohot taang kheechi hai. Saath mein alag hi bakchodi chalti thi apni. 😝</p></article>
      <article class="memory"><div class="tag">OPERATION 05 // NIBBA-NIBBI</div><p>Kaise nibba-nibbi ki taang kheechte the apan saath mein. Ek bhi mauka nahi chhodte the! 😋😋</p></article>
    </div><p class="closing-line">Kuch nahi bhoolunga yaar. Tere saath inn do saalon mein jo memories bani hain, woh hamesha yaad rahengi. Pata hi nahi chala kab ye do saal nikal gaye. 😭😭</p>`
  },
  letter: {
    title: 'OPERATION INSTRUCTIONS',
    html: `<div class="letter">
      <p>Bhai mere, ye 2 saal bohot acche banane ke liye bohot bohot thanks yaar tereko. 😭😭</p>
      <p>I didn't assume ki mera yahan aisa bond banega. Genuinely merko toh yehi laga tha ki main akela hi rahunga yahan pe bhi. 😔😔</p>
      <p>But nahh, sabse zyada maze maine 11vi aur 12vi mein hi maare.</p>
      <p>Ghar pe chahe kitni hi problems chal rahi ho, but tere saath bakchodiyaan maar ke sab kuch bhool jaata tha. 😝😝</p>
      <p>Terko toh pata hi hai kitna bada introvert hai apun. Iss chakkar mein kisi se bhi andar kya chal raha hai, kuch share nahi karta tha.</p>
      <p>Toh saari baatein andar rehne se bohot heavy lagta tha, but tere saath do minute bakchodi maari and I feel like swarg ki praapti. 😇😇</p>
      <p>Sahi mein, thanks a lot yaar. 😭😭</p>
      <p>But ab darr lagta hai ki tu bhi chala jayega. Life mein bohot logon ko kho diya hai maine, but I don't wanna lose this one. 😔😔</p>
      <p>Please yaar, promise kar ki 12th ke baad bhi baatein chalti rahengi.</p>
      <p class="signoff">— YOUR FELLOW SOLDIER 🫡</p>
    </div>`
  },
  advice: {
    title: 'ARMOURY // PERSONAL ADVICE',
    html: `<div class="advice">
      <p>Tu banda bohot badhiya hai 😋😋, aur har cheez mein — whether it's gaming, coding — sab mein bohot accha hai. Everything's fine with you.</p>
      <p>But tune ek baar bataya tha merko ki tereko bhi logon ne akela chhod diya tha. 🥲🥲 That makes me feel like, <span class="highlight">"ye toh apna hi dusra version hai."</span></p>
      <p>But iss saal ek cheez sikhi maine ki Bhagwaan galat logon ko life se hata deta hai, taaki acche logon ke liye jagah ban sake.</p>
      <p>So ab iss cheez ke darr mein mat rehna ki koi chala jayega. Kuch nahi hone wala. 🥲</p>
      <p class="highlight">Mast apna chill rehna. Jo hogi dekhi jayegi. 😋😋</p>
    </div>`
  },
  goodbye: {
    title: 'A FINAL GOODBYE',
    html: `<div class="goodbye">
      <p>Two years. Countless memories. A ridiculous amount of bakchodi.</p>
      <p>Who would've thought that a place where we expected ordinary school days would give us people and memories worth carrying for years?</p>
      <p>School may be ending, Lieutenant, but this mission was never just about classrooms, benches or a timetable. It was about the people who made those days unforgettable.</p>
      <p>So keep gaming. Keep coding. Keep being the same pagal, talented guy. And please, don't become a stranger after school. Itni saari bakchodiyaan karne ke baad ab contact todne ka option available nahi hai. 😭😝</p>
      <p>Take care, Lieutenant. Wherever life takes you next, I hope it gives you every good thing you deserve.</p>
      <div class="big-end">MISSION<br>ACCOMPLISHED.</div>
      <p class="signoff">OVER AND OUT.<br>— YOUR FELLOW SOLDIER 🎖️</p>
      <p class="small-end">SOME MISSIONS END. SOME MEMORIES STAY FOREVER.</p>
    </div>`
  }
};
function openPanel(key){
  if(key==='pics'){ openPics(); return; }
  if(key==='setup'){ openSetup(); return; }
  const data=panels[key]; if(!data)return;
  $('panelTitle').textContent=data.title; $('panelBody').innerHTML=data.html; modal.classList.remove('hidden');
}
function closePanel(){modal.classList.add('hidden');clearInterval(picsTimer)}
$('closePanel').addEventListener('click',closePanel);
modal.addEventListener('click',e=>{if(e.target.classList.contains('modal-backdrop'))closePanel()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.classList.contains('hidden'))closePanel()});
document.querySelectorAll('.menu-card').forEach(btn=>btn.addEventListener('click',()=>openPanel(btn.dataset.panel)));
function openSetup(){
  $('panelTitle').textContent='SETUP COMPLETE // CONFIRMATION';
  $('panelBody').innerHTML=`<div class="setup-confirm"><p class="warning">FINAL CHECKPOINT // ACTION REQUIRED</p><h3>ARE YOU SURE?</h3><p>YOU'VE OPENED EVERY INFORMATION FILE?</p><div class="choice-row"><button class="choice-btn yes" id="confirmYes">YES, ALL FILES READ</button><button class="choice-btn" id="confirmNo">NO, NOT YET</button></div></div>`;
  modal.classList.remove('hidden');
  $('confirmYes').addEventListener('click',()=>{closePanel();openPanel('goodbye')});
  $('confirmNo').addEventListener('click',closePanel);
}
function openPics(){
  $('panelTitle').textContent='PICS // MEDIA DATABASE';
  $('panelBody').innerHTML=`<div class="pics-result"><div class="loading-label" id="picsLabel">SEARCHING FOR PHOTOGRAPHS...</div><div class="fake-progress"><span id="picsProgress"></span></div><div class="zero-results hidden" id="zeroResults">0 RESULTS FOUND</div><p class="roast hidden" id="roast">Jinke sathh vibe match hoti, unke sathh photo nhi li jaati mittrrr 😝😝</p><button class="transmission-btn hidden" id="closeTransmission">CLOSE TRANSMISSION</button></div>`;
  modal.classList.remove('hidden');
  let n=0; clearInterval(picsTimer);
  picsTimer=setInterval(()=>{n+=4;const bar=$('picsProgress');if(bar)bar.style.width=Math.min(n,100)+'%';if(n>=100){clearInterval(picsTimer);$('picsLabel').textContent='DATABASE SCAN COMPLETE';$('zeroResults').classList.remove('hidden');setTimeout(()=>{if($('roast')){$('roast').classList.remove('hidden');$('closeTransmission').classList.remove('hidden')}},550)}},85);
  setTimeout(()=>{const b=$('closeTransmission');if(b)b.addEventListener('click',closePanel)},100);
}
function startCinema(){
  intro.classList.add('hidden');cinematic.classList.remove('hidden');
  audio.volume=.55; audio.play().catch(()=>{musicOn=false;updateMusicButton()});
  const stages=[
    {at:0,text:'LAUNCH SEQUENCE INITIATED',sub:'MISSION CONTROL: TRANSMISSION STARTED',kicker:'0:00 // SYSTEM BOOT'},
    {at:2000,text:'MOVING INTO THE UNKNOWN',sub:'VISUAL FEED: HIGH SPEED',kicker:'0:02 // INBOUND'},
    {at:6000,text:'TARGET ACQUIRED',sub:'A DISTANT IMPACT. A NEW BEGINNING.',kicker:'0:06 // CONTACT'},
    {at:9000,text:'SIGNAL LOST',sub:'STANDING BY...',kicker:'0:09 // BLACKOUT'},
    {at:11000,text:'YOU THOUGHT THAT WAS THE END?',sub:'',kicker:'0:11 // DECEPTION DETECTED'},
    {at:13000,text:'YOUR REAL MISSION STARTS NOW.',sub:'WELCOME, LIEUTENANT SAHIB.',kicker:'0:13 // ACCESS GRANTED'}
  ];
  const start=Date.now();let stageIndex=-1;
  progressTimer=setInterval(()=>{const elapsed=Date.now()-start;const pct=Math.min(100,elapsed/15000*100);$('cinemaProgress').style.width=pct+'%';const next=stages.filter(s=>elapsed>=s.at).length-1;if(next!==stageIndex&&next>=0){stageIndex=next;const s=stages[next];$('cinemaText').textContent=s.text;$('cinemaSub').textContent=s.sub;$('cinemaKicker').textContent=s.kicker;}if(elapsed>=15000){clearInterval(progressTimer);cinematic.classList.add('hidden');lobby.classList.remove('hidden')}},100);
}
function startPrank(){
  const startButton=$('startMission');
  if(startButton.disabled)return;
  startButton.disabled=true;
  startButton.classList.add('hidden');
  $('prankNote').classList.add('hidden');
  $('prankCopy').textContent='Attempting emergency system recovery. Do not close this window...';
  const repair=$('repairArea'); repair.classList.remove('hidden');
  // Start the supplied soundtrack on the first user gesture; it continues through the prank and cinematic.
  audio.volume=.55;
  audio.play().catch(()=>{musicOn=false;updateMusicButton()});
  let progress=0;
  const timer=setInterval(()=>{
    progress=Math.min(100,progress+2);
    $('repairProgress').style.width=progress+'%';
    $('repairPercent').textContent=progress+'%';
    if(progress>=100){
      clearInterval(timer);
      $('repairLabel').textContent='REPAIR COMPLETE // SYSTEM SECURE';
      setTimeout(()=>{
        repair.classList.add('hidden');
        $('prankCopy').classList.add('hidden');
        $('trollArea').classList.remove('hidden');
      },650);
    }
  },65);
}
$('startMission').addEventListener('click',startPrank);
$('continueMission').addEventListener('click',startCinema);
function updateMusicButton(){const b=$('musicToggle');b.innerHTML=musicOn?'♫ <span>MUSIC ON</span>':'♫ <span>MUSIC OFF</span>';}
$('musicToggle').addEventListener('click',()=>{musicOn=!musicOn;if(musicOn){audio.play().catch(()=>{});audio.volume=.55}else{audio.pause()}updateMusicButton()});
