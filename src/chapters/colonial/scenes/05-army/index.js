import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { iris } from '@/engine/transitions.js';

/** 장면 6 · 봉오동·청산리 전투 (1920). 문장 하나 = 그림 동작 하나. */
export default {
  id: 'army',
  title: '봉오동·청산리 전투',
  html,
  enter: (tl, el, prev, gsap) => iris(tl, el, prev, gsap, { x: '58%', y: '45%' }),
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, school, bong, memo, hunchun, chung, gando, hook] = ['.cause', '.head', '.c-school', '.c-bong', '.memo', '.c-hunchun', '.c-chung', '.c-gando', '.hook'].map(q);
    // 총구 불빛: 작게 번쩍 켜졌다가 꺼진다(시작·끝 모두 꺼진 상태라 되감아도 정확하다)
    const flash = (sel, each = 0.12) =>
      gsap
        .timeline()
        .fromTo(qa(sel), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1.4, duration: 0.12, ease: 'power2.out', stagger: each }, 0)
        .fromTo(qa(sel), { autoAlpha: 1, scale: 1.4 }, { autoAlpha: 0, scale: 0.3, duration: 0.35, ease: 'power1.in', stagger: each, immediateRender: false }, 0.12);
    // 지도 표시가 찍히고 고리가 한 번 울린다
    const mark = (sel) =>
      gsap
        .timeline()
        .fromTo(q(`${sel}`), { autoAlpha: 0, scale: 1.8, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power4.in' }, 0)
        .fromTo(q(`${sel} .ring`), { scale: 1, transformOrigin: '50% 50%' }, { scale: 2.2, duration: 0.6, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.3);

    // 앞 박자가 남긴 자리에서 이어 움직인다(되감아도 정확하게 시작값을 적고, 미리 그리지 않는다)
    const later = { immediateRender: false };

    const t = story(gsap, [
      // 1. 겹겹 능선과 마을 판화가 왼쪽부터 찍히고, 안개가 깔리고, 독립군 행렬이 오른쪽에서 들어와 숲 능선을 따라 행군한다 · 계기
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .add(printIn(gsap, qa('.ridge > .plate, .village .plate'), { from: 'left', duration: 1.1, gap: 0.06 }), 0)
            .fromTo(q('.fog'), { opacity: 0 }, { opacity: 1, duration: 1, ease: 'none' }, 0.4)
            .fromTo(q('.column'), { x: 0, xPercent: 40, yPercent: 0, scale: 1, autoAlpha: 0 }, { x: 0, xPercent: 0, yPercent: 0, scale: 1, autoAlpha: 1, duration: 1.2, ease: 'power2.out' }, 0.4),
      },
      // 2. 지도 카드가 놓이고 두만강이 그어진다(계기 문장이 빠진 뒤에) · 연도와 사건
      {
        say: head,
        off: [cause],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.map'), { autoAlpha: 0, y: -24, rotate: -6 }, { autoAlpha: 1, y: 0, rotate: -1.5, duration: 0.5, ease: 'back.out(1.4)' }, 0.3)
            .fromTo(q('.river'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 0.6),
      },
      // 3. 그림은 멈추고 신흥무관학교 쪽지
      { say: school },
      // 4. 독립군이 숲으로 내려가 숨고, 일본군 행렬이 골짜기로 들어온다. 숲 곳곳에서 총구 불빛이 번쩍이면 일본군이 온 길로 물러난다. 지도에 봉오동 · 봉오동 쪽지
      {
        say: bong,
        off: [school],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.column'), { yPercent: 0, autoAlpha: 1 }, { yPercent: 45, autoAlpha: 0, duration: 0.6, ease: 'power2.in', ...later }, 0)
            .fromTo(q('.e1'), { autoAlpha: 0, xPercent: -30 }, { autoAlpha: 1, xPercent: 0, duration: 0.8, ease: 'power2.out' }, 0.5)
            .add(flash('.fire.a'), 1.3)
            .add(mark('.mk.bong'), 1.3)
            .fromTo(q('.e1'), { autoAlpha: 1, xPercent: 0 }, { autoAlpha: 0, xPercent: -30, duration: 0.8, ease: 'power1.in', ...later }, 1.8),
      },
      // 5. 숨은 이야기(의병장 홍범도)
      { say: memo, off: [bong] },
      // 6. 골짜기와 더 먼 능선으로 일본군 행렬 두 줄이 함께 들어온다(큰 군대). 지도에 훈춘 · 훈춘 사건
      {
        say: hunchun,
        off: [memo],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.e1'), { autoAlpha: 0, xPercent: -30 }, { autoAlpha: 1, xPercent: 0, duration: 1, ease: 'power2.out', ...later }, 0)
            .fromTo(q('.e2'), { autoAlpha: 0, xPercent: -30 }, { autoAlpha: 0.85, xPercent: 0, duration: 1, ease: 'power2.out' }, 0)
            .add(mark('.mk.hun'), 0.4),
      },
      // 7. 밤이 되고 독립군이 능선에 다시 올라선다. 여러 곳에서 불빛이 두 번 번쩍인다. 지도에 청산리 · 청산리 전투
      {
        say: chung,
        off: [hunchun],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.night'), { opacity: 0 }, { opacity: 0.6, duration: 1, ease: 'none' }, 0)
            .fromTo(q('.column'), { yPercent: 45, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: 'power2.out', ...later }, 0.3)
            .add(flash('.fire.b', 0.08), 0.5)
            .add(flash('.fire.b', 0.06), 1.2)
            .add(mark('.mk.chung'), 0.7),
      },
      // 8. 군인과 지도가 모두 사라지고 마을만 남는다. 마을이 불빛이 꺼지듯 조용히 어두워지고 가는 연기가 오른다 · 간도참변(조용히)
      {
        say: gando,
        off: [chung],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.column, .e1, .map'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.5, ease: 'power1.inOut', ...later }, 0)
            .fromTo(q('.e2'), { autoAlpha: 0.85 }, { autoAlpha: 0, duration: 0.5, ease: 'power1.inOut', ...later }, 0)
            // 안 보이는 동안 독립군을 먼 자리의 크기로 줄여 둔다(다음 박자에서 작게 나온다)
            .fromTo(q('.column'), { xPercent: 0, scale: 1 }, { xPercent: 40, scale: 0.7, duration: 0.1, ease: 'none', ...later }, 0.6)
            .fromTo(q('.village'), { '--paper': '#c9cdbf', '--plate-spot': '#8a957f' }, { '--paper': '#869384', '--plate-spot': '#5b675a', duration: 1.3, ease: 'none' }, 0)
            .fromTo(qa('.smoke path'), { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 1.4, ease: 'sine.out', stagger: 0.25 }, 0.4),
      },
      // 9. 독립군 행렬만 작고 흐리게 다시 나와 왼쪽 먼 곳으로 멀어진다 · 더 먼 곳으로(잇는 말). 기울기는 안쪽 그림(CSS, 화면 비율별)에만 있다
      {
        say: hook,
        off: [gando],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.column'), { autoAlpha: 0 }, { autoAlpha: 0.6, duration: 0.5, ease: 'none', ...later }, 0)
            .fromTo(q('.column'), { xPercent: 40, scale: 0.7 }, { xPercent: -8, scale: 0.6, duration: 1.4, ease: 'power1.inOut', ...later }, 0),
      },
    ]);

    // 시차: 능선은 장면 내내 느리게 내려앉는다(불빛 상자도 같이)
    t.fromTo(qa('.ridge, .fires'), { yPercent: 3 }, { yPercent: 0, duration: t.duration(), ease: 'sine.out' }, 0);
    return t;
  },
  ambient(el, gsap) {
    // 안개가 옆으로 천천히 흐른다(무늬 한 칸 = 안개 층 너비의 1/4 × 2배 상자 → 50%)
    gsap.fromTo(el.querySelector('.fog i'), { xPercent: 0 }, { xPercent: -12.5, duration: 18, ease: 'none', repeat: -1 });
  },
};
