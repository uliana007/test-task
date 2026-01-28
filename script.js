class ProgressBlock {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);

    this.value = 60;
    this.isAnimated = false;
    this.isHidden = false;

    this.RADIUS = 54;
    this.CIRCUMFERENCE = 2 * Math.PI * this.RADIUS;

    this.init();
  }

  init() {
    const template = document.getElementById('progressRingTemplate');
    this.element = template.content.cloneNode(true).querySelector('.progress-ring');

    this.circle = this.element.querySelector('.progress-ring__circle--progress');

    this.circle.style.strokeDasharray = this.CIRCUMFERENCE;

    this.container.appendChild(this.element);

    this.update();
  }

  update() {
    this.setValue(this.value);
    this.setAnimated(this.isAnimated);
    this.setHidden(this.isHidden);
  }

  setValue(value) {
    this.value = Number(value);

    if (this.value < 0) this.value = 0;
    if (this.value > 100) this.value = 100;

    const offset = this.CIRCUMFERENCE - (this.value / 100) * this.CIRCUMFERENCE;

    this.circle.style.strokeDashoffset = offset;
    this.circle.style.setProperty('--target-offset', offset);
  }

  setAnimated(state) {
    this.isAnimated = state;

    if (state) {
      this.element.classList.add('progress-ring--animating');
    } else {
      this.element.classList.remove('progress-ring--animating');
    }
  }

  setHidden(state) {
    this.isHidden = state;

    if (state) {
      this.element.style.display = 'none';
    } else {
      this.element.style.display = 'flex';
    }
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const progress = new ProgressBlock('#progressContainer');

  const inputValue = document.getElementById('inputValue');
  const toggleAnimate = document.getElementById('toggleAnimate');
  const toggleHide = document.getElementById('toggleHide');

  inputValue.addEventListener('input', function () {
    progress.setValue(this.value);
  });

  toggleAnimate.addEventListener('change', function () {
    progress.setAnimated(this.checked);
  });

  toggleHide.addEventListener('change', function () {
    progress.setHidden(this.checked);
  });
});
