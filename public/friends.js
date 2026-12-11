const form = document.getElementById('friend-form');
const input = document.getElementById('friend-name');
const list = document.getElementById('friend-list');
const errorEl = document.getElementById('friend-error');

function render(friends) {
  list.replaceChildren(
    ...friends.map((name) => {
      const li = document.createElement('li');
      li.textContent = name; // textContent avoids HTML injection
      return li;
    })
  );
}

async function loadFriends() {
  const res = await fetch('/api/friends');
  render(await res.json());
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
