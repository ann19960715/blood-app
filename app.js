const form = document.getElementById('bpForm');
const entriesList = document.getElementById('entries');
const clearBtn = document.getElementById('clearBtn');

let entries = JSON.parse(localStorage.getItem('bpEntries') || '[]');

function saveEntries(){
  localStorage.setItem('bpEntries', JSON.stringify(entries));
}

function renderEntries(){
  entriesList.innerHTML = '';
  if(entries.length === 0){
    entriesList.innerHTML = '<li class="empty">尚無紀錄</li>';
    return;
  }

  // newest first
  entries.slice().reverse().forEach(e => {
    const li = document.createElement('li');
    li.className = 'entry';
    li.innerHTML = `
      <div class="time">${e.datetime}</div>
      <div class="vals">收縮壓：<strong>${e.systolic}</strong> / 舒張壓：<strong>${e.diastolic}</strong> mmHg，脈搏：<strong>${e.pulse}</strong> bpm，藥物：${e.medication}</div>
      <div class="notes">${e.notes ? '備註：' + escapeHtml(e.notes) : ''}</div>
    `;
    entriesList.appendChild(li);
  });
}

function escapeHtml(str){
  return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[s]);
}

form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const s = parseInt(document.getElementById('systolic').value, 10);
  const d = parseInt(document.getElementById('diastolic').value, 10);
  const p = parseInt(document.getElementById('pulse').value, 10);
  const med = document.getElementById('medication').value;
  const notes = document.getElementById('notes').value.trim();

  if(Number.isNaN(s) || Number.isNaN(d) || Number.isNaN(p)){
    alert('請輸入有效的數值');
    return;
  }

  const entry = {
    systolic: s,
    diastolic: d,
    pulse: p,
    medication: med,
    notes: notes,
    datetime: new Date().toLocaleString('zh-TW')
  };

  entries.push(entry);
  saveEntries();
  renderEntries();
  form.reset();
});

clearBtn.addEventListener('click', () => {
  if(!confirm('確定要清除所有紀錄？')) return;
  entries = [];
  saveEntries();
  renderEntries();
});

// initial render
renderEntries();
