import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger.js';

export default class Theme {
  constructor(element) {
    gsap.registerPlugin(ScrollTrigger);

    this.element = element;
    // Fin du thème clair : la section marquée data-theme-end, sinon le footer
    this.themeEnd =
      document.querySelector('[data-theme-end]') ||
      document.querySelector('footer');

    this.init();
  }

  init() {
    if (!this.element) return;

    ScrollTrigger.create({
      trigger: this.element,
      start: 'top 50%',
      onEnter: () => document.body.classList.add('theme-light'),
      onLeaveBack: () => document.body.classList.remove('theme-light'),
    });

    /* --- Retrait du thème clair (section data-theme-end ou footer) --- */
    if (this.themeEnd) {
      ScrollTrigger.create({
        trigger: this.themeEnd,
        start: 'top 50%',
        onEnter: () => document.body.classList.remove('theme-light'),
        onLeaveBack: () => document.body.classList.add('theme-light'),
      });
    }
  }
}
