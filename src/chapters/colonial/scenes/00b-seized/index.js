import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { pageTurn } from '@/engine/transitions.js';

/** 장면 1 · 경술국치 (1910. 8. 29.). 문장 하나 = 그림 동작 하나. 조용한 장면이라 움직임은 느리게. */
export default {
  id: 'seized',
  title: '경술국치',
  html,
  enter: pageTurn,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, treaty, memo, name, gov, ban, shame, hook] = ['.cause', '.head', '.c-treaty', '.memo', '.c-name', '.c-gov', '.c-ban', '.c-shame', '.hook'].map(q);

    const t = story(gsap, [
      // 1. 비 오는 정문 판화가 위에서부터 찍히고, 깃대에 태극기가 걸려 있고, 열린 문 기둥에 빼앗긴 권리의 봉인 띠가 하나씩 붙는다 · 계기
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .add(printIn(gsap, qa('.yard .plate'), { from: 'top', duration: 1, gap: 0.12 }), 0)
            .fromTo(q('.rain'), { opacity: 0 }, { opacity: 1, duration: 1, ease: 'none' }, 0)
            .fromTo(q('.pole'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.5, ease: 'power2.out' }, 0.5)
            .fromTo(q('.flag'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none' }, 0.9)
            .fromTo(qa('.seal'), { autoAlpha: 0, y: -14, scale: 1.15 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: 'power3.out', stagger: 0.4 }, 1),
      },
      // 2. 태극기가 깃대를 따라 천천히 내려가 사라진다 · 연도와 사건
      {
        say: head,
        off: [cause],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.flag'), { yPercent: 0 }, { yPercent: 560, duration: 2, ease: 'sine.inOut' }, 0.1)
            .fromTo(q('.flag'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4, ease: 'none', immediateRender: false }, 1.8),
      },
      // 3. 공포문이 문짝에 붙고 제목·글줄·날짜가 찍힌다 · 병합 조약
      {
        say: treaty,
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.notice'), { autoAlpha: 0, y: -30, rotate: -8, scale: 1.1 }, { autoAlpha: 1, y: 0, rotate: 1.2, scale: 1, duration: 0.5, ease: 'back.out(1.4)' }, 0)
            .fromTo(qa('.n-title, .n-name .old, .notice .bar, .n-date'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3, ease: 'power2.out', stagger: 0.12 }, 0.35),
      },
      // 3-2. 숨은 이야기(순종의 서명 없는 칙유)
      { say: memo, off: [treaty] },
      // 4. 공포문의 '大韓帝國'에 붉은 줄이 그어지고 '朝鮮'이 찍힌다 · 국호와 이왕
      {
        say: name,
        off: [memo],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.strike'), { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.35, ease: 'power2.inOut' }, 0)
            .fromTo(q('.n-name .new'), { autoAlpha: 0, scale: 2.2, rotate: -24 }, { autoAlpha: 1, scale: 1, rotate: -6, duration: 0.3, ease: 'power4.in' }, 0.45),
      },
      // 5. 문 양옆 계단에 헌병이 선다 · 조선총독부와 총독의 권한
      {
        say: gov,
        off: [name],
        act: () => gsap.fromTo(qa('.guard'), { autoAlpha: 0, yPercent: 8 }, { autoAlpha: 1, yPercent: 0, duration: 0.7, ease: 'power3.out', stagger: 0.25 }),
      },
      // 6. 문짝 두 짝이 천천히 닫힌다 · 집회 금지·단체 해산·신문
      {
        say: ban,
        off: [gov],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.leaf.l'), { rotationY: 72 }, { rotationY: 0, duration: 1.6, ease: 'power2.inOut' }, 0)
            .fromTo(q('.leaf.r'), { rotationY: -72 }, { rotationY: 0, duration: 1.6, ease: 'power2.inOut' }, 0.08),
      },
      // 7. 장면이 조금 더 어두워진다 · 경술국치라는 이름
      {
        say: shame,
        off: [ban],
        act: () => gsap.fromTo(q('.shade'), { opacity: 0 }, { opacity: 0.38, duration: 1, ease: 'none' }),
      },
      // 8. 빗속 오른쪽으로 의병 몇이 걸어 나간다 · 만주와 연해주로(다음 장면으로 잇는 말)
      {
        say: hook,
        off: [shame],
        act: () => gsap.fromTo(q('.walkers'), { autoAlpha: 0, xPercent: -30 }, { autoAlpha: 1, xPercent: 0, duration: 1.4, ease: 'power1.out' }),
      },
    ]);

    // 시차: 정문은 장면 내내 느리게 내려앉는다
    t.fromTo(q('.yard'), { yPercent: 2 }, { yPercent: 0, duration: t.duration(), ease: 'sine.out' }, 0);
    return t;
  },
  ambient(el, gsap) {
    // 비: 무늬 타일 하나(80px)만큼 아래·왼쪽으로 끝없이 내린다
    gsap.fromTo(el.querySelector('.rain i'), { x: 0, y: 0 }, { x: -14.5, y: 80, duration: 0.55, ease: 'none', repeat: -1 });
  },
};
