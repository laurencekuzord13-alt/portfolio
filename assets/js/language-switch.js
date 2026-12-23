const languageSwitch = document.createElement('a');
const englishPage = document.documentElement.lang === 'en';
languageSwitch.className = 'language-switch';
languageSwitch.href = englishPage ? 'index.html' : 'index-en.html';
languageSwitch.textContent = englishPage ? 'FR' : 'EN';
languageSwitch.setAttribute('aria-label', englishPage ? 'Switch to French' : 'Passer en anglais');
document.querySelector('.nav-cta')?.before(languageSwitch);
