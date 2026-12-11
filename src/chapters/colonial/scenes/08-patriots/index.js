import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { iris } from '@/engine/transitions.js';

/** 장면 11 · 한인애국단 의거 (1931~1932). 등불 아래 회중시계 둘, 위에 걸린 판화에 도쿄와 상하이가 차례로 찍힌다. 문장 하나 = 그림 동작 하나. */
export default {
  id: 'patriots',
  title: '한인애국단 의거',
  html,
  enter: iris,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, rift, head, lee, miss, news, yoon, hit, china, end, memo, hook] = [
      '.cause', '.c-rift', '.head', '.c-lee', '.c-miss', '.c-news', '.c-yoon', '.c-hit', '.c-china', '.c-end', '.memo', '.hook',
    ].map(q);
    const win = q('.window');
    const later = { immediateRender: false };
    // 빛 고리: 작은 고리가 크게 퍼지며 사라진다(순간은 그리지 않는다)
    const flash = (b) =>
      gsap.fromTo(b, { autoAlpha: 1, scale: 0.25, transformOrigin: '50% 50%' }, { autoAlpha: 0, scale: 1.5, duration: 1.1, ease: 'power2.out', ...later });

    return story(gsap, [
      // 1. 등불 아래 회중시계 둘이 찍힌다 · 계기
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.window, .seal'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }, 0)
            .add(printIn(gsap, qa('.watches > .plate'), { from: 'left', duration: 1, gap: 0.12 }), 0),
      },
      { say: rift },
      // 2. 빈 판화가 걸리고 한인애국단 도장이 모서리에 찍힌다 · 결성
      {
        say: head,
        off: [cause, rift],
        act: () =>
          gsap
            .timeline()
            .fromTo(win, { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', ...later }, 0)
            .fromTo(qa('.panel, .tag, .paper'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01, ...later }, 0)
            .fromTo(q('.seal'), { autoAlpha: 0, scale: 1.8, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power4.in', ...later }, 0.5),
      },
      // 3. 도쿄 판이 찍히고, 행렬 위에서 빛 고리가 퍼진다 · 이봉창
      {
        say: lee,
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.tokyo'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...later }, 0)
            .add(printIn(gsap, qa('.tokyo > .plate'), { from: 'left', duration: 1, gap: 0.1 }), 0)
            .fromTo(q('.t-tokyo'), { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', ...later }, 0.7)
            .add(flash(q('.b-tokyo')), 1.1),
      },
      { say: miss, off: [lee] },
      // 4. 중국 신문 한 장이 날아와 걸린다 · 不幸不中
      { say: news, off: [miss], act: () => gsap.fromTo(q('.paper'), { autoAlpha: 0, y: -40, rotation: -20 }, { autoAlpha: 1, y: 0, rotation: -5, duration: 0.9, ease: 'power3.out', ...later }) },
      // 5. 도쿄 판이 걷히고 상하이 판이 찍힌다. 단상 위에서 빛 고리가 퍼진다 · 윤봉길
      {
        say: yoon,
        off: [news],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.tokyo, .t-tokyo, .paper'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.5, ease: 'none', ...later }, 0)
            .fromTo(q('.shanghai'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...later }, 0.4)
            .add(printIn(gsap, qa('.shanghai > .plate'), { from: 'right', duration: 1, gap: 0.1 }), 0.4)
            .fromTo(q('.t-shanghai'), { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', ...later }, 1.1)
            .add(flash(q('.b-shanghai')), 1.5),
      },
      // 6. 판화가 흔들린다 · 사령관이 쓰러짐
      { say: hit, off: [yoon], act: () => gsap.fromTo(win, { x: 0 }, { keyframes: { x: [0, -8, 7, -5, 3, 0] }, duration: 0.5, ease: 'none' }) },
      // 7. 도장이 한 번 부푼다 · 중국 정부의 도움
      { say: china, off: [hit], act: () => gsap.fromTo(q('.seal'), { scale: 1 }, { scale: 1.15, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1, ...later }) },
      // 8. 판화가 흐려진다 · 두 사람의 죽음
      { say: end, off: [china], act: () => gsap.fromTo(win, { autoAlpha: 1 }, { autoAlpha: 0.38, duration: 0.8, ease: 'power1.inOut', ...later }) },
      // 9. 시계 둘이 등불 아래서 한 번 빛난다 · 바꿔 찬 시계
      { say: memo, off: [end], act: () => gsap.fromTo(q('.watches'), { scale: 1, transformOrigin: '50% 60%' }, { scale: 1.05, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 1 }) },
      { say: hook, off: [memo] },
    ]);
  },
};
