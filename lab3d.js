/* Full Gemini API helper for Scan Doubt, 3D Lab & AI Commander */
async function askGeminiAPI(prompt,imgB64){
  if(!S.apiKey)return '';
  try{
    const parts=[{text:prompt}];
    if(imgB64){
      const b64=imgB64.includes(',')?imgB64.split(',')[1]:imgB64;
      if(b64)parts.push({inlineData:{mimeType:'image/jpeg',data:b64}});
    }
    const url='https://googleapis.com;
    const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts}]})});
    const data=await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text||'';
  }catch(e){return '';}
}

window.solveDoubtNow=async function(){
  const q=(document.getElementById('scanTxt').value||'').trim();
  const box=document.getElementById('scanAns');
  if(!q&&!scanImgB64)return alert('Please capture/upload a photo or type your question first.');
  box.style.display='block';
  box.innerHTML='⏳ Analyzing question & generating step-by-step Bihar Board solution...';
  const out=await askGeminiAPI('You are a Bihar Board Class 10 expert tutor. Give a clear, exam-ready step-by-step solution in simple Hindi/English/Urdu as appropriate. Question: '+(q||'Solve the question shown in this image.'),scanImgB64);
  if(out){box.innerHTML='✨ <b>AI Step-by-Step Solution:</b>\n'+out;return;}
  const match=(S.qs||[]).find(item=>q&&item.q.toLowerCase().includes(q.toLowerCase()));
  if(match){box.innerHTML='✅ <b>Matched From Question Bank:</b>\n<b>Q:</b> '+match.q+'\n<b>Ans:</b> '+match.ans;return;}
  box.innerHTML='⚠️ Please enter your Gemini API Key in Master Control Room for live photo & AI solving.';
};

function initLabControls(){
  const sel=document.getElementById('labSubSwitcher');
  if(!sel)return;
  sel.innerHTML=(S.subs||[]).map(s=>`<option value="${s.id}" ${s.id===curSub?'selected':''}>📚 ${s.name} (${s.sub})</option>`).join('');
}

function switchLabSubject(newSubId){
  const found=(S.subs||[]).find(s=>s.id===newSubId);
  if(found){
    curSub=found.id;
    curSubTitle=found.name;
    document.getElementById('listHeadTitle').textContent=curSubTitle+' • 3D Lab';
    renderQs();
  }
}

function openLabJumpModal(){
  const list=(S.qs||[]).filter(q=>q.sub===curSub&&q.col===curMarks);
  if(!list.length)return alert('No questions in this tab yet.');
  openModal('⏰ Jump to 3D Lab Question','<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">'+list.map((_,i)=>`<button class="bsm bp" onclick="closeModal();document.getElementById('labq_${i}')?.scrollIntoView({behavior:'smooth'})">${i+1}</button>`).join('')+'</div>');
}

function renderLabList(term){
  const box=document.getElementById('qList');
  let list=(S.qs||[]).filter(q=>q.sub===curSub&&q.col===curMarks);
  if(term)list=list.filter(q=>(q.q+q.ans).toLowerCase().includes(term));
  if(!list.length){
    box.innerHTML=`<div class="item">No ${curMarks} Subjective questions in ${curSubTitle} yet. Add questions in Subjective or use the external 3D box above!</div>`;
    return;
  }
  box.innerHTML=list.map((q,i)=>`
    <div class="item" id="labq_${i}">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="pill">3D Lab #${i+1} • ${curMarks}</span>
        <button class="bsm" style="background:var(--bg);color:var(--t)" onclick="speakTxt(this.dataset.t)" data-t="${(q.q+'. '+q.ans).replace(/"/g,'')}">🔊 Sound</button>
      </div>
      <div class="qtitle">${q.q}</div>
      <div class="lab-tabs">
        <button class="bsm bp" onclick="open3DModal('${q.id}','photo')">🧊 3D Photo & Parts</button>
        <button class="bsm ba" onclick="open3DModal('${q.id}','video')">🎬 3D Video (Root-to-End)</button>
      </div>
      <div class="ans"><b>📖 Detailed Explanation (${curMarks}):</b>\n${q.ans}</div>
    </div>
  `).join('');
}

async function runExternalLab(){
  const q=(document.getElementById('extLabInp').value||'').trim();
  if(!q)return alert('Type any question first!');
  open3DModalCustom(q,'photo');
}

function open3DModal(qid,mode){
  const q=(S.qs||[]).find(x=>x.id===qid);
  if(!q)return;
  open3DModalCustom(q.q,mode,q.ans,q.sub);
}

