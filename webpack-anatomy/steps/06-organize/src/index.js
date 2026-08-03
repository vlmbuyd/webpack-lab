import './style.css';
// (3) alias 를 붙인 뒤 이 상대 경로가 어떻게 짧아지는지 확인한다.
import { greet } from './utils/greet.js';

// (2) 환경변수 주입 후 dev / prod 빌드에서 값이 어떻게 달라지는지 본다.
// console.log(process.env.NODE_ENV, API_BASE_URL);

document.body.textContent = greet('organize');
