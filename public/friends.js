const form = document.getElementById('friend-form');
const input = document.getElementById('friend-name');
const list = document.getElementById('friend-list');
const errorEl = document.getElementById('friend-error');

function render(friends) {
  list.replaceChildren(
    ...friends.map((name) => {
      const li = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = name; // textContent avoids HTML injection

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'btn-delete';
      del.textContent = 'Delete';
      del.setAttribute('aria-label', `Delete ${name}`);
      del.addEventListener('click', () => deleteFriend(name));

      li.append(label, del);
      return li;
    })
  );
}

async function loadFriends() {
  const res = await fetch('/api/friends');
  render(await res.json());
}

async function deleteFriend(name) {
  errorEl.textContent = '';
  const res = await fetch(`/api/friends/${encodeURIComponent(name)}`, { method: 'DELETE' });
  const data = await res.json();
  if (!res.ok) {
    errorEl.textContent = data.error || 'Something went wrong';
    return;
  }
  render(data);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorEl.textContent = '';
  const res = await fetch('/api/friends', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: input.value }),
  });
  const data = await res.json();
  if (!res.ok) {
    errorEl.textContent = data.error || 'Something went wrong';
    return;
  }
  render(data);
  input.value = '';
  input.focus();
});

loadFriends().catch(() => {
  errorEl.textContent = 'Could not load friends list';
});
