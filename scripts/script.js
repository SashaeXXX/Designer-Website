const video = document.querySelector('.video-background');

let videoDuration = 0;

video.addEventListener('loadedmetadata', () => { videoDuration = video.duration; });
if (video.readyState >= 1) videoDuration = video.duration;

const LERP = 0.01;
const DONE_THRESHOLD = 0.01;

let displayTime   = 0;
let targetTime    = 0;
let seekPending   = false;
let rafId         = null;

function tick() {
  
  displayTime += (targetTime - displayTime) * LERP;

  
  if (!seekPending) {
    video.currentTime = displayTime;
    seekPending = true;
  }

  if (Math.abs(displayTime - targetTime) > DONE_THRESHOLD) {
    rafId = requestAnimationFrame(tick);
  } else {
    if (!seekPending) video.currentTime = targetTime;
    displayTime = targetTime;
    rafId = null;
  }
}

video.addEventListener('seeked', () => { seekPending = false; });

function scrubTo(time) {
  targetTime = time;
  if (!rafId) rafId = requestAnimationFrame(tick);
}

const swiperText = new Swiper('.swiper', {
  speed: 1600,
  mousewheel: {},
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    prevEl: '.swiper-button-prev',
    nextEl: '.swiper-button-next',
  },
});

swiperText.on('slideChange', function () {
  if (!videoDuration) return;
  const totalSlides = this.slides.length - 1;
  scrubTo((videoDuration / totalSlides) * this.realIndex);
});

swiperText
  .on('slideChangeTransitionStart', () => video.classList.add('change'))
  .on('slideChangeTransitionEnd',   () => video.classList.remove('change'));