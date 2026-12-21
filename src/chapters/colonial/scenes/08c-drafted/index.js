import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { slideSheet } from '@/engine/transitions.js';

/** 장면 13 · 전쟁 동원과 수탈 (1937~1945). 화면 가득 관청 공문 한 장, 그 위에 판화 사진이 박자마다 한 장씩 꽂힌다. 문장 하나 = 그림 동작 하나. */
export default {
  id: 'drafted',
  title: '전쟁 동원과 수탈',
  html,
  enter: slideSheet,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, base, team, rice, metal, pine, labor, hard, girls, draft, memo, hook] = [
      '.cause', '.head', '.c-base', '.c-team', '.c-rice', '.c-metal', '.c-pine', '.c-labor', '.c-hard', '.c-girls', '.c-draft', '.memo', '.hook',
    ].map(q);
    const later = { immediateRender: false };
    // 사진 한 장이 위에서 떨어져 공문에 꽂힌다(판은 왼쪽부터 찍힌다)
    const pin = (s, tilt) =>
      gsap
        .timeline()
        .fromTo(q(s), { autoAlpha: 0, y: -40, rotation: tilt * 3 }, { autoAlpha: 1, y: 0, rotation: tilt, duration: 0.7, ease: 'power3.out', ...later }, 0)
        .add(printIn(gsap, qa(`${s} > .plate`), { from: 'left', duration: 0.9, gap: 0.1 }), 0.2);
    const drop = (s) => gsap.fromTo(qa(s), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.35, ease: 'none', ...later });

    return story(gsap, [
      // 1. 빈 공문 · 전쟁의 시작
      {
        say: cause,
        act: () => gsap.fromTo(qa('.headline, .seal, .houses, .photo, .order'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }),
      },
      // 2. 머리기사 '國家總動員法'이 찍히고 관인이 내려앉는다
      {
        say: head,
        off: [cause],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.headline'), { autoAlpha: 0, clipPath: 'inset(0% 100% 0% 0%)' }, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power2.out', ...later }, 0)
            .fromTo(q('.seal'), { autoAlpha: 0, scale: 1.8, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power4.in', ...later }, 0.8),
      },
      // 3. 관인이 한 번 다시 눌린다 · 병참 기지(장면 12에서 옮겨 온 한 줄)
      { say: base, act: () => gsap.fromTo(q('.seal'), { scale: 1 }, { keyframes: { scale: [1, 1.12, 1] }, duration: 0.4, ease: 'power2.inOut', transformOrigin: '50% 50%' }) },
      // 4. 이웃 열 집이 점선으로 한 묶음이 된다 · 애국반
      {
        say: team,
        off: [base],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.houses'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none', ...later }, 0)
            .fromTo(qa('.houses .hs path'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06 }, 0.1)
            .fromTo(qa('.houses .frame, .houses text'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none' }, 0.8),
      },
      // 4. 공출 더미 사진이 꽂히고 '供出' 도장이 찍힌다 · 쌀 공출
      {
        say: rice,
        off: [team],
        act: () =>
          gsap
            .timeline()
            .add(drop('.houses'), 0)
            .add(pin('.p-goods', -2), 0.2)
            .fromTo(q('.p-goods .stamp'), { autoAlpha: 0, scale: 1.8, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power4.in' }, 1.1),
      },
      // 5. 사진이 한 번 흔들린다 · 놋그릇과 종
      { say: metal, off: [rice], act: () => gsap.fromTo(q('.p-goods'), { x: 0 }, { keyframes: { x: [0, -6, 5, -3, 0] }, duration: 0.45, ease: 'none' }) },
      // 6. 소나무 사진이 꽂힌다 · 송진
      { say: pine, off: [metal], act: () => gsap.timeline().add(drop('.p-goods'), 0).add(pin('.p-pine', 2), 0.2) },
      // 7. 탄광 사진이 꽂힌다 · 노무 동원
      { say: labor, off: [pine], act: () => gsap.timeline().add(drop('.p-pine'), 0).add(pin('.p-mine', -1.5), 0.2) },
      // 8. 탄광 사진이 어두워진다 · 가혹한 노동
      { say: hard, off: [labor], act: () => gsap.fromTo(q('.p-mine'), { filter: 'brightness(1)' }, { filter: 'brightness(0.7)', duration: 0.8, ease: 'power1.inOut', ...later }) },
      { say: girls, off: [hard] },
      // 9. 학도병 사진이 꽂힌다 · 1941년, 학도병과 징병
      { say: draft, off: [girls], act: () => gsap.timeline().add(drop('.p-mine'), 0).add(pin('.p-students', 1.5), 0.2) },
      // 10. 징용 영장 한 장이 날아와 걸린다 · 숨은 이야기
      { say: memo, off: [draft], act: () => gsap.fromTo(q('.order'), { autoAlpha: 0, y: -50, rotation: 20 }, { autoAlpha: 1, y: 0, rotation: 6, duration: 0.8, ease: 'power3.out', ...later }) },
      // 11. 사진과 영장이 흐려진다 · 잇는 말
      { say: hook, off: [memo], act: () => gsap.fromTo(qa('.p-students, .order'), { autoAlpha: 1 }, { autoAlpha: 0.4, duration: 0.9, ease: 'power1.inOut', ...later }) },
    ]);
  },
};
