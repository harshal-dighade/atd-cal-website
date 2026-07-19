// Classes held so far (1 Jul – 16 Jul, today) and total for term (1 Jul – 24 Oct 2026, holidays/MSE-I removed)
const subjects = {
  LA:   { name: 'LA',   full: 'Linear Algebra',                  soFar: 9, total: 59 },
  OOP:  { name: 'OOP',  full: 'Object Oriented Programming',     soFar: 8, total: 44 },
  CAO:  { name: 'CAO',  full: 'Computer Architecture & Org.',    soFar: 7, total: 44 },
  FOME: { name: 'FOME', full: 'Fundamentals of Mgmt. & Econ.',   soFar: 8, total: 45 },
  DSPD: { name: 'DSPD', full: 'Data Structure & Program Design', soFar: 7, total: 45 },
  ESPM: { name: 'ESPM', full: 'Env. Sustainability & Pollution', soFar: 5, total: 30 },
};
const TODAY_LABEL = '16 Jul 2026';

let activeKey = null;
const grid = document.getElementById('subjectGrid');
const missInput = document.getElementById('missDays');
const targetInput = document.getElementById('targetPct');
const resultCard = document.getElementById('resultCard');
const targetResult = document.getElementById('targetResult');
const emptyHint = document.getElementById('emptyHint');
const metaTotal = document.getElementById('metaTotal');
const metaAttended = document.getElementById('metaAttended');

Object.keys(subjects).forEach(key => {
  const btn = document.createElement('button');
  btn.className = 'subject-btn';
  btn.textContent = subjects[key].name;
  btn.type = 'button';
  btn.addEventListener('click', () => {
    activeKey = key;
    document.querySelectorAll('.subject-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    metaTotal.textContent = subjects[key].full;
    metaAttended.textContent = `${subjects[key].total} classes total`;
    emptyHint.style.display = 'none';
    calculate();
  });
  grid.appendChild(btn);
});

function marksFromPct(pct){
  if(pct < 75) return 0;
  if(pct < 80) return 1;
  if(pct < 85) return 2;
  if(pct < 90) return 3;
  if(pct < 95) return 4;
  return 5;
}

function calculate(){
  if(!activeKey){
    resultCard.classList.remove('show');
    targetResult.classList.remove('show');
    return;
  }
  const total = subjects[activeKey].total;

  let missedTillToday = parseInt(missInput.value, 10);
  if(isNaN(missedTillToday) || missedTillToday < 0) missedTillToday = 0;
  if(missedTillToday > total) missedTillToday = total;

  const attended = total - missedTillToday;
  const pct = total > 0 ? (attended / total) * 100 : 0;
  const pctRounded = Math.round(pct * 10) / 10;
  const marks = marksFromPct(pct);

  document.getElementById('pctVal').textContent = pctRounded + '%';
  document.getElementById('pctSub').textContent = `${attended} / ${total} classes attended`;
  document.getElementById('barFill').style.width = Math.min(pct,100) + '%';

  let barColor = '#b5482a';
  let statusText = '';
  if(pct < 75){
    barColor = '#b5482a';
    statusText = `🚫 You are detained. ${Math.ceil(0.75*total - attended)} more class${Math.ceil(0.75*total-attended)===1?'':'es'} needed to clear the cutoff (assuming no further absences). Better bring that medical certificate 😉`;
  } else if(pct < 85){
    barColor = '#c98a2c';
    statusText = `Above cutoff, but there's room to climb the marks ladder.`;
  } else {
    barColor = '#2f6b4f';
    statusText = `Comfortably clear of the 75% cutoff.`;
  }
  document.getElementById('barFill').style.background = barColor;
  document.getElementById('statusLine').textContent = statusText;
  document.getElementById('marksVal').textContent = marks;

  const scaleRow = document.getElementById('scaleRow');
  scaleRow.innerHTML = '';
  for(let i=1;i<=5;i++){
    const seg = document.createElement('div');
    seg.className = 'scale-seg' + (i <= marks ? ' filled' : '');
    scaleRow.appendChild(seg);
  }

  resultCard.classList.add('show');
  calculateTarget(total, missedTillToday);
}

function calculateTarget(total, missedTillToday){
  missedTillToday = missedTillToday || 0;
  const raw = targetInput.value;
  if(raw === '' || raw === null){
    targetResult.classList.remove('show');
    return;
  }
  let target = parseFloat(raw);
  if(isNaN(target)) { targetResult.classList.remove('show'); return; }
  if(target < 0) target = 0;
  if(target > 100) target = 100;

  const requiredClasses = Math.ceil((target/100) * total);
  const maxMissable = total - requiredClasses;
  const stillMissable = maxMissable - missedTillToday;

  targetResult.classList.add('show');

  if(requiredClasses > total){
    targetResult.classList.remove('ok');
    targetResult.classList.add('warn');
    targetResult.innerHTML = `<div class="big">Not achievable — only <b>${total}</b> classes exist this term.</div>`;
  } else if(missedTillToday === 0){
    targetResult.classList.remove('warn');
    targetResult.classList.add('ok');
    targetResult.innerHTML = `
      <div class="big">Attend <b>${requiredClasses}</b> / ${total} classes</div>
      <div class="small">to reach ${target}% — meaning you can miss at most <b>${maxMissable}</b> class${maxMissable===1?'':'es'} the whole term.</div>
    `;
  } else if(stillMissable >= 0){
    targetResult.classList.remove('warn');
    targetResult.classList.add('ok');
    targetResult.innerHTML = `
      <div class="big">Attend <b>${requiredClasses}</b> / ${total} classes</div>
      <div class="small">You've already missed <b>${missedTillToday}</b> till today — that's fine, you can still miss <b>${stillMissable}</b> more${stillMissable===0?' (no room left)':''} and hit ${target}%.</div>
    `;
  } else {
    targetResult.classList.remove('ok');
    targetResult.classList.add('warn');
    const over = Math.abs(stillMissable);
    targetResult.innerHTML = `
      <div class="big">Attend <b>${requiredClasses}</b> / ${total} classes</div>
      <div class="small">The <b>${missedTillToday}</b> classes you've already missed till today already goes <b>${over}</b> over the limit for ${target}% — you can't afford to miss any more, and you'd need extra credit or condonation to recover.</div>
    `;
  }
}

missInput.addEventListener('input', calculate);
targetInput.addEventListener('input', () => {
  if(activeKey){
    let missedTillToday = parseInt(missInput.value, 10);
    if(isNaN(missedTillToday) || missedTillToday < 0) missedTillToday = 0;
    calculateTarget(subjects[activeKey].total, missedTillToday);
  }
});
