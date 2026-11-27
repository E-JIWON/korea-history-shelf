import html from './scene.html?raw';
import './scene.css';
import { printIn } from '@/engine/beats.js';

/** 표지: 어둠 속 사진첩이 다가오고 → 천 표지가 젖혀지고 → 첫 장에 목판화가 찍히며 제목이 떠오른다 */
export default {
  id: 'opener',
  title: '표지',
  html,
  hold: 0.7,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const t = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    t.fromTo(q('.hint'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3, ease: 'none' }, 0)
      .fromTo(q('.album'), { scale: 0.52, y: 40 }, { scale: 1, y: 0, duration: 1.2 }, 0)
      .fromTo(q('.glow'), { opacity: 0.3 }, { opacity: 1, duration: 1.2, ease: 'none' }, 0)
      .fromTo(q('.cover'), { rotateY: 0 }, { rotateY: -168, duration: 1.3 }, 1)
      // 첫 장 판화가 찍힌다: 별색판이 지나가고 먹판이 뒤따른다
      .add(printIn(gsap, el.querySelectorAll('.photo .plate'), { duration: 0.8, gap: 0.18 }), 1.65)
      .fromTo(
        el.querySelectorAll('.page .eyebrow, .page h2, .page .years, .page .lead'),
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.16 },
        1.9,
      );
    return t;
  },
};
