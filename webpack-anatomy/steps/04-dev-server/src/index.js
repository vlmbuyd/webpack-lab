import './style.css';
import { render } from './panel.js';

const root = document.createElement('div');
root.id = 'root';
document.body.append(root);

// 입력값을 넣어둔 채로 코드를 고쳐본다. 살아남는가?
const input = document.createElement('input');
input.placeholder = '여기에 아무거나 입력해두고 코드를 고쳐보자';
document.body.prepend(input);

render(root);

// (3) HMR: 이 모듈이 갱신될 때 무엇을 해야 하는지 직접 알려줘야 한다.
// if (import.meta.webpackHot) {
//   import.meta.webpackHot.accept('./panel.js', () => { ... });
// }
