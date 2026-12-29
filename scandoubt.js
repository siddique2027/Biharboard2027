function openScanView(){
  if(S.mods&&S.mods.scan===false)return alert('Scan Doubt module is OFF in Control Room.');
  scanImgB64='';
  const prev=document.getElementById('scanPrev');
  const ans=document.getElementById('scanAns');
  const txt=document.getElementById('scanTxt');
  if(prev)prev.style.display='none';
  if(ans)ans.style.display='none';
  if(txt)txt.value='';
  showView('vScan');
}

function closeScanView(){
  stopScanCam();
  goHome();
}

async function startScanCam(){
  try{
    stopScanCam();
    scanCamStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});
    const vid=document.getElementById('scanVid');
    vid.srcObject=scanCamStream;
    vid.style.display='block';
    document.getElementById('snapBtn').style.display='block';
  }catch(e){
    alert('Camera permission blocked or unavailable. Please use Upload Photo or type your question.');
  }
}

function snapScanCam(){
  const vid=document.getElementById('scanVid');
  if(!vid||!vid.videoWidth)return;
  const c=document.createElement('canvas');
  c.width=vid.videoWidth;
  c.height=vid.videoHeight;
  c.getContext('2d').drawImage(vid,0,0);
  scanImgB64=c.toDataURL('image/jpeg',0.75);
  const prev=document.getElementById('scanPrev');
  prev.src=scanImgB64;
  prev.style.display='block';
  stopScanCam();
}

function stopScanCam(){
  if(scanCamStream){
    scanCamStream.getTracks().forEach(t=>t.stop());
    scanCamStream=null;
  }
  const vid=document.getElementById('scanVid');
  const snap=document.getElementById('snapBtn');
  if(vid)vid.style.display='none';
  if(snap)snap.style.display='none';
}

function previewScan(inp){
  const f=inp.files&&inp.files[0];
  if(!f)return;
  const r=new FileReader();
  r.onload=e=>{
    scanImgB64=e.target.result;
    const prev=document.getElementById('scanPrev');
    prev.src=scanImgB64;
    prev.style.display='block';
  };
  r.readAsDataURL(f);
}

async function solveDoubtNow(){
  const q=(document.getElementById('scanTxt').value||'').trim();
  const box=document.getElementById('scanAns');
  if(!q&&!scanImgB64)return alert('Please capture/upload a photo or type your question first.');
  box.style.display='block';
  box.innerHTML='⏳ Analyzing question & generating step-by-step Bihar Board solution...';

  if(S.apiKey){
    try{
      const parts=[{text:'You are a Bihar Board Class 10 expert tutor. Give a clear, exam-ready step-by-step solution (2/5 marks style) in simple Hindi/English/Urdu as appropriate. Question: '+(q||'Solve the question shown in this image.')}];
      if(scanImgB64){
        const b64=scanImgB64.split(',')[1]||'';
        if(b64)parts.push({inlineData:{mimeType:'image/jpeg',data:b64}});
      }
      const apiBase='https://googleapis.com';
      const res=await fetch(apiBase+encodeURIComponent(S.apiKey),{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({contents:[{parts}]})
      });
      const data=await res.json();
      const out=data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if(out){
        box.innerHTML='✨ <b>AI Step-by-Step Solution:</b>\n'+out;
        return;
      }
    }catch(e){}
  }

  const match=(S.qs||[]).find(item=>q&&(item.q.toLowerCase().includes(q.toLowerCase())||q.toLowerCase().split(' ').some(w=>w.length>3&&item.q.toLowerCase().includes(w))));
  if(match){
    box.innerHTML='✅ <b>Matched From Question Bank:</b>\n<b>Q:</b> '+match.q+'\n<b>Ans:</b> '+match.ans+(match.exp?'\n<b>Tip:</b> '+match.exp:'');
    return;
  }

  box.innerHTML='📘 <b>Exam-Ready Guidance:</b>\n1. Identify the given values, formula, or textbook concept.\n2. Write clean step-by-step derivations or 4–5 bullet points for Subjective exams.\n3. Highlight the final answer in a box.\n\n<i>Tip: Add your Gemini API key in Master Control Room for live photo OCR answers.</i>';
}
