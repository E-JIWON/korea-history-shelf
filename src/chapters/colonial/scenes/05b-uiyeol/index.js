import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { fade } from '@/engine/transitions.js';

/** 장면 7 · 의열단 (1919~1926). 문장 하나 = 그림 동작 하나. */
export default {
  id: 'uiyeol',
  title: '의열단',
  html,
  enter: fade,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, name, target, gov, sun, memo, dong, change, hook] = ['.cause', '.head', '.c-name', '.c-target', '.c-gov', '.c-sun', '.memo', '.c-dong', '.c-change', '.hook'].map(q);
    // 표찰에 날짜가 찍힌다
    const date = (sel) => gsap.fromTo(q(`${sel} small`), { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power4.in' });
    const smoke = (sel) => gsap.fromTo(qa(`${sel} path`), { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 1.1, ease: 'sine.out', stagger: 0.2 });

    const t = story(gsap, [
      // 1. 밤거리 판화가 왼쪽부터 찍히고 가로등이 하나씩 켜진다 · 계기
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .add(printIn(gsap, qa('.road, .street > .plate'), { from: 'left', duration: 1.1, gap: 0.06 }), 0)
            .fromTo(qa('.glow'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power2.out', stagger: 0.2 }, 0.6),
      },
      // 2. 연도와 사건
      { say: head, off: [cause] },
      // 3. 약속 종이에 먹 줄이 그어지고 義烈團 도장이 찍힌다 · 이름의 뜻
      {
        say: name,
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.pledge'), { autoAlpha: 0, y: 24, rotate: 3 }, { autoAlpha: 1, y: 0, rotate: -2, duration: 0.45, ease: 'power3.out' }, 0)
            .fromTo(qa('.pledge i'), { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: 'power2.out', stagger: 0.1 }, 0.3)
            .fromTo(q('.pledge b'), { autoAlpha: 0, scale: 2.2 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power4.in' }, 1),
      },
      // 4. 약속 종이가 걷히고 건물 셋에 표찰이 걸린다 · 목표
      {
        say: target,
        off: [name],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.pledge'), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -16, duration: 0.3, ease: 'power2.in', immediateRender: false }, 0)
            .fromTo(qa('.tag'), { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out', stagger: 0.25 }, 0.2),
      },
      // 5. 가방을 든 사람이 총독부로 걸어가 사라지고, 창 안에 짧은 빛과 연기 · 김익상
      {
        say: gov,
        off: [target],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.walker'), { autoAlpha: 0, xPercent: 190 }, { autoAlpha: 1, xPercent: 100, duration: 0.4, ease: 'none' }, 0)
            .fromTo(q('.walker'), { autoAlpha: 1, xPercent: 100 }, { autoAlpha: 0, xPercent: 0, duration: 0.5, ease: 'none', immediateRender: false }, 0.4)
            .fromTo(q('.flash'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.1, ease: 'power2.out' }, 1)
            .fromTo(q('.flash'), { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 1.2, duration: 0.4, ease: 'power1.in', immediateRender: false }, 1.1)
            .add(smoke('.s-gov'), 1.1)
            .add(date('.t-gov'), 1.1),
      },
      // 6. 전단이 밤하늘에서 흩날려 거리에 내려앉는다 · 조선혁명선언
      {
        say: sun,
        off: [gov],
        act: () =>
          gsap.fromTo(
            qa('.leaves p'),
            { autoAlpha: 0, y: () => -0.6 * q('.leaves').offsetHeight, x: (i) => (i % 2 ? 60 : -60), rotation: (i) => (i % 2 ? 70 : -70) },
            { autoAlpha: 1, y: 0, x: 0, rotation: (i, n) => parseFloat(n.style.getPropertyValue('--r')), duration: 1.3, ease: 'sine.out', stagger: 0.12 },
          ),
      },
      // 7. 종로경찰서 표찰에 날짜 · 숨은 이야기(김상옥)
      { say: memo, off: [sun], act: () => date('.t-jong') },
      // 8. 빛 없이 가는 연기 한 줄 · 나석주
      { say: dong, off: [memo], act: () => gsap.timeline().add(smoke('.s-dong'), 0.2).add(date('.t-dong'), 0.2) },
      // 9. 하늘이 밝아 오고 젊은이들이 줄지어 떠난다 · 군관학교
      {
        say: change,
        off: [dong],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.dawn'), { opacity: 0 }, { opacity: 1, duration: 1.4, ease: 'none' }, 0)
            .fromTo(q('.cadets'), { autoAlpha: 0, xPercent: 45 }, { autoAlpha: 1, xPercent: 0, duration: 1.3, ease: 'power2.out' }, 0.1),
      },
      // 10. 잇는 말
      { say: hook, off: [change] },
    ]);
    // 시차: 거리는 장면 내내 아주 느리게 올라온다
    t.fromTo(qa('.street'), { yPercent: 3 }, { yPercent: 0, duration: t.duration(), ease: 'sine.out' }, 0);
    return t;
  },
  ambient(el, gsap) {
    // 가로등 불빛이 아주 약하게 흔들린다(자리·투명도는 play가 쓰니 밝기만)
    gsap.fromTo(el.querySelectorAll('.glow'), { filter: 'brightness(1)' }, { filter: 'brightness(0.8)', duration: 1.6, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 0.5 });
  },
};
