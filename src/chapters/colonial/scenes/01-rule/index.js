import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { fade } from '@/engine/transitions.js';

/** 장면 1 · 무단통치 (1910년대). 문장 하나 = 그림 동작 하나로 짝지어 나온다. */
export default {
  id: 'rule',
  title: '무단통치',
  html,
  // 어둡게 끝나는 장면 1(경술국치)에서 어두운 겨울 논으로 천천히 겹쳐 바뀐다(표지→장면 1의 사진첩 넘기기와 겹치지 않게)
  enter: fade,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, mp, memo, ban, land, co, hook] = ['.cause', '.head', '.c-mp', '.memo', '.c-ban', '.c-land', '.c-co', '.hook'].map(q);

    const t = story(gsap, [
      // 1. 겨울 논 판화가 위에서부터 찍히고(별색판 → 먹판), 가까운 풀이 올라온다 · 계기 문장
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .add(printIn(gsap, qa('.far .plate'), { from: 'top', duration: 0.9, gap: 0.15 }), 0)
            .fromTo(q('.near'), { yPercent: 70 }, { yPercent: 0, duration: 1.2, ease: 'power2.out' }, 0.3),
      },
      // 2. 그림은 멈추고 연도·사건 제목
      { say: head, off: [cause] },
      // 3. 오려 붙인 헌병 조각이 옆에서 밀려 들어와 살짝 비뚤게 붙는다 · 헌병경찰 문장
      {
        say: mp,
        act: () =>
          gsap.fromTo(q('.gendarme'), { xPercent: 45, autoAlpha: 0, rotate: 3 }, { xPercent: 0, autoAlpha: 1, rotate: 0.6, duration: 1.1, ease: 'power3.out' }),
      },
      // 3-2. 칼 옆에 숨은 이야기 쪽지
      { say: memo },
      // 3-3. 헌병은 그대로 서 있고, 헌병경찰 쪽지가 있던 자리에 · 정치 모임과 신문을 막은 문장(장면 1에서 옮김)
      { say: ban, off: [mp, memo] },
      // 4. 측량선이 논을 가르고 지번이 매겨지고, 총독부 도장이 쾅 찍힌다 · 토지조사사업 문장
      {
        say: land,
        off: [ban],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.survey .line'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut', stagger: 0.05 }, 0)
            .fromTo(qa('.survey .lot'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, stagger: 0.04 }, 0.5)
            .fromTo(q('.caption'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, 0.5)
            .fromTo(
              qa('.stamp'),
              { scale: 2.6, autoAlpha: 0, rotate: -28 },
              { scale: 1, autoAlpha: 1, rotate: (i, n) => Number(n.dataset.r), duration: 0.3, ease: 'power4.in', stagger: 0.25 },
              0.9,
            ),
      },
      // 5. '토지 조사' 글씨가 지워지고, 땅 쪽지가 빠진 같은 자리에 회사 쪽지가 뜬다 · 회사령 문장
      {
        say: co,
        off: [land],
        act: () => gsap.fromTo(q('.caption'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3, ease: 'none', immediateRender: false }),
      },
      // 6. 장면이 조금 어두워지며 다음 장면(3·1운동)으로 잇는 말
      {
        say: hook,
        off: [co],
        act: () => gsap.fromTo(q('.shade'), { opacity: 0 }, { opacity: 0.32, duration: 0.8, ease: 'none' }),
      },
    ]);

    // 시차: 먼 층은 장면 내내 느리게 내려앉는다
    t.fromTo(q('.far'), { yPercent: 5 }, { yPercent: 0, duration: t.duration(), ease: 'sine.out' }, 0);
    return t;
  },
};
