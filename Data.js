const PIN_HASH='2707',S_KEY='bb27_royal_v3',Q_KEY='bb27_quar_v3';

const DEF_SUBS=[
  {id:'urdu',name:'Urdu',sub:'اردو',ico:'☪️',desc:'Objective, Subjective, Khat, Mazmoon, Zid & 5-Yr PYQ'},
  {id:'nonhindi',name:'Non-Hindi',sub:'नॉन-हिंदी',ico:'📖',desc:'Kislay, Objective, 2 & 5 Marks, Patra & Nibandh'},
  {id:'math',name:'Mathematics',sub:'गणित',ico:'📐',desc:'Trigonometry (10th+11th), Formulas, Objective & Subjective'},
  {id:'sci',name:'Science',sub:'विज्ञान',ico:'🔬',desc:'Physics, Chemistry, Biology, Formulas & 3D Lab'},
  {id:'sst',name:'Social Science',sub:'सामाजिक विज्ञान',ico:'🌍',desc:'History, Geography, Civics, Economics & Dates'},
  {id:'eng',name:'English',sub:'अंग्रेज़ी',ico:'🔤',desc:'Prose, Poetry, Grammar, Application & Essay'}
];

const DEF_QS=[
  {id:'u1',sub:'urdu',col:'Objective',q:'حمد کس کی تعریف میں لکھی جاتی ہے؟',opts:['رسول ﷺ','اللہ تعالیٰ','استاد','والدین'],ans:'اللہ تعالیٰ',exp:'حمد میں اللہ تعالیٰ کی حمد و ثنا بیان کی جاتی ہے۔',yr:'2025'},
  {id:'u2',sub:'urdu',col:'2 Marks',q:'حمد اور نعت میں کیا فرق ہے؟ (2 نمبر)',opts:[],ans:'حمد اس نظم کو کہتے ہیں جس میں اللہ تعالیٰ کی تعریف و توصیف بیان کی جائے، جبکہ نعت اس نظم کو کہتے ہیں جس میں حضور اکرم ﷺ کی تعریف بیان کی جائے۔',exp:'بہار بورڈ 2027 VVI سوال۔',yr:'2024'},
  {id:'nh1',sub:'nonhindi',col:'Objective',q:'ईदगाह कहानी के लेखक कौन हैं?',opts:['प्रेमचंद','रामवृक्ष बेनीपुरी','फणीश्वरनाथ रेणु','अरुण कमल'],ans:'प्रेमचंद',exp:'ईदगाह मुंशी प्रेमचंद की अमर कहानी है।',yr:'2025'},
  {id:'m1',sub:'math',col:'Objective',q:'यदि tan θ = 4/3 हो, तो sin θ का मान क्या होगा?',opts:['3/5','4/5','5/4','3/4'],ans:'4/5',exp:'कर्ण = √(4² + 3²) = 5, इसलिए sin θ = लंब/कर्ण = 4/5।',yr:'2026'},
  {id:'m2',sub:'math',col:'5 Marks',q:'सिद्ध करें कि: (sin θ - 2sin³θ) / (2cos³θ - cos θ) = tan θ (5 Marks)',opts:[],ans:'LHS = sin θ(1 - 2sin²θ) / cos θ(2cos²θ - 1)\nचूँकि 1 - 2sin²θ = cos 2θ तथा 2cos²θ - 1 = cos 2θ\nइसलिए दोनों कट जाएंगे और शेष बचेगा: sin θ / cos θ = tan θ = RHS (सिद्ध हुआ)।',exp:'त्रिकोणमिति का सबसे महत्वपूर्ण 5 व 10 अंक स्तरीय प्रश्न।',yr:'2025'},
  {id:'s1',sub:'sci',col:'Objective',q:'प्रकाश के परावर्तन के कितने नियम हैं?',opts:['एक','दो','तीन','चार'],ans:'दो',exp:'आपतन कोण परावर्तन कोण के बराबर होता है तथा आपतित किरण, परावर्तित किरण और अभिलंब एक ही तल में होते हैं।',yr:'2025'},
  {id:'s2',sub:'sci',col:'2 Marks',q:'ओम का नियम क्या है? इसका गणितीय रूप लिखें। (2 Marks)',opts:[],ans:'नियत ताप पर किसी चालक के सिरों के बीच का विभवांतर (V) उसमें प्रवाहित विद्युत धारा (I) के समानुपाती होता है। इसका सूत्र V = IR है, जहाँ R चालक का प्रतिरोध है।',exp:'3D Lab में परिपथ चित्र सहित उपलब्ध।',yr:'2024'},
  {id:'s3',sub:'sci',col:'5 Marks',q:'मानव पाचन तंत्र (Human Digestive System) की क्रियाविधि का वर्णन करें। (5 Marks)',opts:[],ans:'1. मुखगुहा: लार ग्रंथि से निकलने वाला टायलिन एंजाइम मंड को शर्करा में बदलता है।\n2. आमाशय: जठर रस में HCl, पेप्सिन और श्लेष्मा भोजन को पचाते हैं।\n3. छोटी आंत: यहाँ कार्बोहाइड्रेट, प्रोटीन और वसा का पूर्ण पाचन एवं अवशोषण होता है।\n4. बड़ी आंत: जल का अवशोषण कर अपच भोजन को बाहर निकालती है।',exp:'NCERT कक्षा 10 जैव प्रक्रम अध्याय।',yr:'2026'},
  {id:'sst1',sub:'sst',col:'Objective',q:'चिपको आंदोलन की शुरुआत किस राज्य से हुई थी?',opts:['बिहार','उत्तराखंड','झारखंड','उत्तर प्रदेश'],ans:'उत्तराखंड',exp:'सुंदरलाल बहुगुणा के नेतृत्व में पेड़ों की रक्षा के लिए शुरू हुआ।',yr:'2023'},
  {id:'e1',sub:'eng',col:'Objective',q:'Who is the author of "The Pace for Living"?',opts:['R.C. Hutchinson','Mahadevi Verma','Satyajit Ray','Toni Morrison'],ans:'R.C. Hutchinson',exp:'First chapter of Panorama Part-II.',yr:'2025'}
];

