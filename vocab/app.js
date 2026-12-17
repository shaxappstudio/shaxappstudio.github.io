const APP_NAME = 'Dictionrise';

if (APP_NAME) {
  for (const element of document.querySelectorAll('[data-app-name]')) element.textContent = APP_NAME;
  document.title = document.title.replace('Vocabulary app', APP_NAME);
}
