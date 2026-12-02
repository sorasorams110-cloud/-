const groups = {
  letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?'
};

const form = document.querySelector('#generator');
const lengthInput = document.querySelector('#length');
const result = document.querySelector('#password');
const copy = document.querySelector('#copy');
const status = document.querySelector('#status');
const randomWord = new Uint32Array(1);

function randomIndex(size) {
  const limit = 2 ** 32 - (2 ** 32 % size);
  do {
    globalThis.crypto.getRandomValues(randomWord);
  } while (randomWord[0] >= limit);
  return randomWord[0] % size;
}

function clearResult() {
  result.value = '';
  copy.disabled = true;
  status.textContent = '';
}

form.addEventListener('input', event => {
  if (event.target !== result) clearResult();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  clearResult();

  const chosen = [...form.querySelectorAll('[name="kind"]:checked')]
    .map(input => groups[input.value]);
  const length = lengthInput.valueAsNumber;

  if (!chosen.length) {
    status.textContent = '使う文字の種類を、ひとつ以上選んでね。';
    return;
  }

  if (length < chosen.length) {
    status.textContent = '選んだ種類がすべて入るように、文字数を増やしてね。';
    return;
  }

  if (!globalThis.crypto?.getRandomValues) {
    status.textContent = 'このブラウザーではパスワードを作れません。';
    return;
  }

  const pool = chosen.join('');
  const password = chosen.map(group => group[randomIndex(group.length)]);

  while (password.length < length) {
    password.push(pool[randomIndex(pool.length)]);
  }

  for (let i = password.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [password[i], password[j]] = [password[j], password[i]];
  }

  result.value = password.join('');
  copy.disabled = false;
  status.textContent = 'パスワードができたよ。';
});

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(result.value);
    status.textContent = 'コピーしたよ。';
  } catch {
    result.focus();
    result.select();
    status.textContent = '選んだ文字を、端末のコピー操作でコピーしてね。';
  }
});
