// DriodQuest: викторина «Хорошо ли вы знаете Android».
// Викторина идёт по старому телевизору: вопросы переключаются как каналы.

const questions = [
  // Вопросы из методички
  new Question('ОС Android основана на ядре Linux.', true,
    'Android работает на изменённом ядре Linux.'),
  new Question('Разметка LinearLayout позиционирует свои дочерние элементы в строки и столбцы.', false,
    'LinearLayout ставит элементы только в одну строку или в один столбец.'),
  new Question('Компонент Android-приложения Service предоставляет доступ к данным.', false,
    'Доступ к данным даёт ContentProvider, а Service работает в фоне.'),
  new Question('Ресурсы приложения содержатся в отдельном файле XML.', true,
    'Например, строки лежат в strings.xml.'),
  new Question('AndroidManifest.xml предоставляет системе основную информацию о программе.', true,
    'В нём перечислены активности и разрешения.'),
  // Пять вопросов из самостоятельного задания
  new Question('Приёмник Broadcast Receiver ловит сообщения системы.', true,
    'Например, о том, что батарея садится.'),
  new Question('Android работает только на телефонах.', false,
    'Есть планшеты, часы, телевизоры и другие устройства.'),
  new Question('Картинки приложения хранят в папке res/drawable.', true,
    'Для разных экранов делают отдельные папки drawable.'),
  new Question('Надписи лучше писать прямо в коде Java.', false,
    'Их хранят в strings.xml, так проще переводить приложение.'),
  new Question('Bundle помогает сохранить данные при повороте экрана.', true,
    'Данные записывают в onSaveInstanceState.')
];

new QuizScreen(new Quiz('dzhandarov.driodquest', questions));
