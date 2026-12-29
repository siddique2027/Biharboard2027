/* Auto-patch for formats_special.js & Gemini base URL */
window.askGeminiAPI=async function(prompt,imgB64){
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
};

window.renderSpecialList=function(term){
  const box=document.getElementById('qList');
  const bank=(typeof SPECIAL_BANK!=='undefined'&&SPECIAL_BANK[curSub]?SPECIAL_BANK[curSub]:[]).map(x=>({q:x.q,ans:x.f,tag:x.tag}));
  const custom=(S.qs||[]).filter(q=>q.sub===curSub&&q.col==='Special').map(x=>({q:x.q,ans:x.ans,tag:x.yr||'Special Note'}));
  let list=[...bank,...custom];
  if(term)list=list.filter(x=>(x.q+x.ans+x.tag).toLowerCase().includes(term));
  if(!list.length){box.innerHTML='<div class="item">No special notes found.</div>';return;}
  box.innerHTML=list.map(x=>`
    <div class="item">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="pill">🌟 ${x.tag}</span>
        <button class="bsm" style="background:var(--bg);color:var(--t)" onclick="speakTxt(this.dataset.t)" data-t="${(x.q+'. '+x.ans).replace(/"/g,'')}">🔊 Sound</button>
      </div>
      <div class="qtitle">${x.q}</div>
      <div class="ans" style="border:1.5px dashed var(--p);background:rgba(20,83,45,.05)">${x.ans}</div>
    </div>
  `).join('');
};

