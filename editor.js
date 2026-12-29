/* Full Gemini API URL auto-patch */
window.askGeminiAPI=async function(prompt,imgB64){
  if(!S.apiKey)return '';
  try{
    const parts=[{text:prompt}];
    if(imgB64){
      const b64=imgB64.includes(',')?imgB64.split(',')[1]:imgB64;
      if(b64)parts.push({inlineData:{mimeType:'image/jpeg',data:b64}});
    }
    const base='https://googleapis.com';
    const res=await fetch(base+encodeURIComponent(S.apiKey),{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({contents:[{parts}]})
    });
    const data=await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text||'';
  }catch(e){return '';}
};

function applyCustomOverrides(){
  document.querySelectorAll('.dyn-custom-mod').forEach(el=>el.remove());
  const map=S.customCode||{};
  Object.entries(map).forEach(([fname,code])=>{
    const fmeta=S.files&&S.files[fname];
    if(fmeta&&fmeta.active===false)return;
    if(!code||!code.trim())return;
    if(fname.endsWith('.css')){
      const st=document.createElement('style');
      st.className='dyn-custom-mod';
      st.textContent=code;
      document.head.appendChild(st);
    }else if(fname.endsWith('.js')){
      try{
        const sc=document.createElement('script');
        sc.className='dyn-custom-mod';
        sc.textContent=code;
        document.body.appendChild(sc);
      }catch(e){console.warn('Custom script error in',fname,e);}
    }
  });
}

function renderEditorTab(){
  const fileKeys=Object.keys(S.files||DEF_FILES);
  const selFile=window._editingFile||fileKeys[0]||'design.css';
  const curCode=(S.customCode&&S.customCode[selFile])||'';
  const subOpts=(S.subs||[]).map(s=>`<option value="${s.id}">${s.name} (${s.sub})</option>`).join('');

  return`
  <div class="rcard">
    <h3>📝 All-File Live Editor &amp; Customizer</h3>
    <p style="font-size:12px;color:#94a3b8;margin-bottom:8px">Select any app file to add live CSS/JS overrides or inspect its role. Changes apply immediately without rebuilding APK.</p>
    <select id="edFileSel" onchange="window._editingFile=this.value;renderMasterRoom('editor')">
      ${fileKeys.map(k=>`<option value="${k}" ${k===selFile?'selected':''}>📄 ${k} — ${(S.files[k]?.desc||'Custom File')}</option>`).join('')}
    </select>
    <textarea id="edFileCode" rows="6" placeholder="/* Write live CSS rules or JS functions for ${selFile} here... */">${curCode}</textarea>
    <div style="display:flex;gap:8px">
      <button type="button" class="btn bp" style="flex:1" onclick="saveFileOverride()">💾 Save &amp; Run Live</button>
      <button type="button" class="btn bd" style="width:110px" onclick="clearFileOverride()">Reset File</button>
    </div>
  </div>

  <div class="rcard">
    <h3>➕ Add New File / Remove Custom File</h3>
    <div style="display:flex;gap:8px">
      <input id="newModName" placeholder="e.g. extra_notes.js or theme2.css" style="flex:1">
      <button type="button" class="bsm ba" style="height:40px" onclick="createNewAppFile()">+ Add File</button>
    </div>
    <div style="margin-top:8px">
      ${fileKeys.map(k=>{
        const isCore=Boolean(DEF_FILES[k]);
        const active=S.files[k]?.active!==false;
        return`<div class="frow">
          <div style="font-size:12.5px"><b>${k}</b> <small style="color:#94a3b8">${isCore?'(Compulsory)':'(Custom)'}</small></div>
          <div style="display:flex;gap:5px">
            <button class="bsm ${active?'bp':'bd'}" onclick="toggleFileState('${k}')">${active?'ON':'OFF'}</button>
            ${isCore?'':`<button class="bsm bd" onclick="deleteCustomFile('${k}')">🗑️</button>`}
          </div>
        </div>`;
      }).join('')}
    </div>
  </div>

  <div class="rcard">
    <h3>✍️ Manual Question &amp; Subject Editor</h3>
    <select id="edSubSel" onchange="renderSubjectQManager()">${subOpts}</select>
    <div style="display:flex;gap:6px;margin-bottom:8px">
      <input id="edSubName" placeholder="English Name (e.g. Urdu)" style="flex:1">
      <input id="edSubLocal" placeholder="Hindi/Urdu Name (e.g. اردو)" style="flex:1">
      <input id="edSubIco" placeholder="🕌" style="width:54px;text-align:center">
    </div>
    <button type="button" class="btn" style="background:#1e293b;margin-bottom:10px" onclick="updateSubjectMeta()">✏️ Update Subject Name / Logo</button>

    <div style="border-top:1px solid #334155;padding-top:10px">
      <select id="edQCol"><option value="Objective">Objective</option><option value="2 Marks">2 Marks</option><option value="5 Marks">5 Marks</option><option value="Special">Special Format/Formula</option></select>
      <input id="edQText" placeholder="Enter Question...">
      <textarea id="edQAns" rows="2" placeholder="Enter Answer / Formula / Format..."></textarea>
      <input id="edQOpts" placeholder="For Objective only: Option A, Option B, Option C, Option D">
      <button type="button" class="btn ba" onclick="addSingleManualQ()">➕ Add Question Now</button>
    </div>
    <div id="edQListBox" style="margin-top:10px"></div>
  </div>`;
}

