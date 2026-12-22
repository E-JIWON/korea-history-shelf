import html from './scene.html?raw';
import './scene.css';
import { story } from '@/engine/beats.js';
import { fade } from '@/engine/transitions.js';

/** 장면 9 · 일본군 '위안부' 피해자 (1932~1945). 비극 장면: 체험 없이 판화 한 장이 느린 페이드로만 바뀐다. 문장 하나 = 그림 동작 하나. */
export default {
  id: 'comfort',
  title: "일본군 '위안부' 피해자",
  html,
  enter: fade,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, lie, young, ship, where, harm, asia, left, memo, hook] = [
      '.cause', '.head', '.c-lie', '.c-young', '.c-ship', '.c-where', '.c-harm', '.c-asia', '.c-left', '.memo', '.hook',
    ].map(q);
    const later = { immediateRender: false };
    const slow = { duration: 1.4, ease: 'power1.inOut', ...later };
    // 다음 박자가 같은 그림을 다시 움직이기 전에 이번 움직임이 끝나게 두는 틈(거꾸로 올려도 똑같이 되감긴다)
    const rest = { duration: 0.6 };
    // 판화 한 장이 다른 장으로 천천히 바뀐다
    const swap = (from, to, toAlpha = 1) =>
      gsap
        .timeline()
        .fromTo(qa(from), { autoAlpha: 1 }, { autoAlpha: 0, ...slow }, 0)
        .fromTo(q(to), { autoAlpha: 0 }, { autoAlpha: toAlpha, ...slow }, 0.3);

    return story(gsap, [
      // 1. 새벽 시골 역, 빈 승강장에 보따리 하나 · 계기
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.p-sea, .p-window, .p-flower, .lights circle'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }, 0)
            .fromTo(q('.p-station'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: 'power1.inOut' }, 0),
      },
      { say: head, off: [cause] },
      { say: lie },
      { say: young, off: [lie] },
      // 2. 밤바다로 바뀌고, 먼 배의 창 하나에 불이 켜진다 · 배와 기차
      {
        say: ship,
        off: [young],
        act: () => gsap.timeline().add(swap('.p-station', '.p-sea'), 0).fromTo(q('.lights .ship'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'power1.inOut', ...later }, 0.7).to({}, { duration: 1.2 }, 1.3),
      },
      // 3. 바다가 흐려지고 먼 곳의 작은 불빛이 하나씩 켜진다 · 위안소가 있던 곳
      {
        say: where,
        off: [ship],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.p-sea'), { autoAlpha: 1 }, { autoAlpha: 0.35, ...slow }, 0)
            .fromTo(q('.lights .ship'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.8, ease: 'none', ...later }, 0.4)
            .fromTo(qa('.lights .far circle'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'power1.inOut', stagger: 0.14, ...later }, 0.5)
            .to({}, rest),
      },
      // 4. 빛이 새는 닫힌 창 · 갇힌 채 짓밟힘
      {
        say: harm,
        off: [where],
        act: () => gsap.timeline().add(swap('.p-sea, .lights .far circle', '.p-window'), 0),
      },
      // 5. 창이 흐려지고, 먼 불빛 사이로 다른 빛깔의 불빛이 켜진다 · 이웃 나라 여성들
      {
        say: asia,
        off: [harm],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.p-window'), { autoAlpha: 1 }, { autoAlpha: 0.3, ...slow }, 0)
            .fromTo(qa('.lights .far circle'), { autoAlpha: 0 }, { autoAlpha: 0.55, duration: 0.8, ease: 'power1.inOut', ...later }, 0.3)
            .fromTo(qa('.lights .near circle'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'power1.inOut', stagger: 0.16, ...later }, 0.8)
            .to({}, rest),
      },
      // 6. 불빛이 하나씩 꺼지고, 빈 들에 들꽃 한 송이가 희미하게 · 버려짐
      {
        say: left,
        off: [asia],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.lights .far circle, .lights .near circle'), { autoAlpha: (i, n) => (n.closest('.near') ? 1 : 0.55) }, { autoAlpha: 0, duration: 0.5, ease: 'none', stagger: { each: 0.07, from: 'random' }, ...later }, 0)
            .fromTo(q('.p-window'), { autoAlpha: 0.3 }, { autoAlpha: 0, ...slow }, 0.4)
            .fromTo(q('.p-flower'), { autoAlpha: 0 }, { autoAlpha: 0.45, ...slow }, 0.9)
            .to({}, rest),
      },
      // 7. 들꽃이 또렷해진다 · 김학순 할머니의 용기
      { say: memo, off: [left], act: () => gsap.fromTo(q('.p-flower'), { autoAlpha: 0.45 }, { autoAlpha: 1, duration: 1.6, ease: 'power1.inOut', ...later }) },
      { say: hook, off: [memo] },
    ]);
  },
};
