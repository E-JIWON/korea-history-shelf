import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { pageTurn } from '@/engine/transitions.js';

/** 장면 10 · 광주학생항일운동 (1929). 두루마리가 나주역에서 광주 거리로 밀리고, 끝에 지도 위로 운동이 번진다. 문장 하나 = 그림 동작 하나. */
export default {
  id: 'students',
  title: '광주학생항일운동',
  html,
  enter: pageTurn,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, naju, police, paper, head, day, unfair, singan, spread, crowd, big, memo, hook] = [
      '.cause', '.c-naju', '.c-police', '.c-paper', '.head', '.c-day', '.c-unfair', '.c-singan', '.c-spread', '.c-crowd', '.c-big', '.memo', '.hook',
    ].map(q);
    const roll = q('.roll');
    const later = { immediateRender: false };

    return story(gsap, [
      // 1. 두루마리 왼쪽 칸(나주역과 통학 열차)이 찍힌다 · 계기
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .fromTo(roll, { x: 0, xPercent: 0, autoAlpha: 1 }, { x: 0, xPercent: 0, autoAlpha: 1, duration: 0.01 }, 0)
            .fromTo(qa('.map, .gwangju > :not(.plate)'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }, 0)
            .add(printIn(gsap, qa('.naju > .plate'), { from: 'left', duration: 1.1, gap: 0.1 }), 0)
            .fromTo(q('.t-naju'), { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.9),
      },
      // 2. 승강장에 여학생 셋이 선다(댕기만 빨강) · 나주역
      { say: naju, off: [cause], act: () => gsap.fromTo(q('.girls'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }) },
      // 3. 두루마리가 흔들린다 · 싸움과 경찰
      { say: police, off: [naju], act: () => gsap.fromTo(q('.naju'), { x: 0 }, { keyframes: { x: [0, -7, 6, -4, 3, 0] }, duration: 0.5, ease: 'none' }) },
      // 4. 신문 한 장이 날아와 걸린다 · 편파 보도
      { say: paper, off: [police], act: () => gsap.fromTo(q('.paper'), { autoAlpha: 0, y: -50, rotation: -24 }, { autoAlpha: 1, y: 0, rotation: -6, duration: 0.9, ease: 'power3.out' }) },
      // 5. 두루마리가 광주 거리로 밀리고 행렬이 찍힌다 · 11월 3일
      {
        say: head,
        off: [paper],
        act: () =>
          gsap
            .timeline()
            .fromTo(roll, { xPercent: 0 }, { xPercent: -50, duration: 1.4, ease: 'power2.inOut', ...later }, 0)
            .add(printIn(gsap, qa('.gwangju > .plate'), { from: 'left', duration: 1, gap: 0.1 }), 0.55)
            .fromTo(qa('.t-gwangju, .date'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none', ...later }, 1.3),
      },
      // 6. 날짜가 한 번 부푼다 · 그날
      { say: day, act: () => gsap.fromTo(q('.date'), { scale: 1 }, { scale: 1.14, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1 }) },
      { say: unfair, off: [day] },
      // 7. 거리 위 하늘에 신간회 도장이 찍힌다 · 진상 조사
      {
        say: singan,
        off: [unfair],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.seal'), { autoAlpha: 0, scale: 1.8, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power4.in', ...later }, 0)
            .fromTo(q('.seal .ring'), { scale: 1, transformOrigin: '50% 50%' }, { scale: 1.4, duration: 0.5, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.35),
      },
      // 8. 두루마리가 흐려지고 지도가 내려앉는다. 광주에서 서울로, 다시 나라 곳곳으로 기찻길이 번지고 학교 점이 켜진다 · 확산
      {
        say: spread,
        off: [singan],
        act: () =>
          gsap
            .timeline()
            .fromTo(roll, { autoAlpha: 1 }, { autoAlpha: 0.14, duration: 0.6, ease: 'power1.inOut', ...later }, 0)
            .fromTo(q('.map'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', ...later }, 0.1)
            .fromTo(qa('.rails path'), { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 0.9, ease: 'power1.inOut', stagger: 0.35 }, 0.6)
            .fromTo(qa('.leaflets rect'), { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', stagger: 0.12 }, 0.7)
            .fromTo(qa('.names text'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none', stagger: 0.5 }, 0.6)
            .fromTo(qa('.dots circle'), { autoAlpha: 0, scale: 0, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', stagger: { each: 0.05, from: 1 } }, 1),
      },
      // 9. 서울에 고리가 퍼졌다 사라진다 · 민중대회가 막힘
      { say: crowd, off: [spread], act: () => gsap.fromTo(q('.pulse'), { autoAlpha: 0.9, scale: 0.6, transformOrigin: '50% 50%' }, { autoAlpha: 0, scale: 3, duration: 1, ease: 'power2.out' }) },
      // 10. 학교 점이 한꺼번에 부푼다 · 가장 큰 항일 운동
      { say: big, off: [crowd], act: () => gsap.fromTo(qa('.dots circle'), { scale: 1 }, { scale: 1.6, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1, stagger: { each: 0.01, from: 'random' }, ...later }) },
      { say: memo, off: [big] },
      { say: hook, off: [memo] },
    ]);
  },
  ambient(el, gsap) {
    // 격문 종이가 아주 조금 흔들린다(묶음 전체만)
    gsap.fromTo(el.querySelector('.leaflets'), { y: -2 }, { y: 2, duration: 2.4, ease: 'sine.inOut', repeat: -1, yoyo: true });
  },
};
