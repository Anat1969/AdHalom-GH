/* ===== אפיון ופרוגרמה · בקשה להצעה מתוקנת · מעקב הצעות · עדכונים ===== */
(function(){
const OFFICES={
  ksm:{name:'קסם אדריכלים (KSM)',contact:'רועי לוין',greet:'רועי',to:'Roi@ksm-a.com',cc:'',date:'26.10.2026',
    orig:{a:null,b:null,c:null,d:null,cons:0,renders:null,permit:35000,total:432000,exec:2000000,dur:null},
    origNote:'432,000 ₪ סכום כולל, לא פוצל לשלבים. כולל יועצים. היתר +35,000 ₪. אומדן ביצוע כ-2 מ\' ₪ בלי פירוט.',
    prevFee:{a:'432,000 סה"כ, לא פוצל',permit:'35,000',cons:'כלולים'},
    prevExec:{},prevExecTotal:'כ-2,000,000, לא פורט',
    q:['לפצל את 432,000 ₪ לפי השלבים בטבלה 1.',
       'לפרט את אומדן הביצוע של כ-2,000,000 ₪ לפי הפרקים בטבלה 3.',
       'לציין משך לכל שלב, ואת תוקף ההצעה.']},
  hqa:{name:'HQ Architects (HQA)',contact:'חמי גרא ודני ליטאי',greet:'דני וחמי',to:'dani@hqa.co.il',cc:'chemi@hqa.co.il',date:'29.11.2026',
    orig:{a:88000,b:null,c:null,d:null,cons:null,renders:null,permit:null,total:null,exec:3000000,dur:'4–5.5 + 16–24'},
    origNote:'שלב א\' 88,000 ₪. שלב ב\' 12% מעלות הביצוע. יועצים, הדמיות והיתר אינם כלולים. אומדן ביצוע כ-3 מ\' ₪ (06.12).',
    prevFee:{a:'88,000 · 4–5.5 ח\'',b:'12% מהביצוע, לב\'–ד\' · 16–24 ח\'',cons:'לא כלולים',renders:'לא כלולות',permit:'לא כלול'},
    prevExec:{earth:'300,000',frame:'700,000',concrete:'500,000',water:'500,000',elec:'500,000 (כולל חיפויים)',clad:'בתוך חשמל',plant:'לא פורט',infra:'לא פורט',traffic:'לא פורט',bm:'500,000'},
    prevExecTotal:'3,000,000 · ועוד כ-50% לתכנון, פיקוח ומע"מ',
    q:['תודה על האומדן מ-06.12. לשבץ אותו בפרקי טבלה 3, ולהשלים צמחייה והשקיה, תשתיות וניקוז והסדרי תנועה.',
       'להמיר את 12% לסכום משוער לכל שלב, ולתמחר את היועצים וההדמיות שאינם כלולים.',
       'לפרט מה כולל ה-50% הנוסף (תכנון, פיקוח, מע"מ).',
       'להאריך את תוקף ההצעה מעבר ל-29.12.2026.']},
};
const DEF={area:'1.3',exec:'3,000,000',due:'2026-12-18',valid:'90'};
const CONS=['אדריכלות נוף (מתכנן ראשי)','קונסטרוקציה: האלמנט, ביסוס ומבני מים','מים ומזרקות','חשמל ותאורה נופית','ניקוז ותשתיות','השקיה ואגרונומיה (כולל סקר עצים)','קרקע וביסוס','תנועה, בטיחות ונגישות','כמאי ואומדן','הדמיות לשלב א\'','ליווי ייצור האלמנט','היתר ואישורים (אופציה)'];
const CHAPTERS=[['earth','עבודות הכנה ועפר'],['frame','האלמנט המונומנטלי: מסגרות וקורטן, ייצור והרכבה'],['concrete','בטונים וקונסטרוקציה: ביסוס וקירות'],['water','מערכת מים: מאגר, נחל, סחרור וחדר מכונות'],['elec','חשמל ותאורה'],['clad','חיפויים, ריצוף וגמרים'],['plant','צמחייה והשקיה'],['infra','תשתיות וניקוז'],['traffic','הסדרי תנועה זמניים'],['bm','בלתי צפויים']];
const FEE_ROWS=[['a','שלב א\': קונספט ועד 3 חלופות','ניתוח, חלופות, הדמיות, אומדן לכל חלופה. בסיום: שער החלטה'],['b','שלב ב\': תכנון מוקדם','החלופה הנבחרת, תיאום יועצים, אומדן ±15%'],['c','שלב ג\': תכנון מפורט ומכרז','תוכניות ופרטים, מפרט, כתב כמויות, מסמכי מכרז'],['d','שלב ד\': ליווי ופיקוח עליון','ליווי ייצור וביצוע, דוגמאות, מסירה'],['cons','יועצים שאינם כלולים',''],['renders','הדמיות',''],['permit','היתר ואישורים (אופציה)','']];
const fmt=n=>(n||n===0)&&n!==''?Math.round(+n).toLocaleString('he-IL')+' ₪':'—';
const dd=d=>d?d.split('-').reverse().join('.'):'';
const P=()=>{const r=items.find(i=>i.id==='spec-params');return {...DEF,...(r?r.data:{})}};

function specBody(p, officeKey){
  const o=officeKey?OFFICES[officeKey]:null;
  const prevH=o?'<th>מה שמסרתם</th>':'';
  const prev=v=>o?`<td class="prev">${v||''}</td>`:'';
  return `
<h2>1. למה הפורמט</h2>
<p>התקבלו שתי הצעות לתכנון, <b>בפער שנובע ממבנה ומתכולה שונים</b>.
כדי להשוות על אותו בסיס, אנחנו מבקשים מכל משרד למלא את אותן ארבע טבלאות.
<b>מספרים משוערים מספיקים</b>, בטווח של כ-±20%: בשלב הזה לא נדרש תכנון, ולא משולם שכר.
החשוב הוא ש<b>ההצעה תשקף נאמנה את הפרויקט</b>, על כל רכיביו.
אין במסמך הזמנת עבודה או התחייבות להתקשר.</p>

<h2>2. הפרויקט בקצרה</h2>
<p><b>שער הכניסה הדרומי לאשדוד</b>, באי הכיכר בצומת עד הלום ובשוליו, כ-<b>${p.area} דונם</b>.
<b>המטרה:</b> למתג את אשדוד כעיר של נכסי טבע: ים, נחל, שפך ודיונה, כבר בשער.
<b>החלופה המובילה, "המפרש והמים":</b> מפרשי קורטן הנראים מכביש 4, נחל וברכת מים, וגבעות כורכר.
השם "עד הלום · אשדוד" משולב בחומר עצמו.
ההדמיות להמחשה בלבד, והמתכנן יבחן עד שלוש חלופות.</p>

<h2>3. טבלה 1: שכר תכנון ולוח זמנים</h2>
<p>סכומים בש"ח, לפני מע"מ.
לצורך השוואה, חשבו את השכר לפי <b>אומדן ביצוע של ${p.exec} ₪</b>, וציינו כיצד השכר משתנה אם האומדן ישתנה.</p>
<table><tr><th>שלב</th><th>תוצרים עיקריים</th>${prevH}<th>שכר משוער (₪)</th><th>משך (חודשים)</th></tr>
${FEE_ROWS.map(r=>`<tr><td><b>${r[1]}</b></td><td>${r[2]}</td>${prev(o&&o.prevFee[r[0]])}<td></td><td></td></tr>`).join('')}
<tr><td><b>סה"כ</b></td><td></td>${prev('')}<td></td><td></td></tr></table>
<p>זמן ייצור והרכבה של האלמנט המונומנטלי: ______ חודשים.</p>

<h2>4. טבלה 2: יועצים</h2>
<p>סמנו לכל תחום: כלול בשכר, מחיר נפרד (עם סכום), או לא מוצע.</p>
<table><tr><th>תחום</th><th>כלול</th><th>מחיר נפרד (₪)</th><th>לא מוצע</th></tr>
${CONS.map(c=>`<tr><td>${c}</td><td></td><td></td><td></td></tr>`).join('')}</table>

<h2>5. טבלה 3: אומדן ביצוע לפי פרקים</h2>
<p>לחלופה המובילה, לפני מע"מ.
פרק שאינו נדרש לדעתכם, סמנו "0" והסבירו בקצרה.</p>
<table><tr><th>פרק</th>${prevH}<th>אומדן משוער (₪)</th></tr>
${CHAPTERS.map(([k,c],i)=>`<tr><td>${i+1}. ${c}</td>${prev(o&&o.prevExec[k])}<td></td></tr>`).join('')}
<tr><td><b>סה"כ ביצוע</b></td>${prev(o&&o.prevExecTotal)}<td></td></tr>
<tr><td>טווח לשתי החלופות האחרות: העמוד, הקשת</td>${prev('')}<td></td></tr></table>

<h2>6. טבלה 4: הנחות ההצעה</h2>
<table><tr><th>נושא</th><th>ההנחה שלנו</th><th>אם אצלכם אחרת, פרטו</th></tr>
<tr><td>שטח</td><td>כ-${p.area} דונם, אי הכיכר ושוליו. בלי תכנון הכבישים</td><td></td></tr>
<tr><td>על חשבון המזמין</td><td>מדידה טופוגרפית ומדידת תשתיות, אגרות</td><td></td></tr>
<tr><td>התקשרות</td><td>דרך חפ"א, שתמנה מנהל פרויקט</td><td></td></tr>
<tr><td>הצמדה</td><td>מדד בסיס ומנגנון הצמדה, לציין</td><td></td></tr>
<tr><td>תוקף ההצעה</td><td>${p.valid} יום לפחות</td><td></td></tr></table>

${o?`<h2>7. לתשומת לבכם</h2><ol>${o.q.map(x=>`<li>${x}</li>`).join('')}</ol>`:
`<h2>7. לתשומת לב כל משרד</h2>${Object.values(OFFICES).map(of=>`<h3>${of.name}</h3><ol>${of.q.map(x=>`<li>${x}</li>`).join('')}</ol>`).join('')}`}

<h2>8. הגשה</h2>
<p>אפשר למלא ישירות בטבלאות ולהחזיר את המסמך <b>עד ${dd(p.due)}</b> במייל לאדריכלית העיר, אד' ענת דוד שטיבלמן.
נשמח לתאם שיחת הבהרה קצרה לפני ההגשה.</p>`;
}

function docHtml(key){
  const p=P(), o=key?OFFICES[key]:null;
  return `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><title>פורמט אחיד להצעה · כיכר הכניסה עד הלום</title>
<style>body{font-family:Heebo,Arial,sans-serif;direction:rtl;color:#111;line-height:1.55;max-width:780px;margin:30px auto;padding:0 24px;font-size:10.5pt}
h1{font-size:19pt;margin:0}h2{font-size:12.5pt;margin:18px 0 5px;border-bottom:1px solid #ccc;padding-bottom:3px}h3{font-size:11pt;margin:10px 0 2px}
table{border-collapse:collapse;width:100%;margin:6px 0}td,th{border:1px solid #bbb;padding:4px 7px;text-align:right;vertical-align:top}th{background:#f1efea}td.prev{background:#f7f5f0;color:#555;font-size:9.5pt}
.meta{color:#555;font-size:10pt}.bar span{display:inline-block;width:40px;height:4px;margin-left:4px}ol{padding-right:20px}</style></head><body>
<div class="bar"><span style="background:#3a6e8c"></span><span style="background:#7f9a45"></span><span style="background:#b5643a"></span><span style="background:#b8955a"></span></div>
<p class="meta">עיריית אשדוד · אגף אדריכלית העיר · ${new Date().toLocaleDateString('he-IL')}</p>
<h1>כיכר הכניסה לעיר בצומת עד הלום</h1>
<p style="font-size:13pt;margin:4px 0 2px">פורמט אחיד להצעת תכנון ואומדן ביצוע</p>
${o?`<p class="meta">לכבוד: ${o.name}, ${o.contact}. בעמודה "מה שמסרתם" ריכזנו את מה שכבר שלחתם, כדי לחסוך לכם עבודה.</p>`:''}
${specBody(p,key)}
<p class="meta" style="margin-top:24px">בברכה,<br>אד' ענת דוד שטיבלמן, אדריכלית העיר</p></body></html>`;
}

function download(key){
  const blob=new Blob(['﻿'+docHtml(key)],{type:'application/msword'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=`AdHalom-format${key?'-'+key.toUpperCase():''}.doc`;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);
}
function pdf(key){const w=window.open('','_blank');w.document.write(docHtml(key));w.document.close();setTimeout(()=>w.print(),600)}
function mail(key){
  const o=OFFICES[key],p=P();
  const body=mailText(key);
  const subj='כיכר הכניסה עד הלום: פורמט אחיד להצעה ולאומדן';
  location.href=`mailto:${o.to}?${o.cc?'cc='+encodeURIComponent(o.cc)+'&':''}subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  const t=track(key); if(t.data.status==='draft'){t.data.status='sent';t.data.sent=new Date().toISOString().slice(0,10);upsert(t)}
}
function mailText(key){
  const o=OFFICES[key],p=P();
  return `שלום ${o.greet},

תודה על ההצעה מ-${o.date}${key==='hqa'?', ועל אומדן הביצוע ששלחתם':''}.
קיבלנו שתי הצעות, והפער ביניהן גדול מכדי להשוות אותן כמו שהן: הן בנויות אחרת, ומתייחסות לתכולה שונה.
לכן הכנו פורמט אחיד, קצר ומובנה, והוא מצורף למייל.
יש בו ארבע טבלאות: שכר תכנון ולוח זמנים, יועצים, אומדן ביצוע לפי פרקים, והנחות ההצעה.
בעמודה "מה שמסרתם" ריכזנו את מה שכבר שלחתם, כדי לחסוך לכם עבודה.

מספרים משוערים מספיקים בשלב הזה, כי עוד לא נדרש תכנון ולא משולם שכר.
החשוב הוא שההצעה תשקף נאמנה את הפרויקט, על כל רכיביו.

בפרט, אבקש:
${o.q.map((x,i)=>`${i+1}. ${x}`).join('\n')}

אשמח לקבל את הפורמט המלא עד ${dd(p.due)}, ולתאם שיחת הבהרה קצרה אם יעזור.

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
const STAT={draft:'טרם נשלח',sent:'נשלח, ממתין',got:'התקבלה הצעה מתוקנת',clar:'בהבהרות'};

function renderSpec(){
  const host=document.getElementById('specDoc'); if(!host)return;
  const p=P();
  ['area','exec','due','valid'].forEach(k=>{const el=document.getElementById('sp-'+k);if(el&&document.activeElement!==el)el.value=p[k]});
  host.innerHTML=specBody(p,null);
  // tracker
  document.getElementById('rfpTrack').innerHTML=Object.entries(OFFICES).map(([k,o])=>{
    const t=track(k).data;
    return `<div class="rfp"><div class="rfp-h"><b>${o.name}</b><span class="st st-${t.status}">${STAT[t.status]}</span></div>
    <div class="rfp-g"><label>סטטוס<select data-k="${k}" data-f="status">${Object.entries(STAT).map(([v,l])=>`<option value="${v}" ${t.status===v?'selected':''}>${l}</option>`).join('')}</select></label>
    <label>נשלח<input type="date" data-k="${k}" data-f="sent" value="${t.sent||''}"></label>
    <label>התקבלה<input type="date" data-k="${k}" data-f="reply" value="${t.reply||''}"></label></div>
    <div class="rfp-btn"><button data-dl="${k}">הורדה (Word)</button><button data-pdf="${k}">PDF</button><button data-mail="${k}">שליחה במייל</button></div>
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
  const b=e.target.closest('[data-dl],[data-pdf],[data-mail]'); if(!b)return;
  if(b.dataset.dl!==undefined)download(b.dataset.dl||null);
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
