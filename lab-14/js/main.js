import '../css/style.css';
import profilePic from '../img/327e102727f8803676f1e5a26c4e31dbaf5cba56.png';

// const header = document.querySelector('.profile-card');
// if (header) {
//   const img = document.createElement('img');
//   img.src = profilePic;
//   img.className = 'profile-img';
//   header.prepend(img);
// }

const editables = document.querySelectorAll('[contenteditable="true"]');

editables.forEach(el => {

  const saved = localStorage.getItem(el.id);
  if (saved && el.id) el.innerText = saved;

  el.addEventListener('input', () => {
    if (el.id) localStorage.setItem(el.id, el.innerText);
    
    el.style.transition = 'color 0.3s';
    el.style.color = '#2ecc71';
    setTimeout(() => el.style.color = '', 300);
  });
});

const toolsList = document.getElementById('tools-list');
const addToolBtn = document.getElementById('add-tool-btn');

function saveTools() {
  const tools = Array.from(document.querySelectorAll('.tool-tag'))
                     .map(tag => tag.innerText);
  localStorage.setItem('resume-tools', JSON.stringify(tools));
}

function createToolTag(text = 'New Tool') {
  if (!toolsList) return;
  const tag = document.createElement('span');
  tag.className = 'tool-tag';
  tag.contentEditable = true;
  tag.innerText = text;
  tag.addEventListener('input', saveTools);
  toolsList.appendChild(tag);
}

function loadTools() {
  const saved = localStorage.getItem('resume-tools');
  if (saved && toolsList) {
    toolsList.innerHTML = ''; 
    JSON.parse(saved).forEach(text => createToolTag(text));
  }
}

if (addToolBtn) {
  addToolBtn.addEventListener('click', () => {
    createToolTag();
    saveTools();
  });
}

document.addEventListener('mousedown', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;

  const ripple = document.createElement('div');
  ripple.className = 'ripple';
  
  const rect = card.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${e.clientX - rect.left - size/2}px`;
  ripple.style.top = `${e.clientY - rect.top - size/2}px`;

  card.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
});

const downloadBtn = document.getElementById('download-btn');
if (downloadBtn) {
  downloadBtn.addEventListener('click', () => window.print());
}
document.addEventListener('mousedown', function (e) {
  const target = e.target.closest('.card') || e.target.closest('button');
  
  if (target) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = `${size}px`;
    
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    target.appendChild(ripple);

    ripple.addEventListener('animationend', () => {
      ripple.remove();
    });
  }
});

loadTools();
