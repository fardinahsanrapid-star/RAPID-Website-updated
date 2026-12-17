(() => {
  const input = document.getElementById('seminar-search');
  if (!input) return;
  const rows = [...document.querySelectorAll('.rapid-seminar-row')];
  const update = () => {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    for (const row of rows) row.hidden = !words.every(word => row.textContent.toLowerCase().includes(word));
    const count = rows.filter(row => !row.hidden).length;
    document.getElementById('seminar-count').textContent = count + (count === 1 ? ' seminar' : ' seminars');
    document.getElementById('seminar-empty').hidden = count > 0;
  };
  input.addEventListener('input', update);
  update();
})();
