function openMockSetup(){
  if(S.mods&&S.mods.mock===false)return alert('Mock Test module is OFF in Control Room.');
  const opts='<option value="ALL">🌐 All Subjects Mix</option>'+(S.subs||[]).map(s=>`<option value="${s.id}">${s.name}</option>`).join('');
  openModal('⏱️ Pro Mock Test Setup',`
    <p style="font-size:13px;color:var(--m);margin-bottom:6px">Choose Subject:</p>
    <select id="mSub" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--b);margin-bottom:12px">${opts}</select>
    <button class="btn ba" onclick="startMock(true)">⚡ 10-Second Rapid Fire (10s / Q)</button>
    <button class="btn bp" style="margin-top:8px" onclick="startMock(false)">📝 Full Board Exam (10 Minutes)</button>
  `);
}

function startMock(rapid){
  const sub=document.getElementById('mSub').value;
  closeModal();
  let pool=(S.qs||[]).filter(q=>q.col==='Objective'&&(sub==='ALL'||q.sub===sub));
  if(!pool.length)return alert('No Objective questions available yet. Add questions first!');
  pool=pool.slice().sort(()=>Math.random()-0.5).slice(0,15);

  let idx=0,sc=0,sec=rapid?10:600;
  document.getElementById('mockHeadTitle').textContent=rapid?'⚡ 10s Rapid Fire':'📝 Full Board Exam';
  document.getElementById('mockSubmitWrap').style.display=rapid?'none':'block';
  showView('vMock');

  const draw=()=>{
    if(rapid){
      if(idx>=pool.length){endMock(sc,pool.length);return;}
      sec=10;
      const q=pool[idx];
      const opts=(q.opts&&q.opts.length)?q.opts:[q.ans,'None of these','Both A & B','All of these'];
      document.getElementById('mList').innerHTML=`
        <div class="item">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="pill">Question ${idx+1} / ${pool.length}</span>
            <span class="pill" style="background:rgba(220,38,38,.12);color:#dc2626">Score: ${sc*10}</span>
          </div>
          <div class="qtitle" style="font-size:16.5px">${q.q}</div>
          <div>${opts.map((o,i)=>`<button class="qz-opt" onclick="pickMock('${o.replace(/'/g,"\\'")}','${q.ans.replace(/'/g,"\\'")}')"><b>${['A','B','C','D'][i]}.</b> <span>${o}</span></button>`).join('')}</div>
        </div>`;
    }else{
      document.getElementById('mList').innerHTML=pool.map((q,i)=>{
        const opts=(q.opts&&q.opts.length)?q.opts:[q.ans,'None of these','Both A & B','All of these'];
        return`<div class="item">
          <span class="pill">Q.${i+1} • ${q.sub.toUpperCase()}</span>
          <div class="qtitle">${q.q}</div>
          ${opts.map((o,j)=>`<label style="display:block;padding:8px;margin-top:5px;background:var(--bg);border-radius:10px;font-weight:600"><input type="radio" name="mq_${i}" value="${o.replace(/"/g,'&quot;')}" data-ans="${q.ans.replace(/"/g,'&quot;')}"> ${['A','B','C','D'][j]}. ${o}</label>`).join('')}
        </div>`;
      }).join('');
    }
  };

  window.pickMock=(pick,cor)=>{
    if(pick===cor)sc++;
    idx++;
    draw();
  };

  window.endMock=(finalSc,totalQ)=>{
    clearInterval(mockTimer);
    if(finalSc===undefined){
      finalSc=0;totalQ=pool.length;
      document.querySelectorAll('#mList input:checked').forEach(r=>{
        if(r.value===r.dataset.ans)finalSc++;
      });
    }
    const pct=Math.round((finalSc/totalQ)*100);
    const pts=finalSc*10;
    allScore+=pts;
    S.todayCnt=(S.todayCnt||0)+finalSc;
    localStorage.setItem('bb27_all_sc',allScore);
    saveAll();
    const grade=pct>=80?'🏆 First Division (Distinction)':pct>=60?'🥇 First Division':pct>=45?'🥈 Second Division':'📚 Keep Practicing';
    openModal('🏆 Digital Result Card',`
      <div style="text-align:center;padding:8px 0">
        <div style="font-size:40px;margin-bottom:6px">${pct>=60?'🎉':'💪'}</div>
        <h2 style="font-size:28px;color:var(--p)">${finalSc} / ${totalQ}</h2>
        <p style="font-weight:800;margin:6px 0">${grade}</p>
        <div style="background:var(--bg);padding:12px;border-radius:14px;margin:10px 0;font-size:14px;line-height:1.7">
          <div><b>Accuracy:</b> ${pct}%</div>
          <div><b>Points Earned:</b> <span style="color:#16a34a">+${pts} pts</span></div>
          <div><b>All-Time Score:</b> ${allScore}</div>
        </div>
        <button class="btn bp" onclick="closeModal();goHome()">Done & Back to Home</button>
      </div>
    `);
  };

  clearInterval(mockTimer);
  mockTimer=setInterval(()=>{
    sec--;
    document.getElementById('mTimer').textContent=rapid?sec+'s':Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
    if(sec<=0){
      if(rapid){idx++;draw();}
      else endMock();
    }
  },1000);
  draw();
}
