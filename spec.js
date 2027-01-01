/* ===== אפיון ופרוגרמה · בקשה להצעה מתוקנת · מעקב הצעות · עדכונים ===== */
(function(){
const OFFICES={
  ksm:{name:'קסם אדריכלים (KSM)',contact:'רועי לוין',greet:'רועי',to:'Roi@ksm-a.com',cc:'',phone:'03-9214510',file:'docs/proposal-ksm-2026-10-26.pdf',fileDate:'26.10.2026',
    orig:{a:null,b:null,c:null,d:null,cons:0,renders:null,permit:35000,total:432000,exec:2000000,dur:null},
    origNote:'432,000 ₪ סכום כולל, לא פוצל לשלבים. כולל יועצים. היתר +35,000 ₪. אומדן ביצוע כ-2 מ\' ₪ בלי פירוט.'},
  hqa:{name:'HQ Architects (HQA)',contact:'חמי גרא ודני ליטאי',greet:'דני וחמי',to:'dani@hqa.co.il',cc:'chemi@hqa.co.il',phone:'03-6951496',file:'docs/proposal-hqa-2026-11-29.pdf',fileDate:'29.11.2026',
    orig:{a:88000,b:null,c:null,d:null,cons:null,renders:null,permit:null,total:null,exec:3000000,dur:'4–5.5 + 16–24'},
    origNote:'שלב א\' 88,000 ₪. שלב ב\' 12% מעלות הביצוע. יועצים, הדמיות והיתר אינם כלולים. אומדן ביצוע כ-3 מ\' ₪ (06.12).'},
};
const DEF={area:'1.3',exec:'3,000,000',due:'2027-01-15',valid:'90'};
const CONS=['קונסטרוקציה: האלמנט, ביסוס ומבני מים','מים ומזרקות','חשמל ותאורה נופית','ניקוז ותשתיות','השקיה ואגרונומיה, כולל סקר עצים','קרקע וביסוס','תנועה, בטיחות ונגישות','כמאי ואומדן','ליווי ייצור האלמנט'];
const CHAPTERS=[['earth','עבודות הכנה ועפר'],['frame','האלמנט המונומנטלי: מסגרות וקורטן, ייצור והרכבה'],['concrete','בטונים וקונסטרוקציה: ביסוס וקירות'],['water','מערכת מים: מאגר, נחל, סחרור וחדר מכונות'],['elec','חשמל ותאורה'],['clad','חיפויים, ריצוף וגמרים'],['plant','צמחייה והשקיה'],['infra','תשתיות וניקוז'],['traffic','הסדרי תנועה זמניים'],['bm','בלתי צפויים']];
const FEE_ROWS=[['a','שלב א\': קונספט ועד 3 חלופות','ניתוח, חלופות, הדמיות, אומדן לכל חלופה. בסיום: שער החלטה'],['b','שלב ב\': תכנון מוקדם','החלופה הנבחרת, תיאום יועצים, אומדן ±15%'],['c','שלב ג\': תכנון מפורט ומכרז','תוכניות ופרטים, מפרט, כתב כמויות, מסמכי מכרז'],['d','שלב ד\': ליווי ופיקוח עליון','ליווי ייצור וביצוע, דוגמאות, מסירה'],['cons','יועצים',''],['renders','הדמיות פוטו־ריאליסטיות',''],['permit','היתר ואישורים (אופציה)','']];
const fmt=n=>(n||n===0)&&n!==''?Math.round(+n).toLocaleString('he-IL')+' ₪':'—';
const dd=d=>d?d.split('-').reverse().join('.'):'';
const P=()=>{const r=items.find(i=>i.id==='spec-params');return {...DEF,...(r?r.data:{})}};
const blank='<td></td><td></td><td></td>';

function specBody(p){
  return `
<h2>1. למה המסמך</h2>
<p>התקבלו שתי הצעות לתכנון, ו<b>ביניהן פער משמעותי</b>, הן בעלות התכנון והן באומדן הביצוע.
פער כזה מעיד בדרך כלל על <b>הנחות ותכולה שונות</b>, ולא רק על מחיר.
כדי להשוות על אותו בסיס, <b>קבענו פרמטרים אחידים</b>: פרוגרמה בסיסית, רכיבי עלות התכנון, ורכיבי הביצוע.
אנחנו מבקשים מכל משרד למלא את אותן טבלאות.
<b>מספרים משוערים מספיקים</b> (כ-±20%), כי בשלב הזה לא נדרש תכנון ולא משולם שכר.
החשוב הוא ש<b>ההצעה תשקף נאמנה את הפרויקט</b>, על כל רכיביו.
אין במסמך הזמנת עבודה או התחייבות להתקשר.</p>

<h2>2. פרוגרמה בסיסית</h2>
<table><tr><th>פרמטר</th><th>תוכן</th></tr>
<tr><td>מיקום</td><td>שתי הרחבות העגולות בפינה הצפון־מערבית של צומת שדרות מנחם בגין ושדרות משה סנה: שער הכניסה הדרומי לאשדוד</td></tr>
<tr><td>שטח לתמחור</td><td>כ-${p.area} דונם. בלי תכנון הכבישים ומעגל התנועה</td></tr>
<tr><td>מטרה</td><td>למתג את אשדוד כעיר של נכסי טבע: ים, נחל, שפך ודיונה, כבר בשער</td></tr>
<tr><td>קונספט מוביל</td><td>"המפרש והמים": מפרשי קורטן הנראים מכביש 4, נחל וברכת מים, גבעות כורכר. ההדמיות להמחשה בלבד</td></tr>
<tr><td>רכיבים</td><td>1. אלמנט מונומנטלי, כולל קונסטרוקציה וביסוס.<br>2. מערכת מים: נחל, ברכה, סחרור וחדר מכונות.<br>3. טופוגרפיה מעוצבת וקירות.<br>4. צמחייה והשקיה.<br>5. תאורה נופית ואמנותית.<br>6. השם "עד הלום · אשדוד" משולב בחומר.<br>7. תשתיות, בטיחות, נגישות וגישת תחזוקה.</td></tr>
<tr><td>חלופות לבחינה</td><td>עד 3: העמוד, הקשת, המפרש והמים</td></tr>
<tr><td>על חשבון המזמין</td><td>מדידה טופוגרפית ומדידת תשתיות, אגרות</td></tr>
<tr><td>התקשרות</td><td>דרך החברה לפיתוח אשדוד (חפ"א), שתמנה מנהל פרויקט</td></tr></table>

<h2>3. טבלה א: רכיבי עלות התכנון</h2>
<p>סכומים בש"ח, לפני מע"מ.
לכל רכיב: <b>כלול</b> בשכר, <b>נפרד</b> (עם עלות משוערת), או <b>לא מוצע</b>.
שכר שמחושב באחוזים: ציינו את האחוז, וחשבו אותו לפי סה"כ הביצוע בטבלה ב.</p>
<table><tr><th>רכיב</th><th>תוצרים עיקריים</th><th>כלול / נפרד / לא מוצע</th><th>עלות משוערת (₪)</th><th>משך (חודשים)</th></tr>
${FEE_ROWS.slice(0,4).map(r=>`<tr><td><b>${r[1]}</b></td><td>${r[2]}</td>${blank}</tr>`).join('')}
<tr><td colspan="5"><b>יועצים</b></td></tr>
${CONS.map(c=>`<tr><td>${c}</td><td></td>${blank}</tr>`).join('')}
<tr><td><b>הדמיות פוטו־ריאליסטיות</b></td><td>לשלב א'</td>${blank}</tr>
<tr><td><b>היתר ואישורים</b> (אופציה)</td><td></td>${blank}</tr>
<tr><td><b>סה"כ עלות תכנון</b></td><td></td><td></td><td></td><td></td></tr></table>
<p>מחיר לסבב תכנון נוסף או לחלופה נוספת: ________ ₪.
זמן ייצור והרכבה של האלמנט המונומנטלי: ________ חודשים.</p>

<h2>4. טבלה ב: עלות משוערת לרכיבי הביצוע</h2>
<p>לחלופה המובילה, בש"ח, לפני מע"מ.
רכיב שלדעתכם אינו נדרש: סמנו 0 והסבירו בקצרה.</p>
<table><tr><th>רכיב ביצוע</th><th>עלות משוערת (₪)</th><th>הערה</th></tr>
${CHAPTERS.map(([k,c],i)=>`<tr><td>${i+1}. ${c}</td><td></td><td></td></tr>`).join('')}
<tr><td><b>סה"כ ביצוע</b></td><td></td><td></td></tr>
<tr><td>טווח עלות לשתי החלופות האחרות</td><td></td><td></td></tr></table>

<h2>5. תנאי ההצעה</h2>
<table><tr><th>נושא</th><th>נא לציין</th></tr>
<tr><td>הנחה שונה מהפרוגרמה (שטח, תכולה)</td><td></td></tr>
<tr><td>מדד בסיס ומנגנון הצמדה</td><td></td></tr>
<tr><td>אבני דרך לתשלום</td><td></td></tr>
<tr><td>תוקף ההצעה (מבוקש: ${p.valid} יום לפחות)</td><td></td></tr></table>

<h2>6. הגשה</h2>
<p>אפשר למלא ישירות בטבלאות ולהחזיר את המסמך <b>עד ${dd(p.due)}</b> במייל לאדריכלית העיר, אד' ענת דוד שטיבלמן.
נשמח לתאם שיחת הבהרה קצרה לפני ההגשה.</p>`;
}

function docHtml(){
  const p=P();
  return `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><title>פרוגרמה בסיסית ופרמטרים לתמחור · כיכר הכניסה עד הלום</title>
<style>body{font-family:Heebo,Arial,sans-serif;direction:rtl;color:#111;line-height:1.55;max-width:780px;margin:30px auto;padding:0 24px;font-size:10.5pt}
h1{font-size:19pt;margin:0}h2{font-size:12.5pt;margin:18px 0 5px;border-bottom:1px solid #ccc;padding-bottom:3px}
table{border-collapse:collapse;width:100%;margin:6px 0}td,th{border:1px solid #bbb;padding:4px 7px;text-align:right;vertical-align:top}th{background:#f1efea}
.meta{color:#555;font-size:10pt}.bar span{display:inline-block;width:40px;height:4px;margin-left:4px}</style></head><body>
<div class="bar"><span style="background:#3a6e8c"></span><span style="background:#7f9a45"></span><span style="background:#b5643a"></span><span style="background:#b8955a"></span></div>
<p class="meta">עיריית אשדוד · אגף אדריכלית העיר · ${new Date().toLocaleDateString('he-IL')}</p>
<h1>כיכר הכניסה לעיר בצומת עד הלום</h1>
<p style="font-size:13pt;margin:4px 0 2px">פרוגרמה בסיסית ופרמטרים אחידים לעלות התכנון ולעלות הביצוע</p>
${specBody(p)}
<p class="meta" style="margin-top:24px">בברכה,<br>אד' ענת דוד שטיבלמן, אדריכלית העיר</p></body></html>`;
}

/* ---- real Word (.docx), built in the browser from the same content ---- */
function loadDocx(){return window.docx?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)})}
async function download(){
  try{await loadDocx()}catch(e){alert('ספריית Word לא נטענה. נסי שוב, או השתמשי ב-PDF.');return}
  const D=window.docx, p=P();
  // **bold** markup -> runs
  const runs=(t,o={})=>String(t).split('**').map((x,i)=>new D.TextRun({text:x,rightToLeft:true,font:'Arial',size:o.size||21,bold:o.b||i%2===1,color:o.c}));
  const para=(t,o={})=>new D.Paragraph({children:runs(t,o),bidirectional:true,spacing:{after:o.after??80,before:o.before||0,line:300}});
  const h=t=>new D.Paragraph({children:runs(t,{size:26,b:true,c:'1F2A30'}),bidirectional:true,spacing:{before:280,after:100},border:{bottom:{style:D.BorderStyle.SINGLE,size:6,color:'BBBBBB',space:2}}});
  const cell=(t,o={})=>new D.TableCell({children:(Array.isArray(t)?t:[t]).map(x=>para(x,{after:0,b:o.b,size:20})),columnSpan:o.span,
    shading:o.head?{fill:'F1EFEA',type:D.ShadingType.CLEAR,color:'auto'}:undefined,margins:{top:60,bottom:60,left:100,right:100},width:o.w?{size:Math.round(o.w*97),type:D.WidthType.DXA}:undefined});
  const table=(head,rows,ws)=>new D.Table({visuallyRightToLeft:true,width:{size:9700,type:D.WidthType.DXA},layout:D.TableLayoutType.FIXED,columnWidths:(ws||head.map(()=>100/head.length)).map(x=>Math.round(x*97)),
    rows:[new D.TableRow({tableHeader:true,children:head.map((x,i)=>cell(x,{head:true,b:true,w:ws&&ws[i]}))}),
      ...rows.map(r=>new D.TableRow({cantSplit:true,children:r.map(c=>c&&c.span?cell(c.t,{span:c.span,b:true}):cell(c==null?'':c))}))]});
  const bar=new D.Paragraph({bidirectional:true,children:['3A6E8C','7F9A45','B5643A','B8955A'].map(c=>new D.TextRun({text:'▬▬▬ ',color:c,size:24}))});
  const due=dd(p.due);
  const kids=[bar,
    para('עיריית אשדוד · אגף אדריכלית העיר · '+new Date().toLocaleDateString('he-IL'),{c:'666666',size:19}),
    para('כיכר הכניסה לעיר בצומת עד הלום',{size:40,b:true,after:40}),
    para('פרוגרמה בסיסית ופרמטרים אחידים לעלות התכנון ולעלות הביצוע',{size:26,after:160}),
    h('1. למה המסמך'),
    para('התקבלו שתי הצעות לתכנון, ו**ביניהן פער משמעותי**, הן בעלות התכנון והן באומדן הביצוע.'),
    para('פער כזה מעיד בדרך כלל על **הנחות ותכולה שונות**, ולא רק על מחיר.'),
    para('כדי להשוות על אותו בסיס, **קבענו פרמטרים אחידים**: פרוגרמה בסיסית, רכיבי עלות התכנון, ורכיבי הביצוע. אנחנו מבקשים מכל משרד למלא את אותן טבלאות.'),
    para('**מספרים משוערים מספיקים** (כ-±20%), כי בשלב הזה לא נדרש תכנון ולא משולם שכר. החשוב הוא ש**ההצעה תשקף נאמנה את הפרויקט**, על כל רכיביו.'),
    para('אין במסמך הזמנת עבודה או התחייבות להתקשר.'),
    h('2. פרוגרמה בסיסית'),
    table(['פרמטר','תוכן'],[
      ['מיקום','שתי הרחבות העגולות בפינה הצפון־מערבית של צומת שדרות מנחם בגין ושדרות משה סנה: שער הכניסה הדרומי לאשדוד'],
      ['שטח לתמחור',`כ-${p.area} דונם. בלי תכנון הכבישים ומעגל התנועה`],
      ['מטרה','למתג את אשדוד כעיר של נכסי טבע: ים, נחל, שפך ודיונה, כבר בשער'],
      ['קונספט מוביל','"המפרש והמים": מפרשי קורטן הנראים מכביש 4, נחל וברכת מים, גבעות כורכר. ההדמיות להמחשה בלבד'],
      ['רכיבים',['1. אלמנט מונומנטלי, כולל קונסטרוקציה וביסוס.','2. מערכת מים: נחל, ברכה, סחרור וחדר מכונות.','3. טופוגרפיה מעוצבת וקירות.','4. צמחייה והשקיה.','5. תאורה נופית ואמנותית.','6. השם "עד הלום · אשדוד" משולב בחומר.','7. תשתיות, בטיחות, נגישות וגישת תחזוקה.']],
      ['חלופות לבחינה','עד 3: העמוד, הקשת, המפרש והמים'],
      ['על חשבון המזמין','מדידה טופוגרפית ומדידת תשתיות, אגרות'],
      ['התקשרות','דרך החברה לפיתוח אשדוד (חפ"א), שתמנה מנהל פרויקט']],[25,75]),
    h('3. טבלה א: רכיבי עלות התכנון'),
    para('סכומים בש"ח, לפני מע"מ. לכל רכיב: **כלול** בשכר, **נפרד** (עם עלות משוערת), או **לא מוצע**.'),
    para('שכר שמחושב באחוזים: ציינו את האחוז, וחשבו אותו לפי סה"כ הביצוע בטבלה ב.'),
    table(['רכיב','תוצרים עיקריים','כלול / נפרד / לא מוצע','עלות משוערת (₪)','משך (חודשים)'],[
      ...FEE_ROWS.slice(0,4).map(r=>['**'+r[1]+'**',r[2],'','','']),
      [{t:'יועצים',span:5}],
      ...CONS.map(c=>[c,'','','','']),
      ['**הדמיות פוטו־ריאליסטיות**','לשלב א\'','','',''],
      ['**היתר ואישורים** (אופציה)','','','',''],
      ['**סה"כ עלות תכנון**','','','','']],[22,34,16,16,12]),
    para('מחיר לסבב תכנון נוסף או לחלופה נוספת: ________ ₪.',{before:80}),
    para('זמן ייצור והרכבה של האלמנט המונומנטלי: ________ חודשים.'),
    h('4. טבלה ב: עלות משוערת לרכיבי הביצוע'),
    para('לחלופה המובילה, בש"ח, לפני מע"מ. רכיב שלדעתכם אינו נדרש: סמנו 0 והסבירו בקצרה.'),
    table(['רכיב ביצוע','עלות משוערת (₪)','הערה'],[
      ...CHAPTERS.map(([k,c],i)=>[`${i+1}. ${c}`,'','']),
      ['**סה"כ ביצוע**','',''],['טווח עלות לשתי החלופות האחרות','','']],[50,22,28]),
    h('5. תנאי ההצעה'),
    table(['נושא','נא לציין'],[['הנחה שונה מהפרוגרמה (שטח, תכולה)',''],['מדד בסיס ומנגנון הצמדה',''],['אבני דרך לתשלום',''],[`תוקף ההצעה (מבוקש: ${p.valid} יום לפחות)`,'']],[45,55]),
    h('6. הגשה'),
    para(`אפשר למלא ישירות בטבלאות ולהחזיר את המסמך **עד ${due}** במייל לאדריכלית העיר, אד' ענת דוד שטיבלמן.`),
    para('נשמח לתאם שיחת הבהרה קצרה לפני ההגשה.'),
    para('בברכה,',{before:240,after:0}),para('אד\' ענת דוד שטיבלמן, אדריכלית העיר')];
  const doc=new D.Document({creator:'עיריית אשדוד · אגף אדריכלית העיר',title:'פרוגרמה בסיסית · כיכר הכניסה עד הלום',
    styles:{default:{document:{run:{font:'Arial',rightToLeft:true},paragraph:{bidirectional:true}}}},
    sections:[{properties:{page:{margin:{top:1000,bottom:1000,left:1100,right:1100}}},children:kids}]});
  const blob=await D.Packer.toBlob(doc);
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='AdHalom-program.docx';
  document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);
}
function pdf(key){const w=window.open('','_blank');w.document.write(docHtml());w.document.close();setTimeout(()=>w.print(),600)}
function mail(key){
  const o=OFFICES[key],p=P();
  const body=mailText(key);
  const subj=SUBJ;
  location.href=`mailto:${o.to}?${o.cc?'cc='+encodeURIComponent(o.cc)+'&':''}subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  const t=track(key); if(t.data.status==='draft'){t.data.status='sent';t.data.sent=new Date().toISOString().slice(0,10);upsert(t)}
}
function mailText(key){const m=track(key).data.mail;return m&&m.trim()?m:defaultMail(key)}
function defaultMail(key){
  const o=OFFICES[key],p=P();
  return `שלום ${o.greet},

תודה על ההצעה לתכנון שער הכניסה לעיר, בפינת שדרות מנחם בגין ושדרות משה סנה (עד הלום).
קיבלנו שתי הצעות, וביניהן פער משמעותי, הן בעלות התכנון והן באומדן הביצוע.
פער כזה מעיד בדרך כלל על הנחות ותכולה שונות, ולא רק על מחיר.

כדי להשוות על אותו בסיס, הכנו מסמך פרוגרמה בסיסית עם פרמטרים אחידים, והוא מצורף למייל.
יש בו שתי טבלאות נפרדות למילוי: טבלה א לעלות התכנון, וטבלה ב לעלות הביצוע, רכיב אחר רכיב.
מספרים משוערים מספיקים בשלב הזה, כי עוד לא נדרש תכנון ולא משולם שכר.
החשוב הוא שההצעה תשקף נאמנה את הפרויקט, על כל רכיביו.

אשמח לקבל את המסמך המלא עד ${dd(p.due)}, ולתאם שיחת הבהרה קצרה אם יעזור.

בברכה,
ענת דוד שטיבלמן
אדריכלית העיר, עיריית אשדוד`;
}
window.mailText=mailText;

/* ---- tracking ---- */
function track(key){
  let t=items.find(i=>i.id==='rfp-'+key);
  if(!t){t={id:'rfp-'+key,kind:'note',data:{type:'rfp',status:'draft',sent:'',reply:'',fees:{},execEst:'',dur:''}};items.push(t)}
  return t;
}
function upsert(it){if(!items.includes(it))items.push(it);save(it);renderSpec()}
const SUBJ='שער הכניסה לאשדוד (עד הלום): פרוגרמה אחידה, עלות תכנון ועלות ביצוע בנפרד';
const STAT={draft:'טרם נשלח',sent:'נשלח, ממתין',got:'התקבלה הצעה מתוקנת',clar:'בהבהרות'};

function renderSpec(){
  const host=document.getElementById('specDoc'); if(!host)return;
  const p=P();
  ['area','exec','due','valid'].forEach(k=>{const el=document.getElementById('sp-'+k);if(el&&document.activeElement!==el)el.value=p[k]});
  host.innerHTML=specBody(p);
  // tracker
  document.getElementById('rfpTrack').innerHTML=Object.entries(OFFICES).map(([k,o])=>{
    const t=track(k).data;
    return `<div class="rfp"><div class="rfp-h"><b>${o.name}</b><span class="st st-${t.status}">${STAT[t.status]}</span></div>
    <div class="rfp-g"><label>סטטוס<select data-k="${k}" data-f="status">${Object.entries(STAT).map(([v,l])=>`<option value="${v}" ${t.status===v?'selected':''}>${l}</option>`).join('')}</select></label>
    <label>נשלח<input type="date" data-k="${k}" data-f="sent" value="${t.sent||''}"></label>
    <label>התקבלה<input type="date" data-k="${k}" data-f="reply" value="${t.reply||''}"></label></div>
    <details class="rfp-m"><summary>המייל המוכן אל ${o.to}${o.cc?', העתק '+o.cc:''}</summary>
      <textarea data-k="${k}" data-f="mail" rows="15">${mailText(k)}</textarea>
      <p class="src">עריכה נשמרת בענן. נושא המייל: ${SUBJ}. לצרף את מסמך הפרוגרמה (הורדה כ-Word).</p></details>
    <div class="rfp-btn"><button data-mail="${k}">פתיחה בתוכנת המייל</button><button data-copy="${k}">העתקת המייל</button></div>
    <p class="rfp-c">${o.contact} · <a href="tel:${o.phone.replace(/-/g,'')}">${o.phone}</a> · <a href="${o.file}" target="_blank" rel="noopener">ההצעה המקורית (${o.fileDate})</a></p>
    <p class="src">${o.origNote}</p></div>`}).join('');
  // comparison
  const exec=+String(p.exec).replace(/[^\d]/g,'')||3000000, hx=OFFICES.hqa.orig.exec, kx=OFFICES.ksm.orig.exec, hq=88000+0.12*hx;
  const cell=(k,r)=>{const v=track(k).data.fees[r];return `<input class="fee" inputmode="numeric" data-k="${k}" data-r="${r}" value="${v?(+v).toLocaleString('he-IL'):''}" placeholder="—">`};
  const tot=k=>FEE_ROWS.reduce((s,[r])=>s+(+track(k).data.fees[r]||0),0);
  const origCell=(k,r)=>{const o=OFFICES[k].orig;if(k==='ksm'&&r==='cons')return 'כלולים';if(k==='hqa'&&r==='b')return '12% לב\'–ד\'';if(k==='hqa'&&['cons','renders','permit'].includes(r))return '<span class="bad">לא כלול</span>';return fmt(o[r])};
  document.getElementById('cmp').innerHTML=`<table><thead><tr><th>רכיב</th><th>קסם · מקורית</th><th>קסם · מתוקנת</th><th>HQA · מקורית</th><th>HQA · מתוקנת</th></tr></thead><tbody>
  ${FEE_ROWS.map(([r,l])=>`<tr><td>${l}</td><td class="o">${r==='a'?'כלול ב-432,000':origCell('ksm',r)}</td><td>${cell('ksm',r)}</td><td class="o">${origCell('hqa',r)}</td><td>${cell('hqa',r)}</td></tr>`).join('')}
  <tr class="tt"><td>סה"כ שכר</td><td class="o">${fmt(432000)}</td><td>${tot('ksm')?fmt(tot('ksm')):'—'}</td><td class="o">${fmt(hq)} <small>לפי אומדן HQA</small></td><td>${tot('hqa')?fmt(tot('hqa')):'—'}</td></tr>
  <tr><td>שכר כאחוז מהביצוע</td><td class="o">${(432000/kx*100).toFixed(1)}% <small>מ-2 מ'</small></td><td>${tot('ksm')?(tot('ksm')/exec*100).toFixed(1)+'%':'—'}</td><td class="o">${(hq/hx*100).toFixed(1)}% <small>מ-3 מ'</small></td><td>${tot('hqa')?(tot('hqa')/exec*100).toFixed(1)+'%':'—'}</td></tr>
  <tr><td>אומדן ביצוע של המשרד</td><td class="o">כ-2,000,000</td><td><input class="fee" data-k="ksm" data-x="execEst" value="${track('ksm').data.execEst||''}" placeholder="—"></td><td class="o">כ-3,000,000 <small>(06.12)</small></td><td><input class="fee" data-k="hqa" data-x="execEst" value="${track('hqa').data.execEst||''}" placeholder="—"></td></tr>
  </tbody></table>`;
}

document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id&&el.id.startsWith('sp-')){
    let r=items.find(i=>i.id==='spec-params'); if(!r){r={id:'spec-params',kind:'note',data:{type:'params'}};}
    r.data[el.id.slice(3)]=el.value; upsert(r); return;
  }
  const k=el.dataset.k; if(!k)return; const t=track(k);
  if(el.dataset.f){t.data[el.dataset.f]=el.value}
  else if(el.dataset.r){t.data.fees[el.dataset.r]=el.value.replace(/[^\d]/g,'')}
  else if(el.dataset.x){t.data[el.dataset.x]=el.value.replace(/[^\d]/g,'')}
  upsert(t);
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-dl],[data-pdf],[data-mail],[data-copy]'); if(!b)return;
  if(b.dataset.copy){navigator.clipboard.writeText(mailText(b.dataset.copy)).then(()=>{b.textContent='הועתק';setTimeout(()=>b.textContent='העתקת המייל',1500)});return}
  if(b.dataset.dl!==undefined)download();
  if(b.dataset.pdf!==undefined)pdf(b.dataset.pdf||null);
  if(b.dataset.mail)mail(b.dataset.mail);
});

/* ---- feed (updated by the scheduled sync) ---- */
const SRC={gmail:'מייל',drive:'Drive',canva:'Canva',system:'מערכת'};
function renderFeed(){
  const feed=items.filter(i=>i.kind==='note'&&i.data.type==='feed').sort((a,b)=>(b.data.date||'').localeCompare(a.data.date||''));
  const sync=items.find(i=>i.id==='sync-status');
  const seen=localStorage.getItem('adhalom-seen')||'';
  const fresh=feed.filter(f=>(f.created_at||'')>seen).length;
  const badge=document.getElementById('feedBadge'); if(badge){badge.textContent=fresh||'';badge.style.display=fresh?'inline-block':'none'}
  const list=document.getElementById('feedList'); if(!list)return;
  document.getElementById('feedSync').innerHTML=sync?`סנכרון אחרון: <b>${new Date(sync.data.at).toLocaleString('he-IL',{dateStyle:'short',timeStyle:'short'})}</b> · ${sync.data.summary||''}`:'עוד לא בוצע סנכרון';
  list.innerHTML=feed.length?feed.map(f=>`<li class="${(f.created_at||'')>seen?'new':''}"><div class="fh"><span class="srcb s-${f.data.source}">${SRC[f.data.source]||f.data.source}</span><time>${dd(f.data.date)}</time></div><b>${f.data.title}</b><p>${f.data.summary||''}</p>${f.data.url?`<a href="${f.data.url}" ${f.data.url.startsWith("http")?'target="_blank" rel="noopener"':'onclick="closeFeed()"'}>פתיחת המקור</a>`:''}</li>`).join(''):'<li>אין עדכונים</li>';
}
window.openFeed=()=>{document.getElementById('feed').classList.add('on');setTimeout(()=>{localStorage.setItem('adhalom-seen',new Date().toISOString());},1500)};
window.closeFeed=()=>{document.getElementById('feed').classList.remove('on');renderFeed()};
window.renderExtra=()=>{renderSpec();renderFeed()};
window.addEventListener('load',()=>window.renderExtra());
})();
