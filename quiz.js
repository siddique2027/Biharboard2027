let shuffledQuiz=[];

function openCol(col){
  if(col==='Quiz'&&S.mods&&S.mods.quiz===false)return alert('Quiz module is OFF in Control Room.');
  if(col==='3D Lab'&&S.mods&&S.mods.lab===false)return alert('3D Lab module is OFF in Control Room.');
  curCol=col;qIdx=0;curScore=0;
  document.getElementById('listHeadTitle').textContent=curSubTitle+' • '+col;
  document.getElementById('splitBar').style.display=(col==='Subjective'||col==='3D Lab')?'flex':'none';
  document.getElementById('quizDigiBar').style.display=col==='Quiz'?'flex':'none';
  document.getElementById('labControlBar').style.display=col==='3D Lab'?'block':'none';
  document.getElementById('sInp').value='';

  if(col==='Quiz'){
    const base=(S.qs||[]).filter(q=>q.sub===curSub&&q.col==='Objective');
    shuffledQuiz=base.slice().sort(()=>Math.random()-0.5);
  }
  if(col==='3D Lab'&&typeof initLabControls==='function')initLabControls();
  renderQs();
  showView('vList');
}

function setMarks(m){
  curMarks=m;
  document.getElementById('sp2').classList.toggle('active',m==='2 Marks');
  document.getElementById('sp5').classList.toggle('active',m==='5 Marks');
  renderQs();
}

function renderQs(){
  const box=document.getElementById('qList');
  const term=(document.getElementById('sInp').value||'').toLowerCase().trim();

  if(curCol==='3D Lab'&&typeof renderLabList==='function'){renderLabList(term);return;}
  if(curCol==='Special'&&typeof renderSpecialList==='function'){renderSpecialList(term);return;}

  if(curCol==='Quiz'){
    document.getElementById('curScoreVal').textContent=String(curScore).padStart(3,'0');
    document.getElementById('allScoreVal').textContent=String(allScore).padStart(3,'0');
    let list=shuffledQuiz.slice();
    if(term)list=list.filter(q=>(q.q+q.ans).toLowerCase().includes(term));
    if(!list.length){box.innerHTML='<div class="item">No Quiz questions available in this section yet.</div>';return;}
    const item=list[qIdx%list.length],sv=bm.includes(item.id);
    const opts=(item.opts&&item.opts.length)?item.opts:[item.ans,'None of these','Both A & B','All of these'];
    box.innerHTML=`
    <div class="item" id="qzArena">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="pill">Random Q ${(qIdx%list.length)+1} / ${list.length}</span>
        <div style="display:flex;gap:6px">
          <button class="bsm" style="background:var(--bg);color:var(--t)" onclick="speakTxt(this.dataset.t)" data-t="${item.q.replace(/"/g,'')}">🔊</button>
          <button class="bsm" style="background:var(--bg);color:var(--t)" onclick="toggleBm('${item.id}')">${sv?'★ Saved':'☆ Save'}</button>
        </div>
      </div>
      <div class="qtitle" style="font-size:16.5px">${item.q}</div>
      <div>${opts.map((o,i)=>`<button class="qz-opt" onclick="ansQuiz(this,'${o.replace(/'/g,"\\'")}','${item.ans.replace(/'/g,"\\'")}')"><b>${['A','B','C','D'][i]}.</b> <span>${o}</span><span class="qz-chk" style="margin-left:auto"></span></button>`).join('')}</div>
      <div id="qzMsg" style="font-weight:900;margin-top:10px;font-size:15px"></div>
      <button class="btn bp" style="margin-top:12px" onclick="qIdx++;renderQs()">Next Random Question →</button>
    </div>`;
    return;
  }

  const targetCol=curCol==='Subjective'?curMarks:curCol;
  let list=(S.qs||[]).filter(q=>q.sub===curSub&&q.col===targetCol);
  if(term)list=list.filter(q=>(q.q+q.ans).toLowerCase().includes(term));
  if(!list.length){box.innerHTML='<div class="item">No questions available in this section yet.</div>';return;}

  box.innerHTML=list.map((q,i)=>{
    const sv=bm.includes(q.id);
    const body=q.col==='Objective'
      ?`<button class="bsm bp" onclick="this.nextElementSibling.style.display='block';this.remove()">👁️ Show Answer</button>
        <div class="ans" style="display:none">✅ <b>Correct Answer: ${q.ans}</b>${q.exp?'\n'+q.exp:''}</div>`
      :`<div class="ans">${q.ans}${q.exp?'\n\n<b>Exam Tip:</b> '+q.exp:''}</div>`;
    return`<div class="item">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="pill">#${i+1} • ${q.yr||'2027 VVI'}</span>
        <div style="display:flex;gap:6px">
          <button class="bsm" style="background:var(--bg);color:var(--t)" onclick="speakTxt(this.dataset.t)" data-t="${(q.q+'. '+q.ans).replace(/"/g,'')}">🔊</button>
          <button class="bsm" style="background:var(--bg);color:var(--t)" onclick="toggleBm('${q.id}')">${sv?'★':'☆'}</button>
        </div>
      </div>
      <div class="qtitle">${q.q}</div>
      ${body}
    </div>`;
  }).join('');
}

function ansQuiz(btn,pick,cor){
  const ar=document.getElementById('qzArena');
  if(!ar||ar.dataset.done)return;
  ar.dataset.done='1';
  const ok=(pick===cor);
  btn.classList.add(ok?'ok':'no');
  const chk=btn.querySelector('.qz-chk');if(chk)chk.textContent=ok?'✔':'✘';
  if(!ok){
    ar.querySelectorAll('.qz-opt').forEach(b=>{
      if(b.innerText.includes(cor)){b.classList.add('ok');const c2=b.querySelector('.qz-chk');if(c2)c2.textContent='✔';}
    });
  }
  const msg=document.getElementById('qzMsg');
  msg.style.color=ok?'#16a34a':'#dc2626';
  msg.textContent=ok?'🎉 Correct Answer! +10 Points':'❌ Wrong Answer! Correct: '+cor;
  if(ok){
    curScore+=10;allScore+=10;S.todayCnt=(S.todayCnt||0)+1;
    localStorage.setItem('bb27_all_sc',allScore);saveAll();burstDots(ar);
  }
  document.getElementById('curScoreVal').textContent=String(curScore).padStart(3,'0');
  document.getElementById('allScoreVal').textContent=String(allScore).padStart(3,'0');
}

function burstDots(el){
  const cols=['#22c55e','#fbbf24','#3b82f6','#ef4444','#a855f7'];
  for(let i=0;i<25;i++){
    const s=document.createElement('span');s.className='cdot';
    s.style.left=Math.random()*95+'%';s.style.top='10px';s.style.background=cols[i%cols.length];
    el.appendChild(s);setTimeout(()=>s.remove(),1150);
  }
}

function openJumpModal(){
  const list=shuffledQuiz;
  if(!list.length)return;
  openModal('⏰ Jump to Quiz Question','<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">'+list.map((_,i)=>`<button class="bsm bp" onclick="qIdx=${i};closeModal();renderQs()">${i+1}</button>`).join('')+'</div>');
}

function toggleBm(id){
  bm=bm.includes(id)?bm.filter(x=>x!==id):[...bm,id];
  localStorage.setItem('bb27_bm',JSON.stringify(bm));
  renderHome();
  if(document.getElementById('vList').classList.contains('active'))renderQs();
}
