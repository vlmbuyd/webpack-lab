export function render(root) {
  root.innerHTML = '';

  const message = document.createElement('p');
  message.className = 'message';
  message.textContent = 'dev server step'; // 이 문자열을 고쳐가며 확인한다
  root.append(message);
}
