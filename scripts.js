const TOKEN = '8321769764:AAEoSyQkhvidopTs_GWr8ggWNYtM93fjD5c';
const CHAT_ID = '-5063581710';
const URL_API = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

let activeVideo = null; // текущее активное видео

  function onFullScreenChange() {
    const isFull = document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement;
    if (!isFull && activeVideo) {
      activeVideo.pause();
      activeVideo.removeAttribute('controls');
      activeVideo = null;
    }
  }

  document.addEventListener('fullscreenchange', onFullScreenChange);
  document.addEventListener('webkitfullscreenchange', onFullScreenChange);
  document.addEventListener('msfullscreenchange', onFullScreenChange);

  document.querySelectorAll('.video-preview').forEach(video => {
    video.removeAttribute('controls');
    video.addEventListener('click', function() {
      activeVideo = video; // запоминаем
      video.setAttribute('controls','');
      const requestFS = video.requestFullscreen || video.webkitRequestFullscreen || video.msRequestFullscreen;
      if (requestFS) {
        requestFS.call(video);
      }
      video.play().catch(()=>{});
    });
  });

const licenseItems = document.querySelectorAll('.license-item');
const imgModal = document.getElementById('imgModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.querySelector('.modal-close');
const prevImg = document.getElementById('prevImg');
const nextImg = document.getElementById('nextImg');

let currentImages = [];
let currentIndex = 0;

licenseItems.forEach(item => {
  item.addEventListener('click', () => {
    currentImages = JSON.parse(item.getAttribute('data-pages'));
    currentIndex = 0;
    modalImage.src = currentImages[currentIndex];
    imgModal.style.display = 'flex';
    document.body.classList.add('modal-open');
  });
});

function closeImgModal() {
  imgModal.style.display = 'none';
  modalImage.src = '';
  document.body.classList.remove('modal-open');
}

prevImg.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    modalImage.src = currentImages[currentIndex];
  }
});

nextImg.addEventListener('click', () => {
  if (currentIndex < currentImages.length - 1) {
    currentIndex++;
    modalImage.src = currentImages[currentIndex];
  }
});

modalClose.addEventListener('click', closeImgModal);
imgModal.addEventListener('click', e => {
  if (e.target === imgModal) closeImgModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeImgModal();
});

const contactToggle = document.querySelector('.contact-toggle');
const contactModal = document.querySelector('.contact-modal');
const closeContactModal = document.querySelector('.close-contact-modal');

contactToggle.addEventListener('click', () => {
  contactModal.style.display = 'flex';
  document.body.style.overflow = 'hidden'; // блокируем скролл
});

closeContactModal.addEventListener('click', () => {
  contactModal.style.display = 'none';
  document.body.style.overflow = '';
});


const burgerToggle = document.querySelector('.burger-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const closeMenuBtn = document.querySelector('.close-menu');
const menuOverlay = document.querySelector('.menu-overlay');

burgerToggle.addEventListener('click', () => {
  mobileMenu.classList.add('open');
  menuOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
});

closeMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  menuOverlay.classList.remove('show');
  document.body.style.overflow = '';
});

menuOverlay.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  menuOverlay.classList.remove('show');
  document.body.style.overflow = '';
});


