/* Final guaranteed full Gemini API URL patch */
window.askGeminiAPI=async function(prompt,imgB64){
  if(!S.apiKey)return '';
  try{
    const parts=[{text:prompt}];
    if(imgB64){
      const b64=imgB64.includes(',')?imgB64.split(',')[1]:imgB64;
      if(b64)parts.push({inlineData:{mimeType:'image/jpeg',data:b64}});
    }
    const endpoint='https://googleapis.com;
    const res=await fetch(endpoint,{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({contents:[{parts}]})
    });
    const data=await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text||'';
  }catch(e){return '';}
};

function applyAppUpdate(){
  S.seenVer=S.updVer||0;
  saveAll();
  const rib=document.getElementById('updRibbon');
  if(rib)rib.style.display='none';
  openModal('🚀 Official Update Installed!',`
    <div style="text-align:center;padding:8px 0">
      <div style="font-size:38px;margin-bottom:6px">🎉</div>
      <h3 style="color:var(--p);margin-bottom:6px">Version ${(S.updVer||1)}.0 Active</h3>
      <div class="ans" style="text-align:left">${S.updMsg||'Latest Bihar Board 2027 VVI Questions, 3D Visual Models & Study Tools are now live!'}</div>
      <button class="btn bp" style="margin-top:12px" onclick="closeModal()">Start Studying</button>
    </div>
  `);
}

function updateDailyStreak(){
  const today=new Date().toDateString();
  const lastDay=localStorage.getItem('bb27_last_day');
  if(lastDay!==today){
    const yesterday=new Date(Date.now()-86400000).toDateString();
    S.streak=(lastDay===yesterday)?(S.streak||1)+1:1;
    S.todayCnt=0;
    localStorage.setItem('bb27_last_day',today);
    saveAll();
  }
}

async function syncCloud(){
  if(!S.fbUrl)return;
  try{
    const base=S.fbUrl.replace(/\/+$/,'');
    const payload={
      name:S.name,sub:S.sub,logo:S.logo,notice:S.notice,
      updMsg:S.updMsg,updVer:S.updVer,mods:S.mods,
      subs:S.subs,qs:S.qs,files:S.files,customCode:S.customCode
    };
    await fetch(base+'/bb27_royal_live.json',{
      method:'PUT',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload)
    });
  }catch(e){}
}

async function pullCloud(){
  if(!S.fbUrl)return;
  try{
    const base=S.fbUrl.replace(/\/+$/,'');
    const res=await fetch(base+'/bb27_royal_live.json');
    const data=await res.json();
    if(data&&Array.isArray(data.subs)){
      S.name=data.name||S.name;
      S.sub=data.sub||S.sub;
      S.logo=data.logo||S.logo;
      S.notice=data.notice||S.notice;
      S.updMsg=data.updMsg||S.updMsg;
      S.updVer=data.updVer||S.updVer;
      if(data.mods)S.mods=data.mods;
      S.subs=data.subs;
      if(Array.isArray(data.qs))S.qs=data.qs;
      if(data.files)S.files=data.files;
      if(data.customCode)S.customCode=data.customCode;
      localStorage.setItem(S_KEY,JSON.stringify(S));
      if(typeof applyCustomOverrides==='function')applyCustomOverrides();
      renderHome();
      if(S.updVer>S.seenVer){
        const rib=document.getElementById('updRibbon');
        if(rib)rib.style.display='flex';
      }
    }
  }catch(e){}
}

window.addEventListener('DOMContentLoaded',()=>{
  updateDailyStreak();
  if(typeof applyCustomOverrides==='function')applyCustomOverrides();
  renderHome();
  pullCloud();
});
