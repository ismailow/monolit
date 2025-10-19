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

