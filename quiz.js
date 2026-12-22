// Логика викторины DriodQuest по методичке: вопросы, проверка ответа, подсказка.
// Как это выглядит на экране, решают style.css и app.js.

/* Один вопрос с ответом «да» или «нет» */
class Question {
  constructor(text, answer, why) {
    this.text = text;
    this.answer = answer;   // true значит «да», false значит «нет»
    this.why = why;         // короткое объяснение
  }
}

/* Вся викторина: какой вопрос открыт, что ответили, где подсмотрели */
class Quiz {
  constructor(storageName, questions) {
    this.storageName = storageName;
    this.questions = questions;
    const saved = JSON.parse(localStorage.getItem(storageName) || 'null');
    this.index = saved ? saved.index : 0;
    this.answers = saved ? saved.answers : {};   // номер вопроса: { given, mark }
    this.peeked = saved ? saved.peeked : [];     // номера вопросов, где подсмотрели ответ
  }

  save() {
    const { index, answers, peeked } = this;
    localStorage.setItem(this.storageName, JSON.stringify({ index, answers, peeked }));
  }

  get current() { return this.questions[this.index]; }
  get size() { return this.questions.length; }
  get answered() { return this.answers[this.index]; }

  go(index) {
    this.index = (index + this.size) % this.size;   // после последнего вопроса идёт первый
    this.save();
  }

  // Проверка ответа. Если ответ подсмотрели, он не засчитывается
  check(given) {
    if (this.answered) return;
    let mark = given === this.current.answer ? 'right' : 'wrong';
    if (this.peeked.includes(this.index)) mark = 'deceit';
    this.answers[this.index] = { given, mark };
    this.save();
  }

  // Подсказка запоминается, поэтому её нельзя скрыть поворотом экрана или кнопкой «Далее»
  peek() {
    if (!this.peeked.includes(this.index)) this.peeked.push(this.index);
    this.save();
  }

  get rightCount() { return Object.values(this.answers).filter(a => a.mark === 'right').length; }
  get finished() { return Object.keys(this.answers).length === this.size; }

  restart() {
    this.index = 0;
    this.answers = {};
    this.peeked = [];
    this.save();
  }
}

const MESSAGES = { right: 'Верно!', wrong: 'Неверно!', deceit: 'Обманывать нельзя.' };

/* Связывает викторину с кнопками на странице. Экранов два: вопрос и «Обмануть!» */
class QuizScreen {
  constructor(quiz, paint) {
    this.quiz = quiz;
    this.paint = paint || (() => {});   // дополнительная отрисовка, у каждого приложения своя
    const on = (id, action) => {
      document.getElementById(id).addEventListener('click', () => { action(); this.draw(); });
    };
    on('yes', () => quiz.check(true));
    on('no', () => quiz.check(false));
    on('next', () => quiz.go(quiz.index + 1));
    on('prev', () => quiz.go(quiz.index - 1));
    on('question', () => quiz.go(quiz.index + 1));   // нажатие на сам вопрос тоже листает дальше
    on('cheat', () => { location.hash = 'deceit'; });
    on('show', () => quiz.peek());
    on('back', () => { location.hash = ''; });
    on('again', () => { if (confirm('Начать викторину заново?')) quiz.restart(); });
    window.addEventListener('hashchange', () => this.draw());
    this.draw();
  }

  draw() {
    const { quiz } = this;
    const { current, answered } = quiz;
    const put = (id, text) => {
      const element = document.getElementById(id);
      element.textContent = text;
      element.hidden = !text;
    };

    const deceit = location.hash === '#deceit' && !answered;
    document.getElementById('quest').hidden = deceit;
    document.getElementById('deceit').hidden = !deceit;

    put('number', `${quiz.index + 1} из ${quiz.size}`);
    put('question', current.text);
    put('verdict', answered ? MESSAGES[answered.mark] : '');
    put('why', answered ? current.why : '');
    put('total', quiz.finished ? `Верных ответов: ${quiz.rightCount} из ${quiz.size}` : '');

    for (const [id, value] of [['yes', true], ['no', false]]) {
      const button = document.getElementById(id);
      button.disabled = Boolean(answered);
      button.setAttribute('aria-pressed', Boolean(answered) && answered.given === value);
    }
    document.getElementById('cheat').disabled = Boolean(answered);

    const shown = quiz.peeked.includes(quiz.index);
    put('answerText', shown ? `Ответ: ${current.answer ? 'Да' : 'Нет'}` : '');
    document.getElementById('show').hidden = shown;

    // По этим меткам style.css меняет цвета
    document.body.dataset.mark = answered ? answered.mark : '';
    document.body.dataset.truth = answered ? (current.answer ? 'yes' : 'no') : '';
    this.paint(quiz);
  }
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
