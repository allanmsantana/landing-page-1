const sliderObj = document.querySelector('section.slider .slider-wrapper');
const sliderItems = sliderObj.querySelectorAll('.slider-item');
let idx = 0;

function sliderFn(slider, value) {
  const slideWidth = sliderItems[0].clientWidth;
  idx += value;

  if (idx >= sliderItems.length)
    idx = 0;

  if (idx < 0)
    idx = sliderItems.length -1;
  
  slider.scrollLeft = slideWidth * idx;
}

setInterval(() => sliderFn(sliderObj, 1), 5000);
document.querySelector('section.slider .slider-before').addEventListener('click', () => sliderFn(sliderObj, -1));
document.querySelector('section.slider .slider-after').addEventListener('click', () => sliderFn(sliderObj, 1));
