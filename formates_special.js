/* Ensure full Gemini API URL & default SVG diagram are 100% intact */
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

window.buildEducationalDiagram=function(title,subId){
  const t=(title||'').toLowerCase();
  if(t.includes('पाचन')||t.includes('digest')||t.includes('हृदय')||t.includes('heart')||t.includes('मानव')||t.includes('human')){
    return '<svg viewBox="0 0 320 190" width="100%"><rect width="320" height="190" fill="#f8fafc" rx="10"/><text x="160" y="18" font-size="11" font-weight="bold" text-anchor="middle" fill="#14532d">NCERT Textbook Schematic Diagram</text><g class="anim-part"><rect x="115" y="30" width="90" height="28" rx="8" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/><text x="160" y="48" font-size="10" text-anchor="middle" fill="#052e16">1. प्रारंभिक भाग (Input)</text></g><line x1="160" y1="58" x2="160" y2="82" stroke="#d97706" stroke-width="2.5"/><g class="anim-part"><rect x="100" y="82" width="120" height="36" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text x="160" y="104" font-size="10" text-anchor="middle" fill="#451a03">2. मुख्य अंग / प्रक्रिया केंद्र</text></g><line x1="160" y1="118" x2="160" y2="142" stroke="#15803d" stroke-width="2.5"/><g class="anim-part"><rect x="110" y="142" width="100" height="30" rx="8" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/><text x="160" y="161" font-size="10" text-anchor="middle" fill="#1e3a8a">3. अवशोषण व परिणाम</text></g></svg>';
  }
  if(subId==='math'||t.includes('sin')||t.includes('cos')||t.includes('tan')||t.includes('त्रिकोण')){
    return '<svg viewBox="0 0 320 190" width="100%"><rect width="320" height="190" fill="#f8fafc" rx="10"/><text x="160" y="18" font-size="11" font-weight="bold" text-anchor="middle" fill="#1d4ed8">Right Triangle &amp; Trigonometry Angle View</text><g class="anim-part"><line x1="80" y1="155" x2="240" y2="155" stroke="#15803d" stroke-width="3"/><text x="160" y="172" font-size="11" text-anchor="middle" fill="#14532d">आधार (Base - B)</text></g><g class="anim-part"><line x1="80" y1="45" x2="80" y2="155" stroke="#dc2626" stroke-width="3"/><text x="45" y="105" font-size="11" text-anchor="middle" fill="#991b1b">लंब (P)</text></g><g class="anim-part"><line x1="80" y1="45" x2="240" y2="155" stroke="#d97706" stroke-width="3"/><text x="175" y="92" font-size="11" text-anchor="middle" fill="#92400e">कर्ण (Hypotenuse - H)</text><text x="210" y="148" font-size="12" font-weight="bold" fill="#1d4ed8">θ</text></g></svg>';
  }
  return '<svg viewBox="0 0 320 190" width="100%"><rect width="320" height="190" fill="#f8fafc" rx="10"/><text x="160" y="18" font-size="11" font-weight="bold" text-anchor="middle" fill="#14532d">Step-by-Step Root-to-End Concept Model</text><g class="anim-part"><circle cx="65" cy="100" r="34" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/><text x="65" y="97" font-size="10" font-weight="bold" text-anchor="middle">1. जड़/आधार</text><text x="65" y="110" font-size="9" text-anchor="middle">(Origin)</text></g><line x1="99" y1="100" x2="126" y2="100" stroke="#d97706" stroke-width="2.5"/><g class="anim-part"><circle cx="160" cy="100" r="34" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text x="160" y="97" font-size="10" font-weight="bold" text-anchor="middle">2. क्रियाविधि</text><text x="160" y="110" font-size="9" text-anchor="middle">(Process)</text></g><line x1="194" y1="100" x2="221" y2="100" stroke="#1d4ed8" stroke-width="2.5"/><g class="anim-part"><circle cx="255" cy="100" r="34" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/><text x="255" y="97" font-size="10" font-weight="bold" text-anchor="middle">3. परिणाम</text><text x="255" y="110" font-size="9" text-anchor="middle">(Output)</text></g></svg>';
};