async function open3DModalCustom(title,mode,baseAns='',subId=curSub){
  clearInterval(labTimer);
  const svgHTML=buildEducationalDiagram(title,subId);
  const fullDetail=baseAns||`1. [2 Marks Short]: ${title} का मुख्य सिद्धांत और परिभाषा।\n2. [5 Marks Detailed]: इसके मुख्य भाग, कार्यविधि और चित्र सहित वर्णन।\n3. [10 Marks Master]: संपूर्ण व्युत्पत्ति, उदाहरण और बोर्ड परीक्षा के मुख्य बिंदु।`;
  openModal('🔬 3D Interactive Visual Lab',`
    <div class="lab-tabs">
      <button class="bsm bp" onclick="switch3DTab('photo')">🧊 3D Photo</button>
      <button class="bsm ba" onclick="switch3DTab('video')">🎬 3D Video (Play)</button>
      <button class="bsm" style="background:#0284c7" onclick="speakTxt(document.getElementById('labDetailTxt').innerText)">🔊 Sound</button>
    </div>
    <div id="labVisualStage" class="lab-stage">
      <div id="labStatusTag" style="font-size:11px;color:#fde047;font-weight:800;margin-bottom:6px">🧊 NCERT LABELED DIAGRAM & PARTS</div>
      <div class="svg-wrap" id="labSvgBox">${svgHTML}</div>
      <div id="labStepBanner" style="margin-top:8px;font-size:12.5px;color:#bbf7d0;font-weight:700"></div>
    </div>
    <div class="ans" id="labDetailTxt" style="max-height:200px;overflow-y:auto"><b>📌 Topic: ${title}</b>\n\n${fullDetail}</div>
  `);
  window.switch3DTab=(m)=>{
    clearInterval(labTimer);
    const tag=document.getElementById('labStatusTag');
    const banner=document.getElementById('labStepBanner');
    const parts=document.querySelectorAll('#labSvgBox .anim-part');
    if(m==='photo'){
      tag.textContent='🧊 NCERT LABELED DIAGRAM & PARTS';
      banner.textContent='All parts labeled clearly according to Bihar Board NCERT textbook.';
      parts.forEach(p=>{p.style.opacity='1';p.style.transform='scale(1)';});
    }else{
      tag.textContent='🎬 LIVE ROOT-TO-END 3D WORKING VIDEO';
      parts.forEach(p=>{p.style.opacity='0.15';p.style.transition='all 0.6s ease';});
      const steps=[
        'Step 1 (Root / Origin): आधार और मुख्य स्रोत का निर्माण हो रहा है...',
        'Step 2 (Process / Mechanism): मुख्य भाग जुड़ रहे हैं और क्रियाविधि चल रही है...',
        'Step 3 (Angle & Output): अंतिम परिणाम और बोर्ड परीक्षा के मुख्य लेबल तैयार!'
      ];
      let st=0;
      const runStep=()=>{
        banner.textContent=steps[st%steps.length];
        parts.forEach((p,idx)=>{if(idx<=st)p.style.opacity='1';});
        st++;
        if(st>steps.length)st=0;
      };
      runStep();
      labTimer=setInterval(runStep,1800);
    }
  };
  switch3DTab(mode);
  if(!baseAns&&S.apiKey){
    const det=document.getElementById('labDetailTxt');
    det.innerHTML='⏳ AI generating 2 Marks, 5 Marks & 10 Marks detailed explanation...';
    const aiOut=await askGeminiAPI(`Explain "${title}" for Bihar Board Class 10th student in simple Hindi/English with: 1) Labeled Parts & Functions, 2) 2 Marks Answer, 3) 5 Marks Answer, 4) 10 Marks Deep Concept. Keep human body topics strictly decent and NCERT textbook appropriate.`);
    if(aiOut)det.innerHTML=`<b>📌 Topic: ${title}</b>\n\n${aiOut}`;
  }
}

function buildEducationalDiagram(title,subId){
  const t=title.toLowerCase();
  if(t.includes('पाचन')||t.includes('digest')||t.includes('हृदय')||t.includes('heart')||t.includes('मानव')||t.includes('human')){
    return `<svg viewBox="0 0 320 190" width="100%">
      <rect width="320" height="190" fill="#f8fafc" rx="10"/>
      <text x="160" y="18" font-size="11" font-weight="bold" text-anchor="middle" fill="#14532d">NCERT Textbook Schematic Diagram</text>
      <g class="anim-part"><rect x="125" y="30" width="70" height="28" rx="8" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/><text x="160" y="48" font-size="10" text-anchor="middle" fill="#052e16">1. प्रारंभिक भाग (Input)</text></g>
      <line x1="160" y1="58" x2="160" y2="82" stroke="#d97706" stroke-width="2.5"/>
      <g class="anim-part"><rect x="105" y="82" width="110" height="36" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text x="160" y="104" font-size="10" text-anchor="middle" fill="#451a03">2. मुख्य अंग / प्रक्रिया केंद्र</text></g>
      <line x1="160" y1="118" x2="160" y2="142" stroke="#15803d" stroke-width="2.5"/>
      <g class="anim-part"><rect x="115" y="142" width="90" height="30" rx="8" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/><text x="160" y="161" font-size="10" text-anchor="middle" fill="#1e3a8a">3. अवशोषण व परिणाम</text></g>
    </svg>`;
  }
  if(subId==='math'||t.includes('sin')||t.includes('cos')||t.includes('tan')||t.includes('त्रिकोण')){
    return `<svg viewBox="0 0 320 190" width="100%">
      <rect width="320" height="190" fill="#f8fafc" rx="10"/>
      <text x="160" y="18" font-size="11" font-weight="bold" text-anchor="middle" fill="#1d4ed8">Right Triangle & Trigonometry Angle View</text>
      <g class="anim-part"><line x1="80" y1="155" x2="240" y2="155" stroke="#15803d" stroke-width="3"/><text x="160" y="172" font-size="11" text-anchor="middle" fill="#14532d">आधार (Base - B)</text></g>
      <g class="anim-part"><line x1="80" y1="45" x2="80" y2="155" stroke="#dc2626" stroke-width="3"/><text x="45" y="105" font-size="11" text-anchor="middle" fill="#991b1b">लंब (P)</text></g>
      <g class="anim-part"><line x1="80" y1="45" x2="240" y2="155" stroke="#d97706" stroke-width="3"/><text x="175" y="92" font-size="11" text-anchor="middle" fill="#92400e">कर्ण (Hypotenuse - H)</text><text x="210" y="148" font-size="12" font-weight="bold" fill="#1d4ed8">θ</text></g>
    </svg>`;
  }
  return `<svg viewBox="0 0 320 190" width="100%">
    <rect width="320" height="190" fill="#f8fafc" rx="10"/>
    <text x="160" y="18" font-size="11" font-weight="bold" text-anchor="middle" fill="#14532d">Step-by-Step Root-to-End Concept Model</text>
