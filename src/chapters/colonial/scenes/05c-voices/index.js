import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { slideSheet } from '@/engine/transitions.js';

/** 장면 8 · 여러 갈래 운동 (1923~1924). 네 폭 병풍. 문장 하나 = 그림 동작 하나. */
export default {
  id: 'voices',
  title: '여러 갈래 운동',
  html,
  enter: slideSheet,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, child, memo, baek, hyeong, amtae, mokpo, work, hook] = ['.cause', '.head', '.c-child', '.memo', '.c-baek', '.c-hyeong', '.c-amtae', '.c-mokpo', '.c-work', '.hook'].map(q);
    // 한 폭이 위에서부터 찍히고 이름표가 붙는다
    const print = (p) =>
      gsap
        .timeline()
        .add(printIn(gsap, qa(`${p} > .plate`), { from: 'top', duration: 0.9, gap: 0.1 }), 0)
        .fromTo(q(`${p} > .tag`), { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power3.out' }, 0.7);
    // 저울대를 돌리고, 접시는 거꾸로 돌려 늘 똑바로 매달리게 한다
    const tilt = (from, to, o) =>
      gsap
        .timeline()
        .fromTo(q('.beam'), { rotation: from, svgOrigin: '100 34' }, { rotation: to, svgOrigin: '100 34', immediateRender: false, ...o }, 0)
        .fromTo(q('.pan.a'), { rotation: -from, svgOrigin: '22 34' }, { rotation: -to, svgOrigin: '22 34', immediateRender: false, ...o }, 0)
        .fromTo(q('.pan.b'), { rotation: -from, svgOrigin: '178 34' }, { rotation: -to, svgOrigin: '178 34', immediateRender: false, ...o }, 0);

    return story(gsap, [
      // 1. 빈 병풍 네 폭이 차례로 펼쳐진다 · 계기
      {
        say: cause,
        act: () => gsap.fromTo(qa('.panel'), { autoAlpha: 0, rotationY: (i) => (i % 2 ? -80 : 80) }, { autoAlpha: 1, rotationY: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15 }),
      },
      { say: head, off: [cause] },
      // 2. 1폭 어린이날, 이어서 숨은 이야기
      { say: child, act: () => print('.p1') },
      { say: memo, off: [child] },
      // 3. 2폭 마을이 찍히고 저울이 한쪽으로 기운다 · 백정 차별
      {
        say: baek,
        off: [memo],
        act: () =>
          gsap
            .timeline()
            .add(print('.p2'), 0)
            .fromTo(q('.scale'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, 0.5)
            .add(tilt(0, 15, { duration: 0.7, ease: 'power2.inOut' }), 0.7),
      },
      // 4. 저울이 수평이 된다 · 형평사
      { say: hyeong, off: [baek], act: () => tilt(15, 0, { duration: 1.1, ease: 'back.out(1.6)' }) },
      // 5. 3폭 섬과 바다 · 암태도
      { say: amtae, off: [hyeong], act: () => print('.p3') },
      // 6. 돛단배들이 왼쪽 섬에서 오른쪽(목포)으로 바다를 건넌다
      { say: mokpo, off: [amtae], act: () => gsap.fromTo(qa('.boat'), { autoAlpha: 0, xPercent: -110 }, { autoAlpha: 1, xPercent: 0, duration: 1.4, ease: 'power1.out', stagger: 0.2 }) },
      // 7. 4폭 부두와 공장 · 노동자
      { say: work, off: [mokpo], act: () => print('.p4') },
      { say: hook, off: [work] },
    ]);
  },
  ambient(el, gsap) {
    // 배가 물결에 가볍게 흔들린다(안쪽 그림만)
    gsap.fromTo(el.querySelectorAll('.boat i'), { rotation: -1.5, y: 0 }, { rotation: 1.5, y: 2, duration: 2.2, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 0.5 });
  },
};