const PYQ_BANK=[
  /* URDU 2022-2026 + 2027 MODEL */
  {sub:'urdu',yr:'2026',q:'[BSEB 2026] شبنم کمالی کہاں پیدا ہوئے؟',ans:'پوکھریرا (ضلع سیتامڑھی، بہار) میں 1938ء میں پیدا ہوئے۔'},
  {sub:'urdu',yr:'2025',q:'[BSEB 2025] سہیل عظیم آبادی کے پہلے افسانوی مجموعے کا نام کیا ہے؟',ans:'چار چہرے (1934ء)۔'},
  {sub:'urdu',yr:'2024',q:'[BSEB 2024] رقیہ بھابھی کس افسانے کا مرکزی کردار ہیں؟',ans:'افسانہ "بھابھی جان" (مصنف: سہیل عظیم آبادی)۔'},
  {sub:'urdu',yr:'2023',q:'[BSEB 2023] نثری نظم کی تعریف دو جملوں میں لکھیں۔',ans:'وہ نظم جس میں ردیف و قافیہ اور وزن کی پابندی نہ ہو بلکہ خیال اور جذبات کا تسلسل ہو، نثری نظم کہلاتی ہے۔'},
  {sub:'urdu',yr:'2022',q:'[BSEB 2022] غالب کا اصل نام اور تخلص کیا تھا؟',ans:'اصل نام مرزا اسد اللہ خاں اور تخلص غالب تھا۔'},
  {sub:'urdu',yr:'2027',q:'[Model Set 2027] قمر جہاں کی پیدائش کب اور کہاں ہوئی؟',ans:'1951ء یا 1952ء میں ضلع سمستی پور (بہار) کے مردم خیز گاؤں میں ہوئی۔'},

  /* NON-HINDI 2022-2026 + 2027 MODEL */
  {sub:'nonhindi',yr:'2026',q:'[BSEB 2026] "तू ज़िन्दा है तो..." कविता के कवि कौन हैं?',ans:'शंकर शैलेन्द्र।'},
  {sub:'nonhindi',yr:'2025',q:'[BSEB 2025] हामिद ने मेले से चिमटा ही क्यों खरीदा?',ans:'क्योंकि रोटी सेंकते समय उसकी दादी अमीना की उँगलियाँ तवे से जल जाती थीं।'},
  {sub:'nonhindi',yr:'2024',q:'[BSEB 2024] कर्मवीर की क्या पहचान है?',ans:'कर्मवीर कठिन से कठिन परिस्थितियों में भी घबराते नहीं और काम को पूरा करके ही दम लेते हैं।'},
  {sub:'nonhindi',yr:'2023',q:'[BSEB 2023] बालगोबिन भगत किसके आदर्शों पर चलते थे?',ans:'कबीरदास के आदर्शों पर।'},
  {sub:'nonhindi',yr:'2022',q:'[BSEB 2022] हुंडरू का जलप्रपात किस राज्य में स्थित है?',ans:'झारखंड राज्य (राँची के निकट) में।'},
  {sub:'nonhindi',yr:'2027',q:'[Model Set 2027] विक्रमशिला विश्वविद्यालय की स्थापना किसने की थी?',ans:'पाल वंश के राजा धर्मपाल ने।'},

  /* MATHEMATICS 2022-2026 + 2027 MODEL */
  {sub:'math',yr:'2026',q:'[BSEB 2026] यदि द्विघात बहुपद x² - 5x + 6 के शून्यक α और β हों, तो α + β का मान ज्ञात करें।',ans:'α + β = -b/a = -(-5)/1 = 5।'},
  {sub:'math',yr:'2025',q:'[BSEB 2025] दो समरूप त्रिभुजों की भुजाएँ 4:9 के अनुपात में हैं, तो उनके क्षेत्रफलों का अनुपात क्या होगा?',ans:'(4)² : (9)² = 16 : 81।'},
  {sub:'math',yr:'2024',q:'[BSEB 2024] बिंदु (3, 4) की मूल बिंदु (0, 0) से दूरी ज्ञात करें।',ans:'दूरी = √(3² + 4²) = √(9 + 16) = √25 = 5 इकाई।'},
  {sub:'math',yr:'2023',q:'[BSEB 2023] AP: 2, 7, 12, ... का 10वाँ पद ज्ञात करें।',ans:'a₁₀ = a + 9d = 2 + 9(5) = 47।'},
  {sub:'math',yr:'2022',q:'[BSEB 2022] sec²A - tan²A का मान क्या होता है?',ans:'1 (एक)।'},
  {sub:'math',yr:'2027',q:'[Model Set 2027] यदि किसी वृत्त की परिधि और क्षेत्रफल संख्यात्मक रूप से बराबर हों, तो वृत्त की त्रिज्या क्या होगी?',ans:'2πr = πr² ⇒ r = 2 मात्रक।'},

  /* SCIENCE 2022-2026 + 2027 MODEL */
  {sub:'sci',yr:'2026',q:'[BSEB 2026] विद्युत धारा का SI मात्रक क्या होता है?',ans:'एम्पियर (Ampere - A)।'},
  {sub:'sci',yr:'2025',q:'[BSEB 2025] अवतल दर्पण के दो प्रमुख उपयोग लिखें।',ans:'1. हजामत (दाढ़ी) बनाने में। 2. मोटरगाड़ियों के हेडलाइट व सर्चलाइट में।'},
  {sub:'sci',yr:'2024',q:'[BSEB 2024] प्रकाश संश्लेषण का रासायनिक समीकरण लिखें।',ans:'6CO₂ + 12H₂O —(सूर्य का प्रकाश / क्लोरोफिल)→ C₆H₁₂O₆ + 6O₂ + 6H₂O'},
  {sub:'sci',yr:'2023',q:'[BSEB 2023] चिप्स की थैली में कौन-सी गैस भरी जाती है और क्यों?',ans:'नाइट्रोजन (N₂) गैस भरी जाती है ताकि चिप्स का उपचयन (विकृतगंधिता) न हो।'},
  {sub:'sci',yr:'2022',q:'[BSEB 2022] नेत्र की समंजन क्षमता से क्या अभिप्राय है?',ans:'अभिनेत्र लेंस की वह क्षमता जिसके कारण वह अपनी फोकस दूरी को समायोजित करके निकट और दूर की वस्तुओं को स्पष्ट देख पाता है।'},
  {sub:'sci',yr:'2027',q:'[Model Set 2027] उदासीनीकरण अभिक्रिया क्या है? एक उदाहरण दें।',ans:'अम्ल और क्षारक की अभिक्रिया से लवण तथा जल बनने की क्रिया को उदासीनीकरण कहते हैं। जैसे: HCl + NaOH → NaCl + H₂O।'},

  /* SOCIAL SCIENCE 2022-2026 + 2027 MODEL */
  {sub:'sst',yr:'2026',q:'[BSEB 2026] "वार एंड पीस" (War and Peace) किसकी रचना है?',ans:'लियो टॉल्स्टॉय।'},
  {sub:'sst',yr:'2025',q:'[BSEB 2025] जालियाँवाला बाग हत्याकांड कब हुआ था?',ans:'13 अप्रैल 1919 ई. को अमृतसर में।'},
  {sub:'sst',yr:'2024',q:'[BSEB 2024] काली मिट्टी किस फसल के लिए सर्वाधिक उपयुक्त है?',ans:'कपास की खेती के लिए (इसे रेगुर मिट्टी भी कहते हैं)।'},
  {sub:'sst',yr:'2023',q:'[BSEB 2023] बिहार का शोक किस नदी को कहा जाता है?',ans:'कोसी नदी को।'},
  {sub:'sst',yr:'2022',q:'[BSEB 2022] भारत में वित्तीय वर्ष कब से कब तक होता है?',ans:'1 अप्रैल से 31 मार्च तक।'},
  {sub:'sst',yr:'2027',q:'[Model Set 2027] सूचना का अधिकार (RTI) आंदोलन की शुरुआत किस राज्य से हुई?',ans:'राजस्थान राज्य से।'},

  /* ENGLISH 2022-2026 + 2027 MODEL */
  {sub:'eng',yr:'2026',q:'[BSEB 2026] Who wrote the poem "God Made the Country"?',ans:'William Cowper.'},
  {sub:'eng',yr:'2025',q:'[BSEB 2025] What was the name of the squirrel in Mahadevi Verma\'s story "Gillu"?',ans:'Gillu.'},
  {sub:'eng',yr:'2024',q:'[BSEB 2024] Who is the author of "Acceptance Speech"?',ans:'Aung San Suu Kyi.'},
  {sub:'eng',yr:'2023',q:'[BSEB 2023] Where did the old woman live in "Once Upon a Time"?',ans:'In a small house outside of town (by Toni Morrison).'},
  {sub:'eng',yr:'2022',q:'[BSEB 2022] Who was Mr. Gessler in the story "Quality"?',ans:'A dedicated German shoemaker living in London.'},
  {sub:'eng',yr:'2027',q:'[Model Set 2027] What is the main theme of "The Unity of Indian Culture"?',ans:'Toleration and the harmonious blending of diverse cultures in India (by Humayun Kabir).'}
];

