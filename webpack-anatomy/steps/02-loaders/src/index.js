// (3) CSS 를 붙일 때 주석을 푼다.
// import './style.css';

// (4) asset modules 를 붙일 때 주석을 푼다.
// import logoUrl from './assets/logo.svg';

// (1) 트랜스파일 확인용 — 신문법
const users = [
  { name: 'kim', age: 20 },
  { name: 'lee', age: 30 },
];

const oldest = users.reduce((a, b) => (a.age > b.age ? a : b));
const label = oldest?.name ?? 'unknown';

class Greeter {
  #prefix = 'hello';
  greet(name) {
    return `${this.#prefix}, ${name}!`;
  }
}

// (2) 폴리필 확인용 — 문법이 아니라 "API"
console.log(new Greeter().greet(label));
console.log([1, [2, [3]]].flat(2));
console.log(Object.fromEntries([['a', 1]]));

document.body.textContent = new Greeter().greet(label);
