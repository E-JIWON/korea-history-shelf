import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { iris } from '@/engine/transitions.js';

/** 장면 7 · 의열 투쟁 (1919~1932). 위에 걸린 판화에 경성 밤거리(의열단) → 상하이 골목(임시정부) → 도쿄 → 상하이가 차례로 찍히고,
 *  아래 회중시계 둘은 임시정부 박자에 등불이 켜지며 주인공이 된다. 문장 하나 = 그림 동작 하나. */
export default {
  id: 'patriots',
  title: '의열 투쟁',
  html,
  enter: iris,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, name, gov, alone, kim, head2, lee, memo, yoon, china, end, hook] = [
      '.cause', '.head', '.c-name', '.c-gov', '.c-alone', '.c-kim', '.head2', '.c-lee', '.memo', '.c-yoon', '.c-china', '.c-end', '.hook',
    ].map(q);
    const win = q('.window');
    const street = q('.street');
    const later = { immediateRender: false };
    // 빛 고리: 작은 고리가 크게 퍼지며 사라진다(순간은 그리지 않는다)
    const flash = (b) =>
      gsap.fromTo(b, { autoAlpha: 1, scale: 0.25, transformOrigin: '50% 50%' }, { autoAlpha: 0, scale: 1.5, duration: 1.1, ease: 'power2.out', ...later });
    // 도장이 한 번 부푼다
    const puff = (s) => gsap.fromTo(s, { scale: 1, transformOrigin: '50% 50%' }, { scale: 1.15, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1, ...later });

    const t = story(gsap, [
      // 1. 빈 판화가 걸리고 경성 밤거리 판이 왼쪽부터 찍힌다. 아래 시계는 등불 없이 흐릿하다 · 계기
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.tokyo, .shanghai, .t-tokyo, .t-shanghai'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }, 0)
            .fromTo(win, { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 0)
            .fromTo(street, { autoAlpha: 1 }, { autoAlpha: 1, duration: 0.01 }, 0)
            .add(printIn(gsap, [street, ...qa('.street > .plate:not(.fill)')], { from: 'left', duration: 1.1, gap: 0.08 }), 0.2)
            .fromTo(q('.watches'), { autoAlpha: 0 }, { autoAlpha: 0.25, duration: 0.8, ease: 'power1.inOut' }, 0.4),
      },
      // 2. 義烈團 도장이 판화 오른쪽 위 모서리에 찍힌다 · 의열단 결성
      {
        say: head,
        off: [cause],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.s-uiyeol'), { autoAlpha: 0, scale: 1.8, xPercent: 115, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, xPercent: 115, duration: 0.35, ease: 'power4.in' }, 0.3),
      },
      // 3. 도장이 한 번 부푼다 · 이름의 뜻
      { say: name, act: () => puff(q('.s-uiyeol')) },
      // 4. 가방을 든 사람이 총독부로 걸어가 사라지고, 표찰이 걸리고, 창 안에 짧은 빛과 연기 · 김익상
      {
        say: gov,
        off: [name],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.stag'), { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 0)
            .fromTo(q('.walker'), { autoAlpha: 0, xPercent: 190 }, { autoAlpha: 1, xPercent: 100, duration: 0.4, ease: 'none' }, 0)
            .fromTo(q('.walker'), { autoAlpha: 1, xPercent: 100 }, { autoAlpha: 0, xPercent: 0, duration: 0.5, ease: 'none', ...later }, 0.4)
            .fromTo(q('.flash'), { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.1, ease: 'power2.out' }, 1)
            .fromTo(q('.flash'), { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 1.2, duration: 0.4, ease: 'power1.in', ...later }, 1.1)
            .fromTo(qa('.smoke path'), { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 1.1, ease: 'sine.out', stagger: 0.2 }, 1.1)
            .fromTo(q('.stag small'), { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power4.in' }, 1.1),
      },
      // 5. 첫 제목과 거리 판이 걷히고 그 자리에 상하이 밤 골목이 찍힌다. 시계 위 등불이 처음 켜지고 시계가 또렷해진다 · 홀로 버틴 임시정부
      {
        say: alone,
        off: [gov, head],
        act: () =>
          gsap
            .timeline()
            .fromTo(street, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.6, ease: 'none', ...later }, 0)
            .fromTo(q('.alley'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.5)
            .add(printIn(gsap, [q('.alley'), ...qa('.alley > .plate')], { from: 'left', duration: 1, gap: 0.08 }), 0.5)
            .fromTo(q('.t-alley'), { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 1.2)
            .fromTo(q('.lamp'), { autoAlpha: 0 }, { autoAlpha: 0.7, duration: 1, ease: 'power1.inOut' }, 0.3)
            .fromTo(q('.watches'), { autoAlpha: 0.25 }, { autoAlpha: 1, duration: 1, ease: 'power1.inOut', ...later }, 0.3),
      },
      // 6. 義烈團 도장이 흐려지며 왼쪽으로 비켜 서고, 그 자리에 韓人愛國團 도장이 찍힌다(두 도장이 나란히 = 한 줄기) · 한인애국단
      {
        say: kim,
        off: [alone],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.s-uiyeol'), { autoAlpha: 1, xPercent: 115 }, { autoAlpha: 0.65, xPercent: 0, duration: 0.6, ease: 'power3.inOut', ...later }, 0)
            .fromTo(q('.s-han'), { autoAlpha: 0, scale: 1.8, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power4.in' }, 0.55),
      },
      // 7. 둘째 제목(연도와 사건)이 첫 제목 자리에 뜬다 · 1932년
      { say: head2 },
      // 8. 상하이 골목이 걷히고 도쿄 판이 찍히고, 행렬 위에서 빛 고리가 퍼진다 · 이봉창
      {
        say: lee,
        off: [kim],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.alley, .t-alley'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.35, ease: 'none', ...later }, 0)
            .fromTo(q('.tokyo'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...later }, 0.35)
            .add(printIn(gsap, qa('.tokyo > .plate'), { from: 'left', duration: 1, gap: 0.1 }), 0.35)
            .fromTo(q('.t-tokyo'), { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', ...later }, 1.05)
            .add(flash(q('.b-tokyo')), 1.45),
      },
      // 9. 도쿄 판이 걷혀 빈 판화만 남고, 시계 둘이 한 번 부풀며 등불이 가장 밝아진다 · 바꿔 찬 시계
      {
        say: memo,
        off: [lee],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.tokyo, .t-tokyo'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.5, ease: 'none', ...later }, 0)
            .fromTo(q('.lamp'), { autoAlpha: 0.7 }, { autoAlpha: 1, duration: 0.8, ease: 'sine.inOut', ...later }, 0)
            .fromTo(q('.watches'), { scale: 1, transformOrigin: '50% 60%' }, { scale: 1.05, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0),
      },
      // 10. 상하이 판이 찍힌다. 단상 위에서 빛 고리가 퍼지고 판화가 흔들린다 · 윤봉길
      {
        say: yoon,
        off: [memo],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.shanghai'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...later }, 0)
            .add(printIn(gsap, qa('.shanghai > .plate'), { from: 'right', duration: 1, gap: 0.1 }), 0)
            .fromTo(q('.t-shanghai'), { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', ...later }, 0.7)
            .add(flash(q('.b-shanghai')), 1.1)
            .fromTo(win, { x: 0 }, { keyframes: { x: [0, -8, 7, -5, 3, 0] }, duration: 0.5, ease: 'none' }, 1.7),
      },
      // 11. 韓人愛國團 도장이 한 번 부푼다 · 중국 정부의 도움
      { say: china, off: [yoon], act: () => puff(q('.s-han')) },
      // 12. 판화가 흐려진다 · 두 사람의 죽음
      { say: end, off: [china], act: () => gsap.fromTo(win, { autoAlpha: 1 }, { autoAlpha: 0.38, duration: 0.8, ease: 'power1.inOut', ...later }) },
      // 13. 잇는 말
      { say: hook, off: [end] },
    ]);
    // 시차: 거리 판은 걸려 있는 동안 아주 느리게 오른쪽으로 흘러 총독부 옆 거리를 조금 더 보여 준다
    t.fromTo(street, { xPercent: 0 }, { xPercent: -6, duration: t.duration() * 0.45, ease: 'sine.inOut' }, 0);
    return t;
  },
};
