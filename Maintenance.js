/* Ensure full Gemini API URL is 100% active */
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

function scanAndQuarantineDuplicates(){
  const seen=new Set();
  const clean=[];
  let moved=0;
  (S.qs||[]).forEach(item=>{
    const key=(item.sub+'|'+item.col+'|'+(item.q||'').trim().toLowerCase());
    if(seen.has(key)){
      quar.push(item);
      moved++;
    }else{
      seen.add(key);
      clean.push(item);
    }
  });
  S.qs=clean;
  saveAll();
  return moved;
}

function runAutoRepair(){
  let fixed=0;
  if(!Array.isArray(S.subs)||!S.subs.length){S.subs=DEF_SUBS.slice();fixed++;}
  if(!Array.isArray(S.qs)){S.qs=DEF_QS.slice();fixed++;}
  if(!S.files||typeof S.files!=='object'){S.files=Object.assign({},DEF_FILES);fixed++;}
  if(!S.mods){S.mods={quiz:true,lab:true,scan:true,mock:true,pyq:true,voice:true};fixed++;}

  S.qs=S.qs.filter(q=>q&&q.q&&q.ans).map((q,idx)=>{
    if(!q.id){q.id='fix_'+Date.now()+'_'+idx;fixed++;}
    if(q.col==='Objective'&&(!Array.isArray(q.opts)||q.opts.length<2)){
      q.opts=[q.ans,'विकल्प B','विकल्प C','विकल्प D'];
      fixed++;
    }
    return q;
  });

  const dups=scanAndQuarantineDuplicates();
  saveAll();
  alert(`🛡️ Auto-Repair Complete!\n• Structure Issues Fixed: ${fixed}\n• Duplicates Moved to Quarantine: ${dups}\n• Total Healthy Questions: ${S.qs.length}`);
  if(typeof renderMasterRoom==='function')renderMasterRoom('maint');
}

function restoreFromQuarantine(idx){
  const item=quar[idx];
  if(!item)return;
  quar.splice(idx,1);
  S.qs.unshift(item);
  saveAll();
  if(typeof renderMasterRoom==='function')renderMasterRoom('maint');
}

function clearQuarantine(){
  if(!confirm('Permanently delete all quarantined duplicates?'))return;
  quar=[];
  saveAll();
  if(typeof renderMasterRoom==='function')renderMasterRoom('maint');
}

function exportFullBackup(){
  const payload=JSON.stringify({exportedAt:new Date().toISOString(),S,quar},null,2);
  const blob=new Blob([payload],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download='biharboard2027_backup.json';
  a.click();
  URL.revokeObjectURL(url);
}

function importFullBackup(inp){
  const f=inp.files&&inp.files[0];
  if(!f)return;
  const r=new FileReader();
  r.onload=e=>{
    try{
      const parsed=JSON.parse(e.target.result);
      if(parsed&&parsed.S&&Array.isArray(parsed.S.qs)){
        S=Object.assign(S,parsed.S);
        if(Array.isArray(parsed.quar))quar=parsed.quar;
        saveAll();
        alert('✅ Full Backup Restored Successfully!');
        if(typeof renderMasterRoom==='function')renderMasterRoom('maint');
      }else alert('❌ Invalid backup file format.');
    }catch(err){alert('❌ Could not read backup JSON.');}
  };
  r.readAsText(f);
}

function renderMaintenanceTab(){
  return`
  <div class="rcard">
    <h3>🛡️ Self-Healing &amp; App Health Monitor</h3>
    <p style="font-size:12.5px;color:#94a3b8;margin-bottom:10px">Automatically repairs broken question cards, fixes missing options, and isolates duplicate questions.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;background:#090d16;padding:10px;border-radius:12px">
      <div><small style="color:#94a3b8">Healthy Questions</small><div style="font-size:18px;font-weight:900;color:#4ade80">${(S.qs||[]).length}</div></div>
      <div><small style="color:#94a3b8">Quarantined Dups</small><div style="font-size:18px;font-weight:900;color:#fbbf24">${quar.length}</div></div>
    </div>
    <button type="button" class="btn ba" onclick="runAutoRepair()">🔧 Run 1-Click Auto-Repair &amp; Duplicate Scan</button>
  </div>

  <div class="rcard">
    <h3>📦 Quarantine Box (${quar.length}) <button class="bsm bd" onclick="clearQuarantine()">Clear All</button></h3>
    ${quar.length?quar.map((q,i)=>`
      <div class="frow">
        <div style="font-size:12px;flex:1"><b>[${q.sub.toUpperCase()}]</b> ${q.q}</div>
        <button class="bsm bp" onclick="restoreFromQuarantine(${i})">Restore</button>
      </div>
    `).join(''):'<p style="font-size:12.5px;color:#94a3b8">No duplicate questions in quarantine. Database is clean!</p>'}
  </div>

  <div class="rcard">
    <h3>💾 Full App Vault Backup &amp; Restore</h3>
    <button type="button" class="btn bp" onclick="exportFullBackup()">⬇️ Download Full App Backup (.json)</button>
    <label class="btn" style="background:#1e293b;display:block;text-align:center;margin-top:8px;cursor:pointer">
      ⬆️ Restore From Backup File
      <input type="file" accept=".json" style="display:none" onchange="importFullBackup(this)">
    </label>
  </div>`;
}
