// 이 중 index.js 가 실제로 쓰는 것은 하나뿐이다.
// 나머지가 최종 번들에 남는지 analyzer 와 번들 검색으로 확인한다.

export function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

export function neverUsedA() {
  return 'A'.repeat(1000);
}

export function neverUsedB() {
  return 'B'.repeat(1000);
}
