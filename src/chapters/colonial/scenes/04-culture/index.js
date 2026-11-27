import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { wipeLeft } from '@/engine/transitions.js';

/** 장면 4 · 문화통치 (1920년대). 문장 하나 = 그림 동작 하나. */
export default {
  id: 'culture',
  title: '문화통치',
  html,
  enter: wipeLeft,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, police, split, post, press, rice, hook, memo] = ['.cause', '.head', '.c-police', '.c-split', '.c-post', '.c-press', '.c-rice', '.hook', '.memo'].map(q);
    // 쾅 찍기: 크게 떠 있다가 기울어진 채 내려앉는다
    const slam = (n, from = 2.4) =>
      gsap.fromTo(n, { scale: from, autoAlpha: 0, rotate: (i, s) => Number(s.dataset.r || 0) - 20 }, { scale: 1, autoAlpha: 1, rotate: (i, s) => Number(s.dataset.r || 0), duration: 0.3, ease: 'power4.in', stagger: 0.3 });

    const t = story(gsap, [
      // 1. 아래 띠 판화가 왼쪽부터 찍히고 앞바다에 배가 떠 있다 · 빈 신문 위에 계기 문장
      //    (별색판과 먹판 간격을 좁게: 넓으면 별색만 찍힌 회색 판이 한참 드러난다)
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .add(printIn(gsap, qa('.band .plate'), { from: 'left', duration: 1.1, gap: 0.05 }), 0)
            .fromTo(q('.ship'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none' }, 0.9),
      },
      // 2. 제호·날짜가 찍히고 기사 단이 오른쪽부터(세로쓰기) 차례로 찍힌다 · 머리기사로 장면 제목
      {
        say: head,
        off: [cause],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.mast'), { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power4.in' }, 0)
            .fromTo(q('.rule'), { scaleX: 0, transformOrigin: '100% 50%' }, { scaleX: 1, duration: 0.5, ease: 'power2.out' }, 0.3)
            .fromTo(qa('.tier'), { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power2.inOut', stagger: 0.35 }, 0.5),
      },
      // 3. 흰옷 마을 사람들 옆으로 경찰 조각이 하나씩 늘어선다 · 경찰 수를 늘린 쪽지
      {
        say: police,
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.crowd'), { autoAlpha: 0, yPercent: 8 }, { autoAlpha: 1, yPercent: 0, duration: 0.5, ease: 'power2.out' }, 0)
            .fromTo(qa('.cop'), { autoAlpha: 0, yPercent: 14 }, { autoAlpha: 1, yPercent: 0, duration: 0.45, ease: 'back.out(1.6)', stagger: 0.14 }, 0.25),
      },
      // 3-2. 마을 사람 조각이 둘째·셋째 사이에서 찢기고, 작은 조각(둘)은 경찰 쪽으로 끌려가 기운다 · 친일파·갈라놓기 쪽지(같은 문장이라 앞 쪽지와 같이 둔다)
      //      (끝 모습은 CSS의 transform이라 x는 0으로 못 박고 xPercent·회전만 움직인다)
      {
        say: split,
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.half'), { y: 0 }, { y: -3, duration: 0.08, ease: 'power1.out', yoyo: true, repeat: 3 }, 0)
            .fromTo(q('.half.l'), { x: 0, xPercent: 0, rotation: 0 }, { x: 0, xPercent: -11, rotation: -4, duration: 0.9, ease: 'power3.out' }, 0.3)
            .fromTo(q('.half.r'), { x: 0, xPercent: 0, rotation: 0 }, { x: 0, xPercent: 2.5, rotation: 1.2, duration: 0.9, ease: 'power3.out' }, 0.3),
      },
      // 3-3. 경찰 줄이 왼쪽부터 물결처럼 한 번 들썩인다(경찰 이야기로 되돌아옴) · 면마다 주재소 쪽지
      {
        say: post,
        off: [police, split],
        act: () => gsap.fromTo(qa('.cop'), { y: 0 }, { y: -5, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.07 }),
      },
      // 4. 기사 단 위로 검은 막대가 덮이고 削除 도장이 찍힌다 · 한글 신문과 검열 문장
      {
        say: press,
        off: [post],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.ban'), { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 0.22, ease: 'power4.in', stagger: 0.25 }, 0)
            .add(slam(qa('.stamp')), 0.6),
      },
      // 5. 쌀가마 열차가 왼쪽에서 부두로 들어오고, 산미증식계획 표가 찍히고, 배가 바다로 나간다 · 쌀이 빠져나간 문장
      {
        say: rice,
        off: [press],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.train'), { xPercent: -250 }, { xPercent: 0, duration: 2, ease: 'power2.inOut' }, 0)
            .fromTo(q('.rice'), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power4.in' }, 0.9)
            .fromTo(q('.ship'), { xPercent: -45 }, { xPercent: 0, duration: 1.3, ease: 'power2.in' }, 1.7),
      },
      // 6. 물산장려 포스터가 신문 위에 붙는다 · 국산품 쓰기로 맞선 잇는 말(쌀 문장과 한 문장이라 같이 둔다)
      {
        say: hook,
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.poster'), { autoAlpha: 0, y: -40, rotate: -11, scale: 1.12 }, { autoAlpha: 1, y: 0, rotate: -3, scale: 1, duration: 0.55, ease: 'back.out(1.5)' }, 0)
            .fromTo(qa('.pw'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.35, ease: 'power2.out', stagger: 0.15 }, 0.35)
            .fromTo(qa('.tape'), { scale: 0 }, { scale: 1, duration: 0.25, ease: 'back.out(2)', stagger: 0.08 }, 0.5)
            .add(slam(q('.p-small'), 1.8), 0.75),
      },
      // 7. 포스터 옆 숨은 이야기(구호)
      { say: memo, off: [rice] },
    ]);

    // 시차: 아래 띠(열차·배 포함)는 장면 내내 느리게 내려앉는다(사람 줄 발밑이 뜨지 않게 아주 조금만)
    t.fromTo(q('.land'), { yPercent: 2 }, { yPercent: 0, duration: t.duration(), ease: 'sine.out' }, 0);
    return t;
  },
  ambient(el, gsap) {
    // 배가 물결에 흔들린다(안쪽 상자만, 자리는 play가 정한다)
    gsap.fromTo(el.querySelector('.ship .bob'), { y: -1.5, rotate: -0.6, transformOrigin: '50% 100%' }, { y: 1.5, rotate: 0.6, duration: 1.9, ease: 'sine.inOut', repeat: -1, yoyo: true });
  },
};
