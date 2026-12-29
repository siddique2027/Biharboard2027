(function injectViews(){
  const host=document.getElementById('appViews');
  if(!host)return;
  host.innerHTML=`
  <section id="vCols" class="view">
    <div class="topbar">
      <button class="bbtn" onclick="goHome()">← Back</button>
      <strong id="colMenuTitle" style="font-size:15.5px">Subject</strong>
      <div style="display:flex;gap:5px">
        <button class="ibtn" style="background:var(--bg);color:var(--t)" onclick="chgFont(-1)">A-</button>
        <button class="ibtn" style="background:var(--bg);color:var(--t)" onclick="chgFont(1)">A+</button>
        <button class="ibtn" style="background:var(--bg);color:var(--t)" onclick="document.body.classList.toggle('dark')">🌓</button>
      </div>
    </div>
    <div id="colMenuBox" class="clist" style="padding-top:12px"></div>
  </section>

  <section id="vList" class="view">
    <div class="topbar">
      <button class="bbtn" onclick="openSub(curSub,curSubTitle)">← Back</button>
      <strong id="listHeadTitle" style="font-size:14.5px">Objective</strong>
      <div style="display:flex;gap:5px">
        <button class="ibtn" style="background:var(--bg);color:var(--t)" onclick="chgFont(-1)">A-</button>
        <button class="ibtn" style="background:var(--bg);color:var(--t)" onclick="chgFont(1)">A+</button>
        <button class="ibtn" style="background:var(--bg);color:var(--t)" onclick="document.body.classList.toggle('dark')">🌓</button>
      </div>
    </div>
    <div class="split" id="splitBar" style="display:none">
      <div class="spart active" id="sp2" onclick="setMarks('2 Marks')">2 Marks</div>
      <div class="sdiv"></div>
      <div class="spart" id="sp5" onclick="setMarks('5 Marks')">5 Marks</div>
    </div>
    <div class="led-bar" id="quizDigiBar" style="display:none">
      <div class="led-box"><small>CURRENT SCORE</small><b id="curScoreVal">000</b></div>
      <div class="led-box"><small>ALL-TIME SCORE</small><b id="allScoreVal">000</b></div>
      <button class="abtn" onclick="openJumpModal()">⏰ Jump</button>
    </div>
    <div id="labControlBar" style="display:none;padding:10px 16px 0">
      <div style="display:flex;gap:8px;margin-bottom:8px">
        <select id="labSubSwitcher" onchange="switchLabSubject(this.value)" style="flex:1;padding:10px;border-radius:12px;border:1.5px solid var(--p);background:var(--c);color:var(--t);font-weight:800"></select>
        <button class="abtn" onclick="openLabJumpModal()">⏰ Jump</button>
      </div>
      <div style="background:var(--c);border:1px solid var(--b);border-radius:14px;padding:10px;display:flex;gap:6px">
        <input id="extLabInp" placeholder="🔬 Ask any external question in 3D Lab..." style="flex:1;padding:9px;border-radius:10px;border:1px solid var(--b);background:var(--bg);color:var(--t);font-size:13.5px">
        <button class="bsm bp" onclick="runExternalLab()">▶️ Play 3D</button>
      </div>
    </div>
    <div class="swrap"><input class="sinp" id="sInp" placeholder="🔍 Search in this section..." oninput="renderQs()"></div>
    <div class="qlist" id="qList"></div>
  </section>

  <section id="vPYQ" class="view">
    <div class="topbar"><button class="bbtn" onclick="goHome()">← Back</button><strong id="pyqHeadTitle">📄 2022–2026 PYQ Papers</strong><span class="pill">BSEB</span></div>
    <div class="swrap" style="display:flex;gap:8px">
      <select id="pyqSubFilter" onchange="renderPYQList()" style="flex:1;padding:10px;border-radius:12px;border:1px solid var(--b);background:var(--c);color:var(--t)"></select>
      <select id="pyqYrFilter" onchange="renderPYQList()" style="width:110px;padding:10px;border-radius:12px;border:1px solid var(--b);background:var(--c);color:var(--t)"><option value="ALL">All Years</option><option value="2027">2027 Model</option><option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option><option value="2023">2023</option><option value="2022">2022</option></select>
    </div>
    <div class="qlist" id="pyqListBox"></div>
  </section>

  <section id="vScan" class="view">
    <div class="topbar"><button class="bbtn" onclick="closeScanView()">← Back</button><strong>📸 Scan Doubt (AI Solver)</strong><span class="pill">AI</span></div>
    <div style="padding:14px 16px">
      <div style="background:var(--c);border:1.5px solid var(--p);border-radius:18px;padding:15px">
        <div style="display:flex;gap:9px;margin-bottom:10px">
          <button type="button" class="btn bp" style="flex:1;margin:0" onclick="startScanCam()">📷 Open Camera</button>
          <label for="galPick" class="btn ba" style="flex:1;margin:0;text-align:center;cursor:pointer;display:flex;align-items:center;justify-content:center">🖼️ Upload Photo</label>
          <input type="file" id="galPick" accept="image/*" style="display:none" onchange="previewScan(this)">
        </div>
        <video id="scanVid" autoplay playsinline style="display:none;width:100%;max-height:220px;border-radius:14px;background:#000;margin-bottom:8px"></video>
        <button type="button" class="btn bd" id="snapBtn" style="display:none;margin-bottom:8px" onclick="snapScanCam()">📸 Capture Photo</button>
        <img id="scanPrev" style="display:none;width:100%;max-height:200px;object-fit:contain;border-radius:12px;margin-bottom:8px">
        <textarea id="scanTxt" rows="3" placeholder="Or type any question here..." style="width:100%;padding:11px;border-radius:12px;border:1px solid var(--b);background:var(--bg);color:var(--t)"></textarea>
        <button type="button" class="btn ba" style="margin-top:10px" onclick="solveDoubtNow()">✨ Get Instant AI Solution</button>
      </div>
      <div class="ans" id="scanAns" style="display:none"></div>
    </div>
  </section>

  <section id="vMock" class="view">
    <div class="topbar"><button class="bbtn" onclick="goHome()">← Exit</button><strong id="mockHeadTitle">⏱️ Pro Mock Test</strong><span id="mTimer" style="font-weight:900;color:#dc2626">10s</span></div>
    <div class="qlist" id="mList"></div>
    <div id="mockSubmitWrap" style="padding:12px 16px"><button class="btn bp" onclick="endMock()">Submit Test & See Result</button></div>
  </section>

  <section id="vAdmin" class="view royal-admin"></section>`;
})();

