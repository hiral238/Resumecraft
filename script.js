const fields = ['name','email','phone','location','summary','links','degree','college','gradYear','educationDetail','skills','projects'];
const $ = id => document.getElementById(id);
let template = 'modern';

function updatePreview() {
  const name = $('name').value.trim() || 'Your Name';
  $('pName').textContent = name;
  const contact = [$('location').value.trim(), $('phone').value.trim(), $('email').value.trim()].filter(Boolean);
  $('pContact').textContent = contact.join('  ·  ');
  $('pLinks').textContent = $('links').value.trim();
  $('pLinks').style.display = $('links').value.trim() ? 'block' : 'none';
  $('pSummary').textContent = $('summary').value.trim();
  $('summarySection').style.display = $('summary').value.trim() ? 'block' : 'none';
  $('pDegree').textContent = $('degree').value.trim();
  $('pYear').textContent = $('gradYear').value.trim();
  $('pCollege').textContent = $('college').value.trim();
  $('pEducationDetail').textContent = $('educationDetail').value.trim();
  $('pSkills').innerHTML = '';
  $('skills').value.split(',').map(s => s.trim()).filter(Boolean).forEach(skill => {
    const li = document.createElement('li'); li.textContent = skill; $('pSkills').appendChild(li);
  });
  $('pProjects').innerHTML = '';
  $('projects').value.split('\n').map(s => s.trim()).filter(Boolean).forEach(line => {
    const splitAt = line.indexOf('—') >= 0 ? line.indexOf('—') : line.indexOf('-');
    const title = splitAt >= 0 ? line.slice(0, splitAt).trim() : line;
    const description = splitAt >= 0 ? line.slice(splitAt + 1).replace(/^—\s*/, '').trim() : '';
    const div = document.createElement('div'); div.className = 'project-entry';
    const strong = document.createElement('strong'); strong.textContent = title;
    div.appendChild(strong);
    if (description) { const p = document.createElement('p'); p.textContent = description; div.appendChild(p); }
    $('pProjects').appendChild(div);
  });
  $('resume').className = `resume ${template}`;
}
fields.forEach(id => $(id).addEventListener('input', updatePreview));
document.querySelectorAll('.template-card').forEach(button => button.addEventListener('click', () => {
  template = button.dataset.template;
  document.querySelectorAll('.template-card').forEach(b => b.classList.toggle('active', b === button));
  updatePreview();
}));
function downloadPDF() {
  updatePreview();
  window.print();
}
$('downloadTop').addEventListener('click', downloadPDF);
$('downloadBottom').addEventListener('click', downloadPDF);
updatePreview();
