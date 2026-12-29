/* Full Gemini API URL guaranteed active */
window.askGeminiAPI=async function(prompt,imgB64){
  if(!S.apiKey)return '';
  try{
    const parts=[{text:prompt}];
    if(imgB64){
      const b64=imgB64.includes(',')?imgB64.split(',')[1]:imgB64;
      if(b64)parts.push({inlineData:{mimeType:'image/jpeg',data:b64}});
    }
    const url='https://googleapis.com;
    const res=await fetch(url,{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({contents:[{parts}]})
    });
    const data=await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text||'';
  }catch(e){return '';}
};

let activeAdminTab='master';

function renderMasterRoom(tab){
  if(tab)activeAdminTab=tab;
  const host=document.getElementById('vAdmin');
  if(!host)return;

  const activeFileCnt=Object.values(S.files||DEF_FILES).filter(f=>f.active!==false).length;
  const totalFileCnt=Object.keys(S.files||DEF_FILES).length;

  let bodyHTML='';
  if(activeAdminTab==='master'){
    const m=S.mods||{quiz:true,lab:true,scan:true,mock:true,pyq:true,voice:true};
    const modList=[
      {k:'quiz',n:'🎯 Random LED Quiz'},
      {k:'lab',n:'🧊 3D Photo & Video Lab'},
      {k:'scan',n:'📸 Scan Doubt Camera/AI'},
      {k:'mock',n:'⏱️ 10s Rapid Mock Test'},
      {k:'pyq',n:'📄 2022–2026 PYQ & Model'},
      {k:'voice',n:'🔊 Voice Reader (Sound)'}
    ];
    bodyHTML=`
      <div class="rcard">
        <h3>⚡ 1-Click Master Feature Switchboard</h3>
        <p style="font-size:12px;color:#94a3b8;margin-bottom:8px">Turn any app feature ON or OFF globally in one click.</p>
        ${modList.map(x=>`
          <div class="frow">
            <b style="font-size:13.5px">${x.n}</b>
            <button class="bsm ${m[x.k]!==false?'bp':'bd'}" onclick="toggleAppFeature('${x.k}')">${m[x.k]!==false?'ACTIVE (ON)':'DISABLED (OFF)'}</button>
          </div>
        `).join('')}
      </div>

      <div class="rcard">
        <h3>🌐 Board Branding, Gemini AI &amp; Firebase Sync</h3>
        <input id="cfgName" value="${(S.name||'').replace(/"/g,'&quot;')}" placeholder="App Main Title (e.g. BIHAR BOARD 2027)">
        <input id="cfgSub" value="${(S.sub||'').replace(/"/g,'&quot;')}" placeholder="Subtitle">
        <input id="cfgLogo" value="${(S.logo||'🎓').replace(/"/g,'&quot;')}" placeholder="Header Emoji Logo (e.g. 🎓)">
        <input id="cfgNotice" value="${(S.notice||'').replace(/"/g,'&quot;')}" placeholder="Live Notice Banner Text">
        <input id="cfgKey" value="${(S.apiKey||'').replace(/"/g,'&quot;')}" placeholder="Google Gemini API Key (AIza...)">
        <input id="cfgFb" value="${(S.fbUrl||'').replace(/"/g,'&quot;')}" placeholder="Firebase Realtime Database URL (https://...)">
        <button type="button" class="btn bp" onclick="saveControlSettings()">💾 Save &amp; Sync Live</button>
      </div>

      <div class="rcard">
        <h3>🚀 Push Official Update to All Students</h3>
        <input id="cfgUpdMsg" value="${(S.updMsg||'New 2027 VVI Questions & 3D Lab Models Added!').replace(/"/g,'&quot;')}" placeholder="Update Message...">
        <button type="button" class="btn ba" onclick="pushOfficialUpdate()">📢 Push Official Update Popup (v${(S.updVer||0)+1})</button>
      </div>
    `;
  }else if(activeAdminTab==='ai'||activeAdminTab==='admin'){
    bodyHTML=typeof renderAIQuestionTab==='function'?renderAIQuestionTab():'<div class="rcard">Loading AI Commander...</div>';
  }else if(activeAdminTab==='editor'){
    bodyHTML=typeof renderEditorTab==='function'?renderEditorTab():'<div class="rcard">Loading Live Editor...</div>';
  }else if(activeAdminTab==='maint'){
    bodyHTML=typeof renderMaintenanceTab==='function'?renderMaintenanceTab():'<div class="rcard">Loading Maintenance...</div>';
  }

  host.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0 12px;border-bottom:1.5px solid #fbbf24;margin-bottom:12px">
      <button class="bbtn" onclick="goHome()">← Exit</button>
      <strong style="color:#fde047;font-size:15px">👑 ROYAL COMMAND CENTER</strong>
      <button class="bsm bd" onclick="ownerLogout()">🔒 Lock</button>
    </div>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;text-align:center">
      <div style="background:#111827;border:1px solid #334155;border-radius:12px;padding:8px">
        <small style="color:#94a3b8;font-size:10px">TOTAL Qs</small>
        <div style="font-size:16px;font-weight:900;color:#4ade80">${(S.qs||[]).length}</div>
      </div>
      <div style="background:#111827;border:1px solid #334155;border-radius:12px;padding:8px">
        <small style="color:#94a3b8;font-size:10px">FILES ACTIVE</small>
        <div style="font-size:16px;font-weight:900;color:#fbbf24">${activeFileCnt}/${totalFileCnt}</div>
      </div>
      <div style="background:#111827;border:1px solid #334155;border-radius:12px;padding:8px">
        <small style="color:#94a3b8;font-size:10px">CLOUD SYNC</small>
        <div style="font-size:13px;font-weight:900;color:${S.fbUrl?'#4ade80':'#f87171'}">${S.fbUrl?'● LIVE':'○ LOCAL'}</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:14px">
      <button class="bsm ${activeAdminTab==='master'?'ba':''}" style="${activeAdminTab!=='master'?'background:#1e293b':''}" onclick="renderMasterRoom('master')">👑 Control</button>
      <button class="bsm ${(activeAdminTab==='ai'||activeAdminTab==='admin')?'ba':''}" style="${(activeAdminTab!=='ai'&&activeAdminTab!=='admin')?'background:#1e293b':''}" onclick="renderMasterRoom('ai')">🤖 AI &amp; Add</button>
      <button class="bsm ${activeAdminTab==='editor'?'ba':''}" style="${activeAdminTab!=='editor'?'background:#1e293b':''}" onclick="renderMasterRoom('editor')">📝 Editor</button>
      <button class="bsm ${activeAdminTab==='maint'?'ba':''}" style="${activeAdminTab!=='maint'?'background:#1e293b':''}" onclick="renderMasterRoom('maint')">🛡️ Health</button>
    </div>

    ${bodyHTML}
  `;

  if(activeAdminTab==='editor'&&typeof renderSubjectQManager==='function')renderSubjectQManager();
}

function toggleAppFeature(key){
  if(!S.mods)S.mods={quiz:true,lab:true,scan:true,mock:true,pyq:true,voice:true};
  S.mods[key]=!(S.mods[key]!==false);
  saveAll();
  renderMasterRoom('master');
}

function saveControlSettings(){
  S.name=(document.getElementById('cfgName').value||'BIHAR BOARD 2027').trim();
  S.sub=(document.getElementById('cfgSub').value||'Class 10th Examination Preparation').trim();
  S.logo=(document.getElementById('cfgLogo').value||'🎓').trim();
  S.notice=(document.getElementById('cfgNotice').value||'').trim();
  S.apiKey=(document.getElementById('cfgKey').value||'').trim();
  S.fbUrl=(document.getElementById('cfgFb').value||'').trim().replace(/\/+$/,'');
  saveAll();
  renderHome();
  alert('✅ All Control Room Settings Saved & Synced!');
}

function pushOfficialUpdate(){
  S.updMsg=(document.getElementById('cfgUpdMsg').value||'New 2027 VVI Content Available!').trim();
  S.updVer=(S.updVer||0)+1;
  saveAll();
  renderMasterRoom('master');
  alert(`🚀 Official Update v${S.updVer} pushed! Every student will see the update banner.`);
}
