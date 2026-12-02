const quiz = document.querySelector('#quiz');
const questions = [...quiz.querySelectorAll('.quiz-question')];
const result = document.querySelector('#quiz-result');

quiz.addEventListener('submit', event => {
  event.preventDefault();
  if (!quiz.reportValidity()) return;

  let correct = 0;

  for (const question of questions) {
    const selected = question.querySelector('input:checked');
    const isCorrect = selected.value === question.dataset.answer;
    const feedback = question.querySelector('.quiz-feedback');

    correct += Number(isCorrect);
    feedback.querySelector('strong').textContent = isCorrect ? '正解。' : '不正解。';
    feedback.hidden = false;
  }

  result.textContent =
    `${questions.length}問中${correct}問正解です。各設問の下に、答えの解説を表示しました。`;
  result.hidden = false;
  result.focus();
});

function clearResults() {
  result.hidden = true;
  for (const question of questions) {
    question.querySelector('.quiz-feedback').hidden = true;
  }
}

quiz.addEventListener('change', clearResults);
quiz.addEventListener('reset', clearResults);
