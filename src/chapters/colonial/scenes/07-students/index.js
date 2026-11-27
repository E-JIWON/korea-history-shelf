import html from './scene.html?raw';
import './scene.css';
import { textBeats } from '@/engine/beats.js';
import { wipeLeft } from '@/engine/transitions.js';

/** 장면 7 · 광주학생항일운동 (1929): 해질녘 나주역에 기차가 멈추고 → 학생들이 주먹을 들고 → 격문이 오른쪽 위로 흩날린다 */
export default {
  id: 'students',
  title: '광주학생항일운동',
  html,
  enter: wipeLeft,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const t = gsap.timeline({ defaults: { ease: 'power3.out' } });
    // SVG의 transformOrigin은 시작 상태(from)에 둔다. 끝 상태(to)에 두면 GSAP가 변형된 시작 행렬 기준으로 보정 오프셋을 계산해 요소가 제자리를 벗어난 채 끝난다.

    // 먼 층일수록 덜 움직이는 시차, 해는 천천히 진다
    [['.lay-far', 10], ['.lay-trees', 22], ['.lay-mid', 34], ['.lay-near', 50]].forEach(([s, d]) =>
      t.fromTo(q(s), { x: d }, { x: 0, duration: 4.7, ease: 'sine.inOut' }, 0),
    );
    t.fromTo(q('.sun'), { yPercent: -30 }, { yPercent: 0, duration: 4.7, ease: 'sine.inOut' }, 0)
      .add(textBeats(gsap, el), 0.3)
      .fromTo(q('.board'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.2)
      // 기차가 오른쪽에서 들어와 멈춘다
      .fromTo(q('.train'), { x: 1500 }, { x: 0, duration: 1.9, ease: 'power3.out' }, 0.05)
      .fromTo(qa('.whl'), { rotation: 900, transformOrigin: '50% 50%' }, { rotation: 0, duration: 1.9, ease: 'power3.out' }, 0.05)
      // 멈추며 바퀴 사이로 김이 뿜어진다
      .fromTo(qa('.bp'), { scale: 0.3, transformOrigin: '50% 50%' }, { scale: 1.8, duration: 1, ease: 'power2.out', stagger: 0.08 }, 1.45)
      .fromTo(qa('.bp'), { opacity: 0 }, { opacity: 0.7, duration: 0.4, ease: 'none', repeat: 1, yoyo: true, repeatDelay: 0.1, stagger: 0.08 }, 1.45)
      // 승강장 등이 켜진다
      .fromTo(q('.lamp-glow'), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'none' }, 1.3)
      .fromTo(q('.lamp-glass'), { opacity: 0.35 }, { opacity: 1, duration: 0.3, ease: 'none' }, 1.3)
      // 학생들이 승강장에 선다
      .fromTo(qa('.stu'), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: { each: 0.09, from: 'center' } }, 1.7)
      .fromTo(q('.date'), { autoAlpha: 0, y: 30, scale: 0.94, transformOrigin: '100% 0%' }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.8 }, 2.3);

    // 몇몇이 옆으로 내린 팔을 들어 주먹을 쥔다 (팔은 학생 무리(.stu) 안에 있어 함께 나타난다)
    qa('.arm').forEach((a, i) => {
      t.fromTo(
        a,
        { rotation: Number(a.dataset.r), transformOrigin: a.dataset.o },
        { rotation: 0, duration: 0.55, ease: 'back.out(1.6)' },
        2.7 + i * 0.12,
      );
    });

    // 격문이 손에서 터져 나와 돌며 오른쪽 위로 흩날린다 (x·y 곡선을 다르게 줘서 휘어 오르게)
    const leaves = qa('.leaf');
    const from = (k) => (i, n) => Number(n.dataset[k]) - Number(n.getAttribute(k === 'sx' ? 'x' : 'y'));
    const st = { amount: 0.75 };
    const at = 2.85;
    t.fromTo(leaves, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: 'none', stagger: st }, at)
      .fromTo(leaves, { x: from('sx') }, { x: 0, duration: 1.15, ease: 'power2.inOut', stagger: st }, at)
      .fromTo(leaves, { y: from('sy') }, { y: 0, duration: 1.15, ease: 'power3.out', stagger: st }, at)
      .fromTo(
        leaves,
        { rotation: (i, n) => Number(n.dataset.spin), transformOrigin: '50% 50%' },
        { rotation: 0, duration: 1.15, ease: 'power2.out', stagger: st },
        at,
      )
      .fromTo(leaves, { scaleY: 1 }, { scaleY: 0.25, duration: 0.29, ease: 'sine.inOut', repeat: 3, yoyo: true, stagger: st }, at);
    return t;
  },
  ambient(el, gsap) {
    // 김: 굴뚝 꼭대기(386,190)에서 피어올라 오른쪽 위로 흩어진다. 각 김 방울은 제자리(기본 모습)를 기준으로 옮긴다.
    el.querySelectorAll('.puff').forEach((p, i) => {
      const cx = Number(p.getAttribute('cx'));
      const cy = Number(p.getAttribute('cy'));
      gsap.fromTo(
        p,
        { x: 386 - cx, y: 190 - cy, scale: 0.4, opacity: 0.6, transformOrigin: '50% 50%' },
        {
          x: 500 - cx,
          y: 104 - cy,
          scale: 1.5,
          opacity: 0,
          duration: 2.8,
          ease: 'power1.out',
          repeat: -1,
          delay: i * 0.56,
        },
      );
    });
    gsap.fromTo(
      el.querySelector('.braid'),
      { rotation: -4, transformOrigin: '100% 0%' },
      { rotation: 5, duration: 1.7, ease: 'sine.inOut', repeat: -1, yoyo: true },
    );
    gsap.fromTo(
      el.querySelector('.ribbon'),
      { rotation: -16, skewX: -6, transformOrigin: '50% 0%' },
      { rotation: 18, skewX: 6, duration: 0.9, ease: 'sine.inOut', repeat: -1, yoyo: true },
    );
  },
};
