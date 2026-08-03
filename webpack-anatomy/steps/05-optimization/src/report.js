// 첫 화면에는 필요 없지만 덩치가 있는 모듈. 청크가 갈라지는지 확인하기 좋다.
const ROWS = Array.from({ length: 500 }, (_, i) => ({
  id: i,
  label: `row-${i}`,
  score: (i * 37) % 100,
}));

export function renderReport(root) {
  const list = document.createElement('ul');
  list.className = 'report';
  for (const row of ROWS) {
    const li = document.createElement('li');
    li.textContent = `${row.label} — ${row.score}`;
    list.append(li);
  }
  root.append(list);
}