function chgFont(d){
  const cur=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs'))||15;
  document.documentElement.style.setProperty('--fs',Math.min(20,Math.max(12,cur+d))+'px');
}

function showView(id){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  const el=document.getElementById(id);
  if(el)el.classList.add('active');
  window.scrollTo(0,0);
}

function goHome(){
  if(typeof stopScanCam==='function')stopScanCam();
  clearInterval(mockTimer);
  clearInterval(labTimer);
  renderHome();
  showView('vHome');
}

function tapLogo(){
  logoTaps++;
  clearTimeout(window._lt);
  window._lt=setTimeout(()=>logoTaps=0,1400);
  if(logoTaps>=5){logoTaps=0;openMasterRoom('master');}
}

function openMasterRoom(tab){
  if(document.body.classList.contains('owner')){
    if(typeof renderMasterRoom==='function')renderMasterRoom(tab||'master');
    showView('vAdmin');
    return;
  }
  openModal('👑 Owner Security Lock',`<p style="font-size:13px;margin-bottom:8px">Enter 4-Digit Owner PIN (Default: 2707):</p><input id="pinInp" type="tel" maxlength="4" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ccc;margin-bottom:10px"><button type="button" class="btn ba" onclick="verifyPin('${tab||'master'}')">Unlock Royal Control</button>`);
}

function verifyPin(tab){
  const v=(document.getElementById('pinInp').value||'').trim();
  if(v===PIN_HASH){
    document.body.classList.add('owner');
    closeModal();
    if(typeof renderMasterRoom==='function')renderMasterRoom(tab);
    showView('vAdmin');
  }else alert('❌ Incorrect PIN!');
}

function ownerLogout(){document.body.classList.remove('owner');goHome();}
function openModal(t,h){document.getElementById('mTitle').textContent=t;document.getElementById('mBody').innerHTML=h;document.getElementById('modalOvl').classList.add('open');}
function closeModal(){document.getElementById('modalOvl').classList.remove('open');clearInterval(labTimer);}

function renderHome(){
  document.getElementById('uiName').textContent=S.name;
  document.getElementById('uiSub').textContent=S.sub;
  document.getElementById('uiLogo').textContent=S.logo||'🎓';
  document.getElementById('uiNotice').textContent=S.notice;
  document.getElementById('totCnt').textContent=(S.qs||[]).length+' Qs';
  document.getElementById('bmCnt').textContent=bm.length;
  document.getElementById('streakTxt').textContent='🔥 '+(S.streak||1)+' Day Streak';
  document.getElementById('goalTxt').textContent='🎯 Solved: '+(S.todayCnt||0)+'/10';
  const rk=allScore>=500?'👑 Topper 2027':allScore>=200?'🥇 Gold':allScore>=80?'🥈 Silver':'🥉 Bronze';
  document.getElementById('rankBadge').textContent=rk;
  document.getElementById('updRibbon').style.display=(S.updVer>S.seenVer)?'flex':'none';
  const g=document.getElementById('subGrid');g.innerHTML='';
  (S.subs||[]).forEach(s=>{
    const cnt=(S.qs||[]).filter(q=>q.sub===s.id).length;
    g.innerHTML+=`<div class="bcard" onclick="openSub('${s.id}','${s.name}')"><div class="cico">${s.ico}</div><div class="ctxt"><h3>${s.name}<span>(${s.sub})</span></h3><p>${s.desc} • <b>${cnt} Qs</b></p></div><div class="arr">›</div></div>`;
  });
}

function openSub(id,title){
  curSub=id;curSubTitle=title;
  document.getElementById('colMenuTitle').textContent=title;
  const cols=[
    {c:'Objective',i:'✅',d:'Direct VVI Questions with Show Answer Button'},
    {c:'Quiz',i:'🎯',d:'Random Order Game Mode with LED Scoreboards'},
    {c:'Subjective',i:'✍️',d:'2 Marks & 5 Marks Full Board Exam Answers'},
    {c:'3D Lab',i:'🧊',d:'3D Labeled Photo + Root-to-End Video & Sound'},
    {c:'Special',i:'🌟',d:'Letters, Essays, Zid, Formulas & Trigonometry'}
  ];