document.addEventListener("DOMContentLoaded", function () {
  const phoneInput = document.getElementById("callbackPhone");
  const phoneError = document.getElementById("phoneError");
  const nameInput = document.getElementById('callbackName');
  const form = document.getElementById("callbackForm");

  // Форматируем только если поле существует
  if (!phoneInput) return;

  // Утилитарная: форматирует чистую строк цифр в маску +7-(XXX)-XXX-XX-XX
  function formatDigitsToMask(digits) {
    // digits — строка только из цифр, начиная с 7 (или не содержащая 7)
    // Требуемый порядок: 11 цифр: 7 X X X X X X X X X X
    if (digits.startsWith("8")) digits = "7" + digits.slice(1);
    if (!digits.startsWith("7")) digits = "7" + digits;
    digits = digits.slice(0, 11);

    let res = "+7";
    if (digits.length > 1) res += "-(" + digits.substring(1, Math.min(4, digits.length));
    if (digits.length >= 4) res += ")-" + digits.substring(4, Math.min(7, digits.length));
    if (digits.length >= 7) res += "-" + digits.substring(7, Math.min(9, digits.length));
    if (digits.length >= 9) res += "-" + digits.substring(9, Math.min(11, digits.length));
    return res;
  }

  // Преобразует текущую позицию курсора в позицию по маске (и обратно)
  // Возвращает новую позицию курсора после форматирования
  function mapCursorPosition(oldValue, newValue, oldPos) {
    // счётчик цифр до курсора в старой строке
    const digitsBefore = (oldValue.slice(0, oldPos).match(/\d/g) || []).length;
    // проставим курсор после соответствующего количества цифр в новой строке
    if (digitsBefore === 0) {
      // если курсор в начале — ставим после "+7" если есть цифры, иначе в начало
      const firstDigitIndex = newValue.indexOf("7");
      return firstDigitIndex >= 0 ? newValue.indexOf("7") + 1 : 0;
    }
    // найдем позицию после digitsBefore-й цифры в новой строке
    let count = 0;
    for (let i = 0; i < newValue.length; i++) {
      if (/\d/.test(newValue[i])) count++;
      if (count === digitsBefore) return i + 1;
    }
    return newValue.length;
  }

  // Обработчик ввода — аккуратно форматируем и ставим курсор
  phoneInput.addEventListener("input", function (e) {
    const oldValue = phoneInput.value;
    const selectionStart = phoneInput.selectionStart;
    // получаем все цифры, т.е. raw
    const rawDigits = oldValue.replace(/\D/g, "");
    // форматируем
    const formatted = formatDigitsToMask(rawDigits);
    // находим новую позицию курсора
    const newPos = mapCursorPosition(oldValue, formatted, selectionStart);
    // записываем и ставим курсор
    phoneInput.value = formatted;
    phoneInput.setSelectionRange(newPos, newPos);

    // очищаем ошибку при любом изменении
    phoneInput.classList.remove("error");
    if (phoneError) phoneError.textContent = "";
  });

  // Контролируем вставку: вставляем только цифры
  phoneInput.addEventListener("paste", function (e) {
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData).getData("text");
    const digits = paste.replace(/\D/g, "");
    // вставляем цифры в текущую позицию
    const start = phoneInput.selectionStart;
    const end = phoneInput.selectionEnd;
    const curDigits = phoneInput.value.replace(/\D/g, "");
    // вычисляем позицию вставки по количеству цифр перед курсором
    const digitsBefore = (phoneInput.value.slice(0, start).match(/\d/g) || []).length;
    const newDigits = curDigits.slice(0, digitsBefore) + digits + curDigits.slice(digitsBefore + (end - start ? (phoneInput.value.slice(start, end).replace(/\D/g, "").length) : 0));
    const formatted = formatDigitsToMask(newDigits);
    phoneInput.value = formatted;
    // ставим курсор в конец вставленных цифр
    const cursorAfter = mapCursorPosition(phoneInput.value, phoneInput.value, (phoneInput.value.indexOf(formatted) >= 0 ? phoneInput.value.length : phoneInput.value.length));
    const pos = mapCursorPosition(formatted, formatted, formatted.length);
    phoneInput.setSelectionRange(pos, pos);
  });

  // Обработка submit — показать ошибку под полем, без alert
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const raw = phoneInput.value.replace(/\D/g, "");
    if (raw.length < 11) {
      phoneInput.classList.add("error");
      if (phoneError) phoneError.textContent = "Пожалуйста, введите полный номер телефона.";
      // плавное скролл к полю на мобильных
      phoneInput.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    // здесь можно добавить отправку формы (AJAX) — если нужен, скажи
    console.log('Заявка с сайта\n' + 'Имя:' + nameInput.value + '\n Телефон:' + phoneInput.value);
    let message = 'Заявка с сайта\n' + 'Имя: ' + nameInput.value + '\nТелефон: ' + phoneInput.value;
    axios.post(URL_API, {
      chat_id: CHAT_ID,
      parse_mode: 'html',
      text: message,
    }).then(() => {
      phoneInput.value = '';
      nameInput.value = '';
    })
  });
});