const DEF_FILES={
  'index.html':{type:'core',active:true,desc:'Main App Layout & Header'},
  'design.css':{type:'css',active:true,desc:'Royal Theme, 1-Box-Per-Line & Dark Mode'},
  'data.js':{type:'core',active:true,desc:'6 Subjects, Offline Storage & Base Data'},
  'buttons_nav.js':{type:'core',active:true,desc:'All Navigation Buttons & Font Controls'},
  'quiz.js':{type:'core',active:true,desc:'Objective Show Answer + Random LED Quiz'},
  'mocktest.js':{type:'core',active:true,desc:'10s Rapid Fire & Full Board Exam'},
  'scandoubt.js':{type:'core',active:true,desc:'Full-Screen Camera & Gallery AI Solver'},
  'lab3d.js':{type:'core',active:true,desc:'3D Labeled Photo + Root-to-End Video'},
  'formats_special.js':{type:'core',active:true,desc:'Letters, Essays, Zid, Formulas & Trigonometry'},
  'pyq_model.js':{type:'core',active:true,desc:'2022–2026 PYQ Papers & Model Set 2027'},
  'ai_question.js':{type:'core',active:true,desc:'Personal AI VVI Generator & Copy-Paste'},
  'maintenance.js':{type:'core',active:true,desc:'Duplicate Quarantine & Auto-Repair'},
  'editor.js':{type:'core',active:true,desc:'All-File Live Editor & Add New File'},
  'control_room.js':{type:'core',active:true,desc:'Royal Master Control Room & VIP Admin'},
  'update_lang.js':{type:'core',active:true,desc:'Official Update Push & English UI'}
};

let S=loadS(),quar=loadQ(),curSub='',curSubTitle='',curCol='',curMarks='2 Marks',qIdx=0,curScore=0,allScore=Number(localStorage.getItem('bb27_all_sc')||0),bm=JSON.parse(localStorage.getItem('bb27_bm')||'[]'),scanCamStream=null,scanImgB64='',mockTimer=null,logoTaps=0,labTimer=null;

function loadS(){
  try{
    const d=JSON.parse(localStorage.getItem(S_KEY));
    if(d&&d.subs)return Object.assign({
      name:'BIHAR BOARD 2027',sub:'Class 10th Examination Preparation',logo:'🎓',
      notice:'Bihar Board Matric 2027 VVI Objective, Subjective, 5-Yr PYQ & 3D Lab Ready!',
      apiKey:'',fbUrl:'',updMsg:'',updVer:0,seenVer:0,streak:1,todayCnt:0,
      mods:{quiz:true,lab:true,scan:true,mock:true,pyq:true,voice:true},
      subs:DEF_SUBS,qs:DEF_QS,files:DEF_FILES,customCode:{}
    },d);
  }catch(e){}
  return{
    name:'BIHAR BOARD 2027',sub:'Class 10th Examination Preparation',logo:'🎓',
    notice:'Bihar Board Matric 2027 VVI Objective, Subjective, 5-Yr PYQ & 3D Lab Ready!',
    apiKey:'',fbUrl:'',updMsg:'',updVer:0,seenVer:0,streak:1,todayCnt:0,
    mods:{quiz:true,lab:true,scan:true,mock:true,pyq:true,voice:true},
    subs:DEF_SUBS.slice(),qs:DEF_QS.slice(),files:Object.assign({},DEF_FILES),customCode:{}
  };
}

function loadQ(){try{return JSON.parse(localStorage.getItem(Q_KEY))||[];}catch(e){return[];}}
function saveAll(){localStorage.setItem(S_KEY,JSON.stringify(S));localStorage.setItem(Q_KEY,JSON.stringify(quar));if(typeof syncCloud==='function')syncCloud();}
