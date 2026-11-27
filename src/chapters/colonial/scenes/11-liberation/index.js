import html from './scene.html?raw';
import './scene.css';
import { textBeats } from '@/engine/beats.js';
import { filmBurn } from '@/engine/transitions.js';

/** 장면 11 · 광복 (1945) — 색이 완전히 돌아오는 장면 */
export default {
  id: 'liberation',
  title: '광복',
  html,
  enter: filmBurn,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const t = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const fromCenter = () => ({ each: 0.05, from: 'center' });

    t.fromTo(document.documentElement, { '--grain': 0.12 }, { '--grain': 0.02, duration: 2.4, ease: 'none', immediateRender: false }, 0)
      // 창살 틈으로 새던 빛이 커지고, 창살이 가운데부터 위아래로 벌어진다
      .fromTo(q('.leak'), { opacity: 0.35 }, { opacity: 1, duration: 0.55, ease: 'none' }, 0)
      .fromTo(q('.leak'), { opacity: 1 }, { opacity: 0, duration: 0.6, ease: 'none', immediateRender: false }, 0.95)
      .fromTo(qa('.bar-u'), { yPercent: 0 }, { yPercent: -112, duration: 0.85, ease: 'power2.in', stagger: fromCenter() }, 0.4)
      .fromTo(qa('.bar-d'), { yPercent: 0 }, { yPercent: 112, duration: 0.85, ease: 'power2.in', stagger: fromCenter() }, 0.4)
      .fromTo(q('.beam-u'), { yPercent: 0 }, { yPercent: -120, duration: 0.7, ease: 'power2.in' }, 0.5)
      .fromTo(q('.beam-d'), { yPercent: 0 }, { yPercent: 120, duration: 0.7, ease: 'power2.in' }, 0.5)
      .fromTo(q('.bars'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.1, ease: 'none' }, 1.6)
      // 빛이 쏟아지고, 세피아 어둠이 걷히며 한여름 하늘이 드러난다
      .fromTo(q('.burst'), { opacity: 0 }, { opacity: 0.95, duration: 0.55, ease: 'power2.out' }, 0.75)
      .fromTo(q('.burst'), { opacity: 0.95 }, { opacity: 0, duration: 1, ease: 'power2.in', immediateRender: false }, 1.3)
      .fromTo(q('.dark'), { opacity: 1 }, { opacity: 0, duration: 1.3, ease: 'none' }, 0.75)
      .fromTo(q('.sun'), { scale: 0.35, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6, ease: 'expo.out' }, 0.9)
      .fromTo(q('.rays'), { scale: 0.5, rotation: -30, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 2, ease: 'expo.out' }, 0.95)
      .add(textBeats(gsap, el), 0.45)
      // 새들이 열린 창살 사이로 날아오른다
      .fromTo(
        qa('.bird'),
        { x: (i, n) => (800 - n.dataset.x) / n.dataset.k, y: (i, n) => (560 - n.dataset.y) / n.dataset.k, scale: 0.3, autoAlpha: 0 },
        { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: 1.2, stagger: 0.07, transformOrigin: '50% 50%' },
        1.05,
      )
      // 태극기를 든 사람들이 물결처럼 솟아오른다: 먼 무리 → 뒷줄 → 현수막 → 앞줄
      .fromTo(q('.far'), { y: 270 }, { y: 0, duration: 1 }, 1.25)
      .fromTo(qa('.row-b .pp'), { y: 350 }, { y: 0, duration: 0.8, ease: 'back.out(1.3)', stagger: { each: 0.045, from: 'end' } }, 1.45)
      .fromTo(q('.banner'), { y: 380, rotation: -4 }, { y: 0, rotation: 0, duration: 1, transformOrigin: '50% 100%' }, 1.95)
      .fromTo(qa('.row-f .pp'), { y: 330 }, { y: 0, duration: 0.85, ease: 'back.out(1.4)', stagger: { each: 0.055, from: 'end' } }, 1.8)
      // 큰 날짜
      .fromTo(qa('.d-ch'), { yPercent: 70, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out', stagger: 0.14 }, 2.45)
      .fromTo(q('.date-rule'), { scaleX: 0 }, { scaleX: 1, duration: 0.9 }, 2.75)
      // 마지막 0.8단위: 오른쪽 위 한반도와 38° 점선, 색이 조금 가라앉는다(다음 권 예고)
      .fromTo(q('.dusk'), { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'none' }, 4)
      .fromTo(q('.korea'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 4)
      .fromTo(q('.k-land'), { strokeDashoffset: 1, fillOpacity: 0 }, { strokeDashoffset: 0, fillOpacity: 0.6, duration: 0.5, ease: 'power2.inOut' }, 4)
      .fromTo(q('.k38'), { attr: { x2: -16 } }, { attr: { x2: 150 }, duration: 0.65, ease: 'sine.inOut' }, 4.15)
      .fromTo(q('.k38-lbl'), { autoAlpha: 0, x: -6 }, { autoAlpha: 1, x: 0, duration: 0.3 }, 4.5);
    return t;
  },
  ambient(el, gsap) {
    const loop = { repeat: -1, yoyo: true, ease: 'sine.inOut' };
    gsap.fromTo(el.querySelector('.rays-spin'), { rotation: -9 }, { rotation: 9, duration: 14, svgOrigin: '0 0', ...loop });
    el.querySelectorAll('.cloth').forEach((c, i) =>
      gsap.fromTo(c, { skewY: -3, scaleX: 1 }, { skewY: 4, scaleX: 0.92, duration: 0.7 + (i % 5) * 0.09, delay: (i % 7) * 0.11, transformOrigin: '0% 50%', ...loop }),
    );
    gsap.fromTo(el.querySelector('.cloth-b'), { scaleY: 1, skewX: 0 }, { scaleY: 0.93, skewX: -2, duration: 1.6, transformOrigin: '50% 0%', ...loop });
    el.querySelectorAll('.wing').forEach((w, i) => gsap.fromTo(w, { scaleY: 1 }, { scaleY: 0.3, duration: 0.34 + (i % 3) * 0.06, transformOrigin: '50% 50%', ...loop }));
    el.querySelectorAll('.motes i').forEach((m, i) =>
      gsap.fromTo(m, { x: 0, y: 0, opacity: 0.2 }, { x: i % 2 ? 14 : -14, y: -40 - (i % 4) * 14, opacity: 0.9, duration: 2.6 + (i % 5) * 0.6, delay: i * 0.31, ...loop }),
    );
  },
};
