const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

function addTask() {
  const v = input.value.trim();
  if (!v) return;
  const li = document.createElement('li');
  li.className = 'todo-item';
  li.style.display = 'flex';
  li.style.alignItems = 'center';
  li.style.gap = '10px';
  li.style.listStyle = 'none';
  const text = document.createElement('div');
  text.className = 'todo-text';
  text.textContent = v;
  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.className = 'todo-check';
  cb.setAttribute('aria-label', 'Mark complete');
  cb.style.marginRight = '10px';
  cb.style.cursor = 'pointer';
  li.appendChild(cb);
  text.style.flex = '1';
  li.appendChild(text);
  list.appendChild(li);
  input.value = '';
  input.focus();
}

const form = document.getElementById('todo-form');
form.addEventListener('submit', (e) => { e.preventDefault(); });
addBtn.addEventListener('click', addTask);

function toggleCompleted(li, force) {
  const text = li.querySelector('.todo-text');
  const cb = li.querySelector('.todo-check');
  let done;
  if (typeof force === 'boolean') {
    done = !!force;
    li.classList.toggle('is-completed', done);
  } else {
    done = !li.classList.contains('is-completed');
    li.classList.toggle('is-completed');
  }
  if (cb) cb.checked = done;
  if (text) {
    const muted = getComputedStyle(document.documentElement).getPropertyValue('--muted').trim() || '#6b7280';
    text.style.textDecoration = done ? 'line-through' : '';
    text.style.color = done ? muted : '';
  }
}

list.addEventListener('click', (e) => {
  const li = e.target.closest('.todo-item');
  if (!li || !list.contains(li)) return;
  if (e.target.classList && e.target.classList.contains('todo-check')) return;
  const cb = li.querySelector('.todo-check');
  const next = !(cb && cb.checked);
  toggleCompleted(li, next);
});

list.addEventListener('keydown', (e) => {
  if (e.target.classList && e.target.classList.contains('todo-check')) return;
  if (e.key === 'Enter' || e.key === ' ') {
    const li = e.target.closest('.todo-item');
    if (!li) return;
    e.preventDefault();
    const cb = li.querySelector('.todo-check');
    const next = !(cb && cb.checked);
    toggleCompleted(li, next);
  }
});

list.addEventListener('change', (e) => {
  if (e.target.classList && e.target.classList.contains('todo-check')) {
    const li = e.target.closest('.todo-item');
    if (!li) return;
    toggleCompleted(li, e.target.checked);
  }
});