function saveFileOverride(){
  const fn=document.getElementById('edFileSel').value;
  const code=document.getElementById('edFileCode').value;
  if(!S.customCode)S.customCode={};
  S.customCode[fn]=code;
  saveAll();
  applyCustomOverrides();
  alert(`✅ ${fn} saved and applied live!`);
}

function clearFileOverride(){
  const fn=document.getElementById('edFileSel').value;
  if(S.customCode)delete S.customCode[fn];
  saveAll();
  applyCustomOverrides();
  renderMasterRoom('editor');
}

function createNewAppFile(){
  const raw=(document.getElementById('newModName').value||'').trim().replace(/\s+/g,'_');
  if(!raw)return alert('Enter a file name like notes.js or custom.css');
  const fn=(raw.endsWith('.js')||raw.endsWith('.css'))?raw:raw+'.js';
  if(!S.files)S.files=Object.assign({},DEF_FILES);
  S.files[fn]={type:fn.endsWith('.css')?'css':'js',active:true,desc:'Custom User Module'};
  window._editingFile=fn;
  saveAll();
  renderMasterRoom('editor');
}

function toggleFileState(fn){
  if(!S.files[fn])return;
  S.files[fn].active=!(S.files[fn].active!==false);
  saveAll();
  applyCustomOverrides();
  renderMasterRoom('editor');
}

function deleteCustomFile(fn){
  if(DEF_FILES[fn])return alert('Compulsory system files cannot be deleted, only turned ON/OFF.');
  if(!confirm(`Remove custom file ${fn}?`))return;
  delete S.files[fn];
  if(S.customCode)delete S.customCode[fn];
  saveAll();
  applyCustomOverrides();
  renderMasterRoom('editor');
}

function updateSubjectMeta(){
  const id=document.getElementById('edSubSel').value;
  const s=(S.subs||[]).find(x=>x.id===id);
  if(!s)return;
  const nm=document.getElementById('edSubName').value.trim();
  const lc=document.getElementById('edSubLocal').value.trim();
  const ic=document.getElementById('edSubIco').value.trim();
  if(nm)s.name=nm;
  if(lc)s.sub=lc;
  if(ic)s.ico=ic;
  saveAll();
  renderHome();
  alert('✅ Subject updated!');
  renderMasterRoom('editor');
}

function addSingleManualQ(){
  const sub=document.getElementById('edSubSel').value;
  const col=document.getElementById('edQCol').value;
  const q=document.getElementById('edQText').value.trim();
  const ans=document.getElementById('edQAns').value.trim();
  const rawOpts=document.getElementById('edQOpts').value.trim();
  if(!q||!ans)return alert('Enter both Question and Answer.');
  const opts=col==='Objective'?(rawOpts?rawOpts.split(',').map(x=>x.trim()).filter(Boolean):[ans,'विकल्प B','विकल्प C','विकल्प D']):[];
  S.qs.unshift({id:'man_'+Date.now(),sub,col,q,opts,ans,exp:'Added by Owner',yr:'2027'});
  saveAll();
  document.getElementById('edQText').value='';
  document.getElementById('edQAns').value='';
  document.getElementById('edQOpts').value='';
  renderSubjectQManager();
  alert('✅ Question added live!');
}

function deleteQuestionById(qid){
  S.qs=(S.qs||[]).filter(x=>x.id!==qid);
  saveAll();
  renderSubjectQManager();
}

function renderSubjectQManager(){
  const box=document.getElementById('edQListBox');
  const sel=document.getElementById('edSubSel');
  if(!box||!sel)return;
  const sub=sel.value;
  const s=(S.subs||[]).find(x=>x.id===sub);
  if(s){
    document.getElementById('edSubName').value=s.name;
    document.getElementById('edSubLocal').value=s.sub;
    document.getElementById('edSubIco').value=s.ico;
  }
  const list=(S.qs||[]).filter(x=>x.sub===sub);
  box.innerHTML=list.slice(0,25).map(x=>`
    <div class="frow">
      <div style="font-size:12px;flex:1"><b>[${x.col}]</b> ${x.q}</div>
      <button class="bsm bd" onclick="deleteQuestionById('${x.id}')">Del</button>
    </div>
  `).join('');
}
