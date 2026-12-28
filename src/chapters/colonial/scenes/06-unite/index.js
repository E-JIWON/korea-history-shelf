import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { split } from '@/engine/transitions.js';

/** 장면 6 · 신간회와 광주 학생 (1927~1929). 앞쪽은 고목에 새 줄기가 돋고(고목신간), 뒤쪽은 두루마리가 나주역에서
 *  광주 거리로 밀린 뒤 지도 위로 운동이 번진다(07-students에서 옮김). 문장 하나 = 그림 동작 하나. */
export default {
  id: 'unite',
  title: '신간회와 광주 학생',
  html,
  enter: split,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, child, split2, two, june, head, memo, grow, naju, rise, singan, spread, hook] = [
      '.cause', '.c-child', '.c-split', '.c-two', '.c-june', '.head', '.memo', '.c-grow',
      '.c-naju', '.c-rise', '.c-singan', '.c-spread', '.hook',
    ].map(q);
    const tree = q('.tree');
    const roll = q('.roll');
    const later = { immediateRender: false };
    const draw = (sel, o = {}) => gsap.fromTo(qa(sel), { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 1.1, ease: 'power2.inOut', ...o });
    // 두 물줄기는 박자마다 조금씩 더 올라온다(1 = 안 보임, 0 = 줄기 끝에서 만남)
    const streams = (from, to, o = {}) => gsap.fromTo(qa('.blue, .red'), { strokeDashoffset: from }, { strokeDashoffset: to, duration: 1, ease: 'power2.inOut', ...later, ...o });

    return story(gsap, [
      // ───── 앞쪽: 고목 ─────
      // 1. 잎 없는 고목이 아래에서부터 찍힌다 · 계기(사람들이 저마다 목소리를 낸다)
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .fromTo(tree, { autoAlpha: 1, y: 0 }, { autoAlpha: 1, y: 0, duration: 0.01 }, 0)
            .add(printIn(gsap, qa('.tree > .plate'), { from: 'top', duration: 1.1, gap: 0.1 }), 0),
      },
      // 2. 쪽지 위에 작은 판화 한 장이 걸린다(손잡고 걷는 아이들) · 어린이날
      {
        say: child,
        off: [cause],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.kids'), { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0)
            .add(printIn(gsap, qa('.kids > .plate'), { from: 'left', duration: 0.9, gap: 0.1 }), 0.2),
      },
      // 3. 아이들 그림이 걷히고, 쪽빛·주홍 물줄기가 양쪽 뿌리 끝에 따로 조금씩 비친다 · 두 갈래로 나뉨
      {
        say: split2,
        off: [child],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.kids'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4, ease: 'none', ...later }, 0)
            .fromTo(qa('.blue, .red'), { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0.65, autoAlpha: 1, duration: 0.9, ease: 'power2.out', stagger: 0.15 }, 0),
      },
      // 4. 쪽빛이 먼저, 이어서 주홍이 줄기 쪽으로 올라오다가 만나기 전에 멈춘다 · 한쪽은… 다른 쪽은…
      { say: two, off: [split2], act: () => streams(0.65, 0.14, { stagger: 0.5 }) },
      // 5. 장례 행렬이 둔덕을 지나가고 그 앞에서 전단이 흩날린다 · 순종의 장례날
      {
        say: june,
        off: [two],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.procession'), { autoAlpha: 0, xPercent: 30 }, { autoAlpha: 1, xPercent: 0, duration: 1.2, ease: 'power1.out' }, 0)
            .fromTo(qa('.leaflets i'), { autoAlpha: 0, y: -40, rotation: 0 }, { autoAlpha: 1, y: 0, rotation: (i, n) => parseFloat(n.style.getPropertyValue('--r')), duration: 0.9, ease: 'sine.out', stagger: 0.1 }, 0.6),
      },
      // 6. 행렬이 사라지고, 두 물줄기가 만나 금빛 줄기가 오르며 新幹會 도장이 찍힌다 · 신간회
      {
        say: head,
        off: [june],
        act: () =>
          gsap
            .timeline()
            // 앞 박자의 전단이 다 내려앉은 뒤에 걷는다(겹치면 되감을 때 투명도가 어긋난다)
            .fromTo(qa('.procession, .leaflets i'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4, ease: 'power1.in', ...later }, 0.35)
            .add(streams(0.14, 0, { duration: 0.6 }), 0.2)
            .fromTo(q('.seal'), { autoAlpha: 0, scale: 1.8, svgOrigin: '712 470' }, { autoAlpha: 1, scale: 1, svgOrigin: '712 470', duration: 0.35, ease: 'power4.in' }, 0.75)
            .fromTo(q('.seal .ring'), { scale: 1, svgOrigin: '712 470' }, { scale: 1.5, svgOrigin: '712 470', duration: 0.6, ease: 'power2.out', yoyo: true, repeat: 1 }, 1.1)
            .add(draw('.gold', { duration: 1 }), 1.2),
      },
      // 7. 꼭대기에 새 가지가 돋고 새잎이 돋는다 · '신간'의 뜻(늙은 나무의 새 줄기)
      {
        say: memo,
        act: () =>
          gsap
            .timeline()
            .add(draw('.shoot path', { duration: 0.8, stagger: 0.18 }), 0)
            .fromTo(qa('.leaves ellipse'), { autoAlpha: 0, scale: 0, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', stagger: { each: 0.008, from: 'random' } }, 0.9),
      },
      // 8. 새 가지 옆에 숫자 표가 붙는다 · 가장 큰 단체, 지회 140곳
      { say: grow, off: [memo], act: () => gsap.fromTo(q('.count'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none' }) },
      // ───── 뒤쪽: 두루마리(장면 안의 넘김) ─────
      // 9. (글 없는 넘김) 제목과 쪽지가 빠지고, 고목이 가라앉으며 따뜻한 종이가 덮인 뒤 두루마리 왼쪽 칸(나주역)이 찍힌다
      {
        off: [grow, head],
        act: () =>
          gsap
            .timeline()
            .fromTo(tree, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 40, duration: 0.7, ease: 'power2.in', ...later }, 0)
            .fromTo(q('.warm'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7, ease: 'none' }, 0.2)
            .fromTo(roll, { autoAlpha: 0, x: 0, xPercent: 0 }, { autoAlpha: 1, x: 0, xPercent: 0, duration: 0.01 }, 0.7)
            .add(printIn(gsap, qa('.naju > .plate'), { from: 'left', duration: 1.1, gap: 0.1 }), 0.7)
            .fromTo(q('.t-naju'), { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 1.5),
      },
      // 10. 승강장에 여학생 셋이 선다(댕기만 빨강) · 나주역. 다 선 뒤 두루마리가 흔들린다 · 싸움과 경찰
      {
        say: naju,
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.girls'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 0)
            .fromTo(q('.naju'), { x: 0 }, { keyframes: { x: [0, -7, 6, -4, 3, 0] }, duration: 0.5, ease: 'none' }, 1.1),
      },
      // 11. 두루마리가 광주 거리로 밀리고 행렬이 찍히며 '1929. 11. 3'이 크게 부푼다 · 장면의 절정
      {
        say: rise,
        off: [naju],
        act: () =>
          gsap
            .timeline()
            .fromTo(roll, { xPercent: 0 }, { xPercent: -50, duration: 1.4, ease: 'power2.inOut', ...later }, 0)
            .add(printIn(gsap, qa('.gwangju > .plate'), { from: 'left', duration: 1, gap: 0.1 }), 0.55)
            .fromTo(qa('.t-gwangju, .date'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none' }, 1.3)
            .fromTo(q('.date'), { scale: 1 }, { scale: 1.14, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1 }, 1.7),
      },
      // 12. 거리 위 하늘에 작은 新幹會 도장이 찍힌다 · 진상 조사
      {
        say: singan,
        off: [rise],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.stamp'), { autoAlpha: 0, scale: 1.8, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power4.in' }, 0)
            .fromTo(q('.stamp .ring'), { scale: 1, transformOrigin: '50% 50%' }, { scale: 1.4, duration: 0.5, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.35),
      },
      // 13. 두루마리가 흐려지고 지도가 내려앉는다. 광주에서 서울로, 다시 곳곳으로 기찻길이 번지고 학교 점이 켜졌다가 한꺼번에 부푼다 · 확산
      {
        say: spread,
        off: [singan],
        act: () =>
          gsap
            .timeline()
            .fromTo(roll, { autoAlpha: 1 }, { autoAlpha: 0.14, duration: 0.6, ease: 'power1.inOut', ...later }, 0)
            .fromTo(q('.map'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 0.1)
            .fromTo(qa('.rails path'), { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 0.9, ease: 'power1.inOut', stagger: 0.35 }, 0.6)
            .fromTo(qa('.bills rect'), { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', stagger: 0.12 }, 0.7)
            .fromTo(qa('.names text'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'none', stagger: 0.5 }, 0.6)
            .fromTo(qa('.dots circle'), { autoAlpha: 0, scale: 0, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', stagger: { each: 0.05, from: 1 } }, 1)
            .fromTo(qa('.dots circle'), { scale: 1 }, { scale: 1.6, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1, stagger: { each: 0.01, from: 'random' }, ...later }, 3.2),
      },
      // 14. 잇는 말
      { say: hook, off: [spread] },
    ]);
  },
  ambient(el, gsap) {
    // 새잎과 격문 종이가 바람에 아주 조금 흔들린다(묶음 전체만)
    gsap.fromTo(el.querySelector('.leaves'), { x: -2 }, { x: 2, duration: 2.6, ease: 'sine.inOut', repeat: -1, yoyo: true });
    gsap.fromTo(el.querySelector('.bills'), { y: -2 }, { y: 2, duration: 2.4, ease: 'sine.inOut', repeat: -1, yoyo: true });
  },
};