function openPYQHub(){
  if(S.mods&&S.mods.pyq===false)return alert('PYQ module is OFF in Control Room.');
  document.getElementById('pyqHeadTitle').textContent='📄 2022–2026 PYQ Papers';
  document.getElementById('pyqSubFilter').innerHTML='<option value="ALL">🌐 All Subjects</option>'+(S.subs||[]).map(s=>`<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('pyqYrFilter').value='ALL';
  renderPYQList();
  showView('vPYQ');
}

function openModel27(){
  document.getElementById('pyqHeadTitle').textContent='🏛️ Official Model Set 2027';
  document.getElementById('pyqSubFilter').innerHTML='<option value="ALL">🌐 All Subjects</option>'+(S.subs||[]).map(s=>`<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('pyqYrFilter').value='2027';
  renderPYQList();
  showView('vPYQ');
}

function renderPYQList(){
  const sub=document.getElementById('pyqSubFilter').value;
  const yr=document.getElementById('pyqYrFilter').value;
  const customPYQ=(S.qs||[]).filter(q=>q.col==='PYQ'||q.yr==='2027');
  const all=[...PYQ_BANK,...customPYQ];
  const list=all.filter(q=>(sub==='ALL'||q.sub===sub)&&(yr==='ALL'||String(q.yr)===yr));
  const box=document.getElementById('pyqListBox');
  if(!list.length){box.innerHTML='<div class="item">No board papers found for this filter.</div>';return;}
  box.innerHTML=list.map(q=>`
    <div class="item">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="pill">${q.sub.toUpperCase()} • ${q.yr==='2027'?'Model 2027':'Year '+q.yr}</span>
        <button class="bsm" style="background:var(--bg);color:var(--t)" onclick="speakTxt(this.dataset.t)" data-t="${(q.q+'. '+q.ans).replace(/"/g,'')}">🔊 Sound</button>
      </div>
      <div class="qtitle">${q.q}</div>
      <div class="ans">✅ <b>Board Answer:</b> ${q.ans}</div>
    </div>
  `).join('');
}

function openDaily5(){
  const pool=(S.qs||[]).filter(q=>q.col==='Objective').slice(0,5);
  openModal('🏆 Daily 5 VVI Questions',pool.map((q,i)=>`<div style="padding:10px 0;border-bottom:1px solid var(--b)"><b>${i+1}. [${q.sub.toUpperCase()}] ${q.q}</b><div style="color:#16a34a;margin-top:4px;font-weight:700">✅ Ans: ${q.ans}</div></div>`).join('')+'<button class="btn bp" style="margin-top:10px" onclick="closeModal()">Got It!</button>');
}

function openSavedHub(){
  const list=(S.qs||[]).filter(q=>bm.includes(q.id));
  openModal('⭐ Saved Vault ('+list.length+')',list.length?list.map((q,i)=>`<div style="padding:10px 0;border-bottom:1px solid var(--b)"><b>${i+1}. ${q.q}</b><div style="color:#16a34a;margin-top:4px">Ans: ${q.ans}</div></div>`).join(''):'<p style="color:var(--m)">No bookmarked questions yet. Tap ☆ on any question to save it here.</p>');
}

function openTopperTips(){
