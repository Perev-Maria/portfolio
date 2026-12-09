document.addEventListener('click', function (e) {
    const prevBtn = e.target.closest('.slider-btn.prev');
    const nextBtn = e.target.closest('.slider-btn.next');
    const dotBtn = e.target.closest('.dot');

    if (!prevBtn && !nextBtn && !dotBtn) return; //клик по кнопке или соседний элемент, остальное не работает

    const section = e.target.closest('.gallery-slider-section');
    if (!section) return;

    e.preventDefault();

    const track = section.querySelector('.slider-track'); //слайдер на который нажали и все элменты в нем сохраняет
    const slides = Array.from(section.querySelectorAll('.slide'));
    const dots = Array.from(section.querySelectorAll('.dot'));
    const captionTitle = section.querySelector('.slide-caption h4');
    const captionAuthor = section.querySelector('.slide-caption p');

    if (!track || !slides.length) return;

    let currentIndex = slides.findIndex(slide => slide.classList.contains('active')); //активный слайд
    if (currentIndex === -1) currentIndex = 0;

    if (prevBtn) { //крутит по кругу
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    } else if (nextBtn) {
        currentIndex = (currentIndex + 1) % slides.length;
    } else if (dotBtn) {
        currentIndex = dots.indexOf(dotBtn);
    }

    track.style.transform = `translateX(-${currentIndex * 100}%)`; //сдвигает на ширину нужного кол-ва слайдов

    slides.forEach((slide, i) => slide.classList.toggle('active', i === currentIndex)); //ставит активность для показываемого слайда
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));

    const activeSlide = slides[currentIndex]; //подставляет активный слайд
    if (captionTitle) {
        captionTitle.textContent = activeSlide.dataset.title || '';
    }
    if (captionAuthor) {
        captionAuthor.textContent = activeSlide.dataset.author || '';
    }
});

const likeBtns = document.querySelectorAll('.like-btn'); //все кнопки

likeBtns.forEach((btn) => { //по каждой 
  const photoId = btn.dataset.id;
  const countEl = btn.querySelector('.like-count');
  const heart = btn.querySelector('.heart-icon'); 
  let likeCount = Number(countEl.textContent) || 0; 

  
  //есть лайк или не
  if (localStorage.getItem(photoId) === 'true') {
    btn.classList.add('active');
    likeCount += 1;
    countEl.textContent = likeCount;
    heart.style.fill = '#000';
  }

  //обработка кнопки
  btn.addEventListener('click', (event) => {
    event.stopPropagation();

    //лайк/не лайк 
    if (!btn.classList.contains('active')) {
      btn.classList.add('active');
      likeCount += 1;
      heart.style.fill = '#000';
      localStorage.setItem(photoId, 'true'); //ставит лайк
    } else {
      btn.classList.remove('active');
      likeCount -= 1;
      heart.style.fill = 'transparent';
      localStorage.setItem(photoId, 'false'); //убирает
    }

    countEl.textContent = likeCount; //показывает что в итоге
  });
});