const SPECIAL_BANK={
  urdu:[
    {tag:'Khat Format (خط کا فارمیٹ)',q:'والد کے نام خط لکھنے کا صحیح بورڈ فارمیٹ (امتحان کی فیس کے لیے)',f:'امتحان ہال (پٹنہ)\nمورخہ: 15 فروری 2027ء\n\nمحترم والد صاحب،\nالسلام علیکم ورحمۃ اللہ وبرکاتہ!\n\nمزاج گرامی بخیر، بعد سلام مسنون عرض یہ ہے کہ میرا میٹرک کا امتحان قریب آ گیا ہے اور امتحان فارم جمع کرنے کے لیے 1500 روپے کی ضرورت ہے۔ براہ کرم جلد از جلد رقم ارسال فرمائیں۔ والدہ محترمہ کی خدمت میں آداب۔\n\nفقط: آپ کا فرمانبردار بیٹا / بیٹی\nنام: الف ب ج'},
    {tag:'Mazmoon / Lekh (مضمون)',q:'وقت کی پابندی (Time Discipline) پر مختصر اور جامع مضمون',f:'تعارف: وقت اللہ تعالیٰ کی دی ہوئی سب سے قیمتی دولت ہے۔ جو وقت گزرتا ہے وہ کبھی واپس نہیں آتا۔\nاہمیت: سورج، چاند اور ستارے سب وقت کے پابند ہیں۔ کامیاب طالب علم ہمیشہ وقت کی قدر کرتے ہیں۔\nنتیجہ: ہمیں ہر کام وقت پر کرنے کی عادت ڈالنی چاہیے تاکہ زندگی میں کامیابی مل سکے۔'},
    {tag:'Zid, Wahid-Jama & Muhaware',q:'اہم الفاظ و اضداد (Zid)، واحد-جمع اور محاورات',f:'• اضداد (Opposite): نور — ظلمت | آغاز — انجام | علم — جہل | وفا — جفا | ترقی — تنزلی\n• واحد-جمع: کتاب — کتب | خبر — اخبار | شعر — اشعار | عالم — علماء | مسجد — مساجد\n• محاورات: آنکھیں بچھانا (بہت عزت کرنا) | باغ باغ ہونا (بہت خوش ہونا) | تارے گننا (نیند نہ آنا)'}
  ],
  nonhindi:[
    {tag:'आवेदन-पत्र फ़ॉर्मेट',q:'प्रधानाध्यापक के पास दो दिनों के अवकाश हेतु आवेदन-पत्र का सही फ़ॉर्मेट',f:'सेवा में,\nश्रीमान प्रधानाध्यापक महोदय,\nउच्च विद्यालय, पटना।\n\nविषय: दो दिनों के अवकाश हेतु आवेदन-पत्र।\n\nमहाशय,\nसविनय निवेदन यह है कि कल शाम से मुझे तेज़ बुखार है, जिसके कारण मैं विद्यालय आने में असमर्थ हूँ। अतः श्रीमान से प्रार्थना है कि मुझे दिनांक 15/02/2027 से 16/02/2027 तक दो दिनों की छुट्टी देने की कृपा करें।\n\nआपका आज्ञाकारी छात्र/छात्रा\nनाम: क ख ग | वर्ग: 10वीं'},
    {tag:'निबंध (Essay)',q:'अनुशासन (Discipline) पर बोर्ड परीक्षा स्तरीय निबंध',f:'1. प्रस्तावना: नियमों का पालन करते हुए जीवन जीना ही अनुशासन है।\n2. छात्र जीवन में महत्व: अनुशासित छात्र समय का सदुपयोग कर परीक्षा में सर्वोच्च अंक प्राप्त करते हैं।\n3. उपसंहार: अनुशासन ही देश और व्यक्ति को महान बनाता है।'},
    {tag:'हिंदी व्याकरण (Grammar)',q:'विलोम शब्द, पर्यायवाची, संधि और मुहावरे',f:'• विलोम: आदान — प्रदान | उदय — अस्त | अनुराग — विराग | साक्षर — निरक्षर\n• पर्यायवाची: कमल — पंकज, नीरज | सूर्य — दिनकर, भास्कर | जल — नीर, वारि\n• मुहावरे: नौ दो ग्यारह होना (भाग जाना) | आँखों का तारा (बहुत प्यारा)'}
  ],
  math:[
    {tag:'त्रिकोणमिति स्पेशल (10th + 11th Formulas)',q:'त्रिकोणमिति (Trigonometry) के कक्षा 10वीं व 11वीं के सभी सूत्र एक साथ',f:'【कक्षा 10वीं के मुख्य सूत्र】\n• sin θ = P/H, cos θ = B/H, tan θ = P/B\n• sin²θ + cos²θ = 1\n• sec²θ - tan²θ = 1\n• cosec²θ - cot²θ = 1\n• sin(90° - θ) = cos θ, tan(90° - θ) = cot θ\n\n【कक्षा 11वीं के एडवांस सूत्र (10 Marks Proof में उपयोगी)】\n• sin(A + B) = sin A·cos B + cos A·sin B\n• cos(A + B) = cos A·cos B - sin A·sin B\n• sin 2θ = 2 sin θ·cos θ\n• cos 2θ = cos²θ - sin²θ = 1 - 2sin²θ = 2cos²θ - 1'},
    {tag:'10 Marks VVI Proof Question',q:'[10 Marks VVI] सिद्ध करें कि: √((1 + sin A) / (1 - sin A)) = sec A + tan A',f:'हल (Step-by-Step):\nLHS = √((1 + sin A) / (1 - sin A))\nअंश और हर में (1 + sin A) से गुणा करने पर:\n= √((1 + sin A)² / (1 - sin²A))\nचूँकि 1 - sin²A = cos²A\n= (1 + sin A) / cos A\n= (1 / cos A) + (sin A / cos A)\n= sec A + tan A = RHS (सिद्ध हुआ)।'},
    {tag:'All Maths Formula Pocket Sheet',q:'बीजगणित, क्षेत्रमिति, निर्देशांक ज्यामिति और सांख्यिकी के सभी सूत्र',f:'• द्विघात सूत्र: x = [-b ± √(b² - 4ac)] / 2a\n• समांतर श्रेणी (AP): aₙ = a + (n - 1)d | Sₙ = n/2 [2a + (n - 1)d]\n• दूरी सूत्र: √[(x₂ - x₁)² + (y₂ - y₁)²]\n• वृत्त का क्षेत्रफल = πr², परिधि = 2πr\n• गोले का आयतन = (4/3)πr³, बेलन का आयतन = πr²h\n• माध्यक = l + [(N/2 - cf) / f] × h'}
  ],
  sci:[
    {tag:'Physics Formulas (भौतिकी के सूत्र)',q:'प्रकाश, विद्युत और ऊर्जा के सभी महत्वपूर्ण सूत्र',f:'• दर्पण सूत्र: 1/v + 1/u = 1/f (जहाँ f = R/2)\n• लेंस सूत्र: 1/v - 1/u = 1/f | लेंस की क्षमता P = 1/f (मीटर में)\n• ओम का नियम: V = IR | श्रेणीक्रम R = R₁ + R₂ | समांतरक्रम 1/R = 1/R₁ + 1/R₂\n• विद्युत शक्ति P = VI = I²R = V²/R | ऊष्मा H = I²Rt'},
    {tag:'Chemistry Formulas (रासायनिक सूत्र)',q:'बोर्ड परीक्षा में बार-बार पूछे जाने वाले रासायनिक सूत्र',f:'• साधारण नमक: NaCl | धोने का सोडा: Na₂CO₃·10H₂O\n• बेकिंग सोडा: NaHCO₃ | विरंजक चूर्ण: CaOCl₂\n• प्लास्टर ऑफ पेरिस: CaSO₄·½H₂O | जिप्सम: CaSO₄·2H₂O\n• संगमरमर / चूना पत्थर: CaCO₃ | ग्लूकोज: C₆H₁₂O₆'}
  ],
  sst:[
    {tag:'History Important Dates (इतिहास की तिथियाँ)',q:'बिहार बोर्ड सामाजिक विज्ञान की सबसे महत्वपूर्ण तिथियाँ व सूत्र',f:'• 1789: फ्रांसीसी क्रांति | 1848: कार्ल मार्क्स का कम्युनिस्ट घोषणापत्र\n• 1917: रूसी बोल्शेविक क्रांति | 1919: जालियाँवाला बाग हत्याकांड\n• 1920: असहयोग आंदोलन | 1930: सविनय अवज्ञा (दांडी यात्रा)\n• 1942: भारत छोड़ो आंदोलन | 1950: भारतीय संविधान लागू\n• 1973: चिपको आंदोलन | 2005: सूचना का अधिकार (RTI) लागू'}
  ],
  eng:[
    {tag:'Application Box Format',q:'Application to the Principal for Sick Leave (Official Format)',f:'To,\nThe Principal,\nHigh School, Patna.\n\nSubject: Application for two days\' sick leave.\n\nSir,\nMost humbly and respectfully I beg to state that I have been suffering from high fever since last night. Therefore, I am unable to attend my classes.\nKindly grant me leave for two days from 15/02/2027 to 16/02/2027.\n\nYours obediently,\nName: X Y Z | Class: X'},
    {tag:'Essay & Grammar Rules',q:'Important Essays & Tense / Voice / Narration Quick Rules',f:'• Active to Passive: Object + is/am/are/was/were + V3 + by + Subject\n• VVI Essays: 1) Discipline, 2) My Aim in Life, 3) Importance of Trees\n• Antonyms: Ancient — Modern | Boon — Curse | Victory — Defeat'}
  ]
};

function renderSpecialList(term){
