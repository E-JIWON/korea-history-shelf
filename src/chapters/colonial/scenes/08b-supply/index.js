import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { wipeUp } from '@/engine/transitions.js';

/** 장면 12 · 병참기지가 된 땅 (1929~1938). 위쪽 제목 띠 아래 판화 한 장이 북쪽 공장 → 남쪽 목화밭 → 마을 한글 강습 → 다시 북쪽으로 바뀐다. 문장 하나 = 그림 동작 하나. */
export default {
  id: 'supply',
  title: '병참기지가 된 땅',
  html,
  enter: wipeUp,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, north, work, cotton, cheap, hungry, letter, student, ban, base, memo, hook] = [
      '.cause', '.head', '.c-north', '.c-work', '.c-cotton', '.c-cheap', '.c-hungry', '.c-letter', '.c-student', '.c-ban', '.c-base', '.memo', '.hook',
    ].map(q);
    const later = { immediateRender: false };
    const show = (s) => gsap.fromTo(qa(s), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...later });

    return story(gsap, [
      // 1. 빈 종이 위로 제목 띠만 · 큰 불황
      {
        say: cause,
        act: () => gsap.fromTo(qa('.stage > *'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }),
      },
      // 2. 북쪽 공장 판이 위에서 아래로 찍힌다 · 물자를 대는 땅
      {
        say: head,
        off: [cause],
        act: () =>
          gsap
            .timeline()
            .add(show('.north'), 0)
            .add(printIn(gsap, qa('.north > .plate'), { from: 'top', duration: 1.1, gap: 0.12 }), 0),
      },
      // 3. 이름표 '북쪽 · 흥남' · 비료 공장
      { say: north, act: () => gsap.fromTo(q('.t-north'), { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', ...later }) },
      // 4. 판이 한 번 무겁게 내려앉는다 · 노동자
      { say: work, off: [north], act: () => gsap.fromTo(q('.north'), { y: 0 }, { keyframes: { y: [0, 4, 0] }, duration: 0.5, ease: 'power1.inOut' }) },
      // 5. 남쪽 목화밭 판으로 바뀌고, 하늘에 북쪽 양 떼 쪽그림이 붙는다 · 남면북양
      {
        say: cotton,
        off: [work],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.north, .t-north'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4, ease: 'none', ...later }, 0)
            .add(show('.south'), 0.3)
            .add(printIn(gsap, qa('.south > .plate'), { from: 'left', duration: 1, gap: 0.1 }), 0.3)
            .fromTo(q('.t-south'), { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', ...later }, 1)
            .fromTo(q('.sheep'), { autoAlpha: 0, y: -30, rotation: 12 }, { autoAlpha: 1, y: 0, rotation: 3, duration: 0.7, ease: 'power3.out', ...later }, 1.2),
      },
      // 6. 양 떼가 걷히고, 목화 자루에 헐값 값표가 매달린다
      {
        say: cheap,
        off: [cotton],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.sheep'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.35, ease: 'none', ...later }, 0)
            .fromTo(q('.price'), { autoAlpha: 0, rotation: -40, transformOrigin: '50% 0%' }, { autoAlpha: 1, rotation: -8, duration: 0.8, ease: 'elastic.out(1, 0.5)', ...later }, 0.2),
      },
      // 7. 들판이 어두워진다 · 봄 굶주림과 만주
      { say: hungry, off: [cheap], act: () => gsap.fromTo(q('.south'), { filter: 'brightness(1)' }, { filter: 'brightness(0.72)', duration: 0.8, ease: 'power1.inOut', ...later }) },
      // 8. 마을 강습 판으로 바뀌고 신문 표어 띠가 붙는다 · 글 깨치기
      {
        say: letter,
        off: [hungry],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.south, .t-south, .price'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4, ease: 'none', ...later }, 0)
            .add(show('.lesson'), 0.3)
            .fromTo(q('.board'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.01 }, 0.3)
            .add(printIn(gsap, qa('.lesson > .plate'), { from: 'left', duration: 1, gap: 0.1 }), 0.3)
            .fromTo(q('.slogan'), { autoAlpha: 0, y: -24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', ...later }, 1.1),
      },
      // 9. 칠판에 분필 글씨가 써진다 · 브나로드
      { say: student, off: [letter], act: () => gsap.fromTo(q('.board'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'steps(4)', ...later }) },
      // 10. 금지 도장이 찍힌다 · 1935년
      {
        say: ban,
        off: [student],
        act: () => gsap.fromTo(q('.ban'), { autoAlpha: 0, scale: 1.8, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power4.in', ...later }),
      },
      // 11. 강습 판이 걷히고 북쪽 공장 판이 다시 찍힌다 · 1938년 병참 기지
      {
        say: base,
        off: [ban],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.lesson, .slogan, .ban'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.5, ease: 'none', ...later }, 0)
            .fromTo(qa('.north, .t-north'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease: 'power1.out', ...later }, 0.4),
      },
      { say: memo, off: [base] },
      { say: hook, off: [memo] },
    ]);
  },
};
