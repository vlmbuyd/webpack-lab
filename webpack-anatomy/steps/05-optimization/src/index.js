import './style.css';
import { formatDate } from './utils.js';
// (2)(3) 지금은 정적 import 다. 이걸 언제 로드되게 바꿀지 생각해본다.
import { renderReport } from './report.js';

const button = document.createElement('button');
button.textContent = '리포트 열기';
document.body.append(button);

button.addEventListener('click', () => {
  renderReport(document.body);
});

console.log(formatDate(new Date()));
