import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { split } from '@/engine/transitions.js';

/** 장면 9 · 신간회 (1926~1928). 고목에 새 줄기가 돋는다(고목신간). 문장 하나 = 그림 동작 하나. */
export default {
  id: 'unite',
  title: '신간회',
  html,
  enter: split,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, june, head, rule, memo, legal, grow, help, women, hook] = ['.cause', '.c-june', '.head', '.c-rule', '.memo', '.c-legal', '.c-grow', '.c-help', '.c-women', '.hook'].map(q);
    const draw = (sel, o = {}) => gsap.fromTo(qa(sel), { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 1.1, ease: 'power2.inOut', ...o });

    return story(gsap, [
      // 1. 잎 없는 고목이 아래에서부터 찍힌다 · 계기
      { say: cause, act: () => printIn(gsap, qa('.tree > .plate'), { from: 'top', duration: 1.1, gap: 0.1 }) },
      // 2. 장례 행렬이 둔덕을 지나가고 그 앞에서 전단이 흩날린다 · 6·10 만세
      {
        say: june,
        off: [cause],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.procession'), { autoAlpha: 0, xPercent: 30 }, { autoAlpha: 1, xPercent: 0, duration: 1.2, ease: 'power1.out' }, 0)
            .fromTo(qa('.leaflets i'), { autoAlpha: 0, y: -40, rotation: 0 }, { autoAlpha: 1, y: 0, rotation: (i, n) => parseFloat(n.style.getPropertyValue('--r')), duration: 0.9, ease: 'sine.out', stagger: 0.1 }, 0.6),
      },
      // 3. 행렬이 사라지고, 두 물줄기가 뿌리에서 줄기를 타고 올라와 만나며 도장이 찍힌다 · 신간회
      {
        say: head,
        off: [june],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.procession, .leaflets i'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4, ease: 'power1.in', immediateRender: false }, 0)
            .add(draw('.blue'), 0.2)
            .add(draw('.red'), 0.35)
            .fromTo(q('.seal'), { autoAlpha: 0, scale: 1.8, svgOrigin: '712 470' }, { autoAlpha: 1, scale: 1, svgOrigin: '712 470', duration: 0.35, ease: 'power4.in' }, 1.35)
            .fromTo(q('.seal .ring'), { scale: 1, svgOrigin: '712 470' }, { scale: 1.5, svgOrigin: '712 470', duration: 0.6, ease: 'power2.out', yoyo: true, repeat: 1 }, 1.7),
      },
      // 4. 금빛 줄기가 위로 올라간다 · 타협 거부
      { say: rule, act: () => draw('.gold', { duration: 1 }) },
      // 5. 꼭대기에 새 가지가 돋는다 · 숨은 이야기(고목신간)
      { say: memo, off: [rule], act: () => draw('.shoot path', { duration: 0.8, stagger: 0.18 }) },
      { say: legal, off: [memo] },
      // 6. 새잎이 돋고 숫자 표가 붙는다 · 지회
      {
        say: grow,
        off: [legal],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.leaves ellipse'), { autoAlpha: 0, scale: 0, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', stagger: { each: 0.008, from: 'random' } }, 0)
            .fromTo(q('.count'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none' }, 1),
      },
      { say: help, off: [grow] },
      { say: women, off: [help] },
      { say: hook, off: [women] },
    ]);
  },
  ambient(el, gsap) {
    // 새잎이 바람에 아주 조금 흔들린다(잎 묶음 전체만)
    gsap.fromTo(el.querySelector('.leaves'), { x: -2 }, { x: 2, duration: 2.6, ease: 'sine.inOut', repeat: -1, yoyo: true });
  },
};
