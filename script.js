function login() {
  const nameEl = document.getElementById('name');
  const regEl = document.getElementById('reg');
  const branchEl = document.getElementById('branch');
  const emailEl = document.getElementById('email');
  const phoneEl = document.getElementById('phone');
  const output = document.getElementById('output');

  const n = (nameEl.value || '').trim();
  const r = (regEl.value || '').trim();
  const b = (branchEl.value || '').trim();
  const e = (emailEl.value || '').trim();
  const p = (phoneEl.value || '').trim();

  output.style.color = 'red';
  if (!n || !r || !b || !e || !p) {
    output.textContent = 'Please fill all details';
    return;
  }

  if (!e.endsWith('@gmail.com')) {
    output.textContent = 'Incorrect email address';
    return;
  }

  if (!/^\d{10}$/.test(p)) {
    output.textContent = 'Incorrect phone number';
    return;
  }

  output.style.color = 'green';
  output.innerHTML =
    'Name: ' + escapeHtml(n) + '<br>' +
    'Reg No: ' + escapeHtml(r) + '<br>' +
    'Branch: ' + escapeHtml(b) + '<br>' +
    'Email: ' + escapeHtml(e) + '<br>' +
    'Phone: ' + escapeHtml(p);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}