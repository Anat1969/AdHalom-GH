/* ===== אפיון ופרוגרמה · בקשה להצעה מתוקנת · מעקב הצעות · עדכונים ===== */
(function(){
const OFFICES={
  ksm:{name:'קסם אדריכלים (KSM)',contact:'רועי לוין',to:'Roi@ksm-a.com',cc:'',
    orig:{a:null,b:null,c:null,d:null,cons:0,renders:null,permit:35000,total:432000,exec:2000000,dur:null},
    origNote:'432,000 ₪ סכום כולל, לא פוצל לשלבים. כולל יועצים. היתר +35,000 ₪.',
    q:['לפצל את שכר הטרחה לפי ארבעת השלבים שבסעיף 5, עם אבני דרך לתשלום.',
       'לפרט על מה מבוסס אומדן הביצוע של כ-2,000,000 ₪, ולפי פרקי סעיף 8.',
       'לציין משך לכל שלב, כולל זמן ייצור והרכבה של האלמנט המונומנטלי.',
       'לציין את תוקף ההצעה.',
       'לאשר שהשטח לתמחור כולל את שולי אי הכיכר, כמוגדר בסעיף 3.']},
  hqa:{name:'HQ Architects (HQA)',contact:'חמי גרא ודני ליטאי',to:'dani@hqa.co.il',cc:'chemi@hqa.co.il',
    orig:{a:88000,b:null,c:null,d:null,cons:null,renders:null,permit:null,total:null,exec:2000000,dur:'4–5.5 + 16–24'},
    origNote:'שלב א\' 88,000 ₪. שלב ב\' 12% מעלות הביצוע. יועצים, הדמיות והיתר אינם כלולים.',
    q:['לצרף אומדן ביצוע ראשוני, כפי שהתבקש ב-01.12.2026, לפי פרקי סעיף 8.',
       'לתמחר את היועצים שאינם כלולים בהצעה, או להגיש הצעה כוללת עם יועצים.',
       'לציין אם הדמיות לשלב א\' כלולות, ואם לא, את עלותן.',
       'להאריך את תוקף ההצעה מעבר ל-29.12.2026.',
       'לציין שכר קבוע לשלבים ב\' עד ד\', שייקבע לאחר אישור אומדן שלב א\', במקום אחוז פתוח.']},
};
const DEF={area:'1.3',exec:'2,000,000',due:'2026-12-18',valid:'90'};
const CONS=['אדריכלות נוף (מתכנן ראשי)','קונסטרוקציה: אלמנט מונומנטלי, ביסוס ומבני מים','מים ומזרקות (הידראוליקה, סחרור וטיפול)','חשמל ותאורה נופית ואמנותית','אינסטלציה, ניקוז ותשתיות','השקיה','אגרונומיה וסקר עצים','קרקע וביסוס','תנועה ובטיחות בדרכים','נגישות','כמאי ואומדן','הדמיות פוטו־ריאליסטיות לשלב א\'','ליווי ייצור האלמנט (פרטי ייצור, אב־טיפוס)','היתר בנייה ואישורים (אופציה)'];
const CHAPTERS=['עבודות הכנה, פירוק ועפר','אלמנט מונומנטלי: ייצור, הובלה והרכבה','מערכת מים: נחל, ברכה, סחרור וחדר מכונות','טופוגרפיה, קירות ואבן','ריצוף, חיפוי וגמרים','צמחייה, עצים והשקיה','תאורה וחשמל','תשתיות וניקוז','הסדרי תנועה זמניים','בלתי צפויים ותקורות'];
const FEE_ROWS=[['a','שלב א\': קונספט ועד 3 חלופות'],['b','שלב ב\': תכנון מוקדם'],['c','שלב ג\': תכנון מפורט ומכרז'],['d','שלב ד\': ליווי ופיקוח עליון'],['cons','יועצים שאינם כלולים בשלבים'],['renders','הדמיות'],['permit','היתר ואישורים (אופציה)']];
const fmt=n=>(n||n===0)&&n!==''?Math.round(+n).toLocaleString('he-IL')+' ₪':'—';
const dd=d=>d?d.split('-').reverse().join('.'):'';
const P=()=>{const r=items.find(i=>i.id==='spec-params');return {...DEF,...(r?r.data:{})}};

function specBody(p, officeKey){
  const o=officeKey?OFFICES[officeKey]:null;
  return `
<h2>1. מטרת המסמך</h2>
<p>התקבלו שתי הצעות לתכנון, ב<b>מבנה שונה ובתכולה שונה</b>.
כדי להשוות על בסיס זהה, מתבקשת <b>הצעה מתוקנת</b> לפי האפיון, הפרוגרמה וטבלת התמחור שלהלן.
אין במסמך זה הזמנת עבודה או התחייבות להתקשר.</p>

<h2>2. הפרויקט והחזון</h2>
<p><b>שער הכניסה הדרומי לאשדוד</b>, בכיכר שבצומת עד הלום, הוא נקודת המפגש הראשונה של הנכנס לעיר מכביש 4.
<b>המטרה:</b> למתג את אשדוד כעיר של נכסי טבע וגבולות נופיים, ולהכניס אותם אל העיר כבר בשער.</p>
<p><b>הקונספט המנחה: ארבעה יסודות, גוף אחד.</b>
ים · מים (ברכת השתקפות) · נחל · אוויר (זרם חי וצמחייה) · שפך · אש (קורטן, "אש קפואה") · דיונה · אדמה (כורכר וטופוגרפיה).
החלופה המובילה היא <b>"המפרש והמים"</b>: מפרשי קורטן העולים מגל טופוגרפי, ולמרגלותיהם נחל מים.
ההדמיות המצורפות להמחשה בלבד. המתכנן נדרש לבחון עד שלוש חלופות.</p>

<h2>3. תחום התכנון</h2>
<p>אי הכיכר בצומת עד הלום ושוליו, עד אבן השפה החיצונית.
<b>שטח לתמחור: כ-${p.area} דונם.</b>
תכנון מעגל התנועה והכבישים אינו כלול, למעט תיאום והתאמות בשולי האי.
אם ההצעה מתייחסת לשטח אחר, יש לציין זאת במפורש.</p>

<h2>4. פרוגרמה: רכיבי התכנון</h2>
<ol>
<li><b>אלמנט מונומנטלי:</b> מיצב קורטן הנראה מהמחלף ומכביש 4, כולל קונסטרוקציה, ביסוס, פרטי ייצור והרכבה.</li>
<li><b>מערכת מים:</b> נחל זורם וברכת השתקפות, סחרור, טיפול במים וחדר מכונות.</li>
<li><b>טופוגרפיה מעוצבת:</b> גבעות כורכר בדמות דיונה, קירות תומכים ומדרגות נוף.</li>
<li><b>צמחייה והשקיה:</b> צמחייה חסכונית במים, שילוב העצים הקיימים, מערכת השקיה.</li>
<li><b>תאורה:</b> נופית ואמנותית לאלמנט ולמים, גופים מוטמעים בקרקע, בקרה ותזמון.</li>
<li><b>חומרים:</b> קורטן, אבן גיר מקומית או כורכר, בטון אדריכלי, ריצוף.</li>
<li><b>שם המקום:</b> "עד הלום · אשדוד" משולב בחומר עצמו, בחריטה או ביציקה, לא כשלט.</li>
<li><b>תשתיות:</b> חיבורי חשמל, מים וניקוז, ותיאום עם תשתיות קיימות.</li>
<li><b>בטיחות ונגישות:</b> מרחקי בטיחות מנתיב הנסיעה, שדה ראייה בכיכר, גישת תחזוקה.</li>
<li><b>תחזוקה:</b> חומרים עמידים, והערכת עלות תחזוקה שנתית למים ולתאורה.</li>
</ol>

<h2>5. שלבי עבודה ותוצרים</h2>
<table><tr><th>שלב</th><th>תוצרים נדרשים</th></tr>
<tr><td><b>א'. קונספט</b></td><td>ניתוח המקום, עד 3 חלופות, הדמיות, <b>אומדן ביצוע ראשוני לכל חלופה</b>, הצגה להנהלת העיר. <b>בסיום: שער החלטה.</b></td></tr>
<tr><td><b>ב'. תכנון מוקדם</b></td><td>פיתוח החלופה הנבחרת, תיאום יועצים, אומדן מעודכן ברמת דיוק של ±15%.</td></tr>
<tr><td><b>ג'. תכנון מפורט ומכרז</b></td><td>תוכניות, חתכים ופרטים, מפרט טכני, כתב כמויות ואומדן סופי, מסמכי מכרז.</td></tr>
<tr><td><b>ד'. ליווי ופיקוח עליון</b></td><td>ליווי הייצור והביצוע, ביקורים באתר, אישור דוגמאות, השתתפות במסירה.</td></tr></table>

<h2>6. יועצים: מה כלול</h2>
<p>יש לסמן לכל תחום: <b>כלול בשכר</b>, <b>מחיר נפרד</b> (עם הסכום), או <b>לא מוצע</b>.</p>
<table><tr><th>תחום</th><th>כלול</th><th>מחיר נפרד (₪)</th><th>לא מוצע</th></tr>
${CONS.map(c=>`<tr><td>${c}</td><td></td><td></td><td></td></tr>`).join('')}</table>

<h2>7. טבלת הצעת מחיר אחידה</h2>
<p>סכומים בש"ח לפני מע"מ.
לצורך השוואה, השכר יחושב על בסיס <b>אומדן ביצוע של ${p.exec} ₪</b>.
יש לפרט את מנגנון עדכון השכר אם האומדן ישתנה.</p>
<table><tr><th>רכיב</th><th>שכר (₪)</th><th>משך (חודשים)</th><th>אבני דרך לתשלום</th></tr>
${FEE_ROWS.map(r=>`<tr><td>${r[1]}</td><td></td><td></td><td></td></tr>`).join('')}
<tr><td><b>סה"כ</b></td><td></td><td></td><td></td></tr></table>
<p>מחיר לסבב תכנון נוסף או לחלופה נוספת: ________ ₪.</p>

<h2>8. אומדן ביצוע מבוקש</h2>
<p>אומדן לחלופה המובילה לפי פרקים, וטווח עלות לשלוש החלופות: <b>העמוד</b>, <b>הקשת</b>, <b>המפרש והמים</b>.</p>
<table><tr><th>פרק</th><th>אומדן (₪)</th></tr>
${CHAPTERS.map(c=>`<tr><td>${c}</td><td></td></tr>`).join('')}
<tr><td><b>סה"כ ביצוע</b></td><td></td></tr></table>

<h2>9. לוח זמנים</h2>
<p>משך כל שלב, זמן ייצור האלמנט המונומנטלי, ותלויות עיקריות באישורים.</p>

<h2>10. תנאים והנחות</h2>
<ol>
<li>מדידה טופוגרפית ומדידת תשתיות קיימות על חשבון המזמין.</li>
<li>ההתקשרות באמצעות החברה לפיתוח אשדוד (חפ"א), שתמנה מנהל פרויקט.</li>
<li>המחירים לפני מע"מ. יש לציין מדד בסיס ומנגנון הצמדה.</li>
<li>תוקף ההצעה: <b>${p.valid} יום</b> לפחות.</li>
<li>לעירייה זכות שימוש מלאה בתוצרים לצורכי הפרויקט, תחזוקתו ומיתוג העיר.</li>
<li>התשלום לפי אבני הדרך שבסעיף 7, ובכפוף לאישור כל שלב.</li>
</ol>

${o?`<h2>11. הבהרות נדרשות מ${o.name}</h2><ol>${o.q.map(x=>`<li>${x}</li>`).join('')}</ol>`:
`<h2>11. הבהרות לכל משרד</h2>${Object.values(OFFICES).map(of=>`<h3>${of.name}</h3><ol>${of.q.map(x=>`<li>${x}</li>`).join('')}</ol>`).join('')}`}

<h2>12. הגשה</h2>
<p>ההצעה המתוקנת תוגש <b>עד ${dd(p.due)}</b> במייל לאדריכלית העיר, אד' ענת דוד שטיבלמן.
נשמח לתאם שיחת הבהרה לפני ההגשה.</p>`;
}

function docHtml(key){
  const p=P(), o=key?OFFICES[key]:null;
  return `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><title>אפיון ופרוגרמה · כיכר הכניסה עד הלום</title>
<style>body{font-family:Heebo,Arial,sans-serif;direction:rtl;color:#111;line-height:1.6;max-width:780px;margin:30px auto;padding:0 24px;font-size:11pt}
h1{font-size:20pt;margin:0}h2{font-size:13pt;margin:20px 0 6px;border-bottom:1px solid #ccc;padding-bottom:3px}h3{font-size:11pt;margin:10px 0 2px}
table{border-collapse:collapse;width:100%;margin:6px 0}td,th{border:1px solid #bbb;padding:5px 8px;text-align:right;vertical-align:top}th{background:#f1efea}
.meta{color:#555;font-size:10pt}.bar span{display:inline-block;width:40px;height:4px;margin-left:4px}ol{padding-right:20px}</style></head><body>
<div class="bar"><span style="background:#3a6e8c"></span><span style="background:#7f9a45"></span><span style="background:#b5643a"></span><span style="background:#b8955a"></span></div>
<p class="meta">עיריית אשדוד · אגף אדריכלית העיר · ${new Date().toLocaleDateString('he-IL')}</p>
<h1>כיכר הכניסה לעיר בצומת עד הלום</h1>
<p style="font-size:13pt;margin:4px 0 2px">מסמך אפיון ופרוגרמה לתכנון · בקשה להצעה מתוקנת ואחידה</p>
${o?`<p class="meta">לכבוד: ${o.name}, ${o.contact}</p>`:''}
${specBody(p,key)}
<p class="meta" style="margin-top:24px">בברכה,<br>אד' ענת דוד שטיבלמן, אדריכלית העיר</p></body></html>`;
}

function download(key){
  const blob=new Blob(['﻿'+docHtml(key)],{type:'application/msword'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=`AdHalom-spec${key?'-'+key.toUpperCase():''}.doc`;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);
}
function pdf(key){const w=window.open('','_blank');w.document.write(docHtml(key));w.document.close();setTimeout(()=>w.print(),600)}
function mail(key){
  const o=OFFICES[key],p=P();
  const body=`שלום ${o.contact},

תודה על ההצעה לתכנון כיכר הכניסה לעיר בצומת עד הלום.
כדי להשוות בין ההצעות על בסיס זהה, מצורף מסמך אפיון ופרוגרמה, עם טבלת תמחור אחידה ואומדן ביצוע לפי פרקים.

אבקש הצעה מתוקנת לפי המסמך עד ${dd(p.due)}, ובה בפרט:
${o.q.map((x,i)=>`${i+1}. ${x}`).join('\n')}

אשמח לתאם שיחת הבהרה לפני ההגשה.

בברכה,
ענת דוד שטיבלמן
אדריכלית העיר, עיריית אשדוד`;
  const subj='כיכר הכניסה לעיר, צומת עד הלום: מסמך אפיון ובקשה להצעה מתוקנת';
  location.href=`mailto:${o.to}?${o.cc?'cc='+encodeURIComponent(o.cc)+'&':''}subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  const t=track(key); if(t.data.status==='draft'){t.data.status='sent';t.data.sent=new Date().toISOString().slice(0,10);upsert(t)}
}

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
  const exec=+String(p.exec).replace(/[^\d]/g,'')||2000000;
  const cell=(k,r)=>{const v=track(k).data.fees[r];return `<input class="fee" inputmode="numeric" data-k="${k}" data-r="${r}" value="${v?(+v).toLocaleString('he-IL'):''}" placeholder="—">`};
  const tot=k=>FEE_ROWS.reduce((s,[r])=>s+(+track(k).data.fees[r]||0),0);
  const origCell=(k,r)=>{const o=OFFICES[k].orig;if(k==='ksm'&&r==='cons')return 'כלולים';if(k==='hqa'&&r==='b')return '12% לב\'–ד\'';if(k==='hqa'&&['cons','renders','permit'].includes(r))return '<span class="bad">לא כלול</span>';return fmt(o[r])};
  document.getElementById('cmp').innerHTML=`<table><thead><tr><th>רכיב</th><th>קסם · מקורית</th><th>קסם · מתוקנת</th><th>HQA · מקורית</th><th>HQA · מתוקנת</th></tr></thead><tbody>
  ${FEE_ROWS.map(([r,l])=>`<tr><td>${l}</td><td class="o">${r==='a'?'כלול ב-432,000':origCell('ksm',r)}</td><td>${cell('ksm',r)}</td><td class="o">${origCell('hqa',r)}</td><td>${cell('hqa',r)}</td></tr>`).join('')}
  <tr class="tt"><td>סה"כ שכר</td><td class="o">${fmt(432000)}</td><td>${tot('ksm')?fmt(tot('ksm')):'—'}</td><td class="o">${fmt(88000+0.12*exec)} <small>משוער</small></td><td>${tot('hqa')?fmt(tot('hqa')):'—'}</td></tr>
  <tr><td>שכר כאחוז מהביצוע</td><td class="o">${(432000/exec*100).toFixed(1)}%</td><td>${tot('ksm')?(tot('ksm')/exec*100).toFixed(1)+'%':'—'}</td><td class="o">${((88000+0.12*exec)/exec*100).toFixed(1)}%</td><td>${tot('hqa')?(tot('hqa')/exec*100).toFixed(1)+'%':'—'}</td></tr>
  <tr><td>אומדן ביצוע של המשרד</td><td class="o">כ-2,000,000</td><td><input class="fee" data-k="ksm" data-x="execEst" value="${track('ksm').data.execEst||''}" placeholder="—"></td><td class="o bad">לא נמסר</td><td><input class="fee" data-k="hqa" data-x="execEst" value="${track('hqa').data.execEst||''}" placeholder="—"></td></tr>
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
