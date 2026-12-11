import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();

motion.add('(prefers-reduced-motion: no-preference)', () => {
  const hero = document.querySelector('.hero__content');
  if (hero) {
    gsap.from(hero.children, {
      y: 28,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power2.out',
      clearProps: 'all',
    });
  }

  const pageHero = document.querySelector('.page-hero__content');
  if (pageHero) {
    gsap.from(pageHero.children, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power2.out',
      clearProps: 'all',
    });
  }

  gsap.utils.toArray('.reveal').forEach((element) => {
    gsap.from(element, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'all',
      scrollTrigger: {
        trigger: element,
        start: 'top 88%',
        once: true,
      },
    });
  });

  const progress = document.querySelector('.reading-progress');
  if (progress) {
    gsap.to(progress, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    });
  }
});
