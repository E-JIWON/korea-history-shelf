import html from './scene.html?raw';
import './scene.css';
import { textBeats } from '@/engine/beats.js';
import { split } from '@/engine/transitions.js';

/** 장면 6 · 신간회 (1927): 두 물줄기가 만나 꼬이고 → 금빛 인장이 찍히고 → 지회가 남에서 북으로 켜진다 */
export default {
  id: 'unite',
  title: '신간회',
  html,
  enter: split,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const t = gsap.timeline({ defaults: { ease: 'power3.out' } });
    // SVG의 transformOrigin은 시작 상태(from)에 둔다. 끝 상태(to)에 두면 GSAP가 변형된 시작 행렬 기준으로 보정 오프셋을 계산해 요소가 제자리를 벗어난 채 끝난다.
    const draw = (sel, at, duration) =>
      t.fromTo(qa(sel), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration, ease: 'power2.inOut' }, at);

    t.fromTo(q('.tints'), { opacity: 0.4 }, { opacity: 1, duration: 1.4, ease: 'none' }, 0)
      .fromTo(q('.currents'), { xPercent: -5 }, { xPercent: 0, duration: 4.7, ease: 'sine.inOut' }, 0)
      .add(textBeats(gsap, el), 0.3);

    // 쪽빛(민족주의)은 왼쪽에서, 주홍(사회주의)은 오른쪽 위에서 흘러온다
    draw('.s-blue .draw', 0.1, 1.5);
    draw('.s-red .draw', 0.25, 1.5);
    t.fromTo(qa('.ism'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.18 }, 0.55)
      .fromTo(q('.korea'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease: 'none' }, 0.8)
      .fromTo(qa('.stream .flow-wrap'), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'none' }, 1.6)
      // 만나는 곳에 금빛 인장이 찍히고 빛 고리가 퍼진다
      .fromTo(q('.halo'), { opacity: 0, scale: 0.5, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 1.2 }, 1.55)
      .fromTo(
        q('.seal'),
        { autoAlpha: 0, scale: 2.4, rotation: -24, transformOrigin: '50% 50%' },
        { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.55, ease: 'back.out(1.8)' },
        1.6,
      )
      .fromTo(qa('.ring'), { scale: 1, transformOrigin: '50% 50%' }, { scale: 2.8, duration: 1.3, ease: 'power2.out', stagger: 0.28 }, 1.95)
      .fromTo(qa('.ring'), { opacity: 0 }, { opacity: 0.7, duration: 0.35, ease: 'none', repeat: 1, yoyo: true, repeatDelay: 0.25, stagger: 0.28 }, 1.95);

    // 하나로 꼬인 물줄기가 금빛이 되어 남쪽으로 흐른다
    draw('.braid .draw', 1.75, 1.1);
    t.fromTo(q('.braid-gold'), { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'none' }, 2.2)
      .fromTo(q('.shine'), { strokeDashoffset: 0.12 }, { strokeDashoffset: -1.15, duration: 0.9, ease: 'power1.inOut' }, 2.15)
      .fromTo(q('.braid .flow-wrap'), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'none' }, 2.9)
      // 지회가 남에서 북으로 하나씩 켜진다 (점은 남쪽부터 놓여 있다)
      .fromTo(
        qa('.dot'),
        { opacity: 0.16, scale: 0.5, transformOrigin: '50% 50%' },
        { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out', stagger: { amount: 1.6 } },
        2.75,
      )
      .fromTo(q('.counts'), { autoAlpha: 0, x: -18 }, { autoAlpha: 1, x: 0, duration: 0.6 }, 2.7)
      .fromTo(q('.dust'), { opacity: 0 }, { opacity: 1, duration: 1, ease: 'none' }, 3.5);

    // 숫자가 0에서 굴러 올라가 '140여', '4만여'로 끝난다
    qa('.num').forEach((n, i) => {
      const to = Number(n.dataset.to);
      const o = { v: 0 };
      const show = () => (n.textContent = o.v >= to ? n.dataset.end : Math.floor(o.v).toLocaleString('en-US'));
      t.fromTo(o, { v: 0 }, { v: to, duration: 1.7, ease: 'power2.out', onUpdate: show }, 2.65 + i * 0.15);
    });
    return t;
  },
  ambient(el, gsap) {
    el.querySelectorAll('.flow').forEach((p, i) =>
      gsap.fromTo(p, { strokeDashoffset: 0 }, { strokeDashoffset: -0.16, duration: 5 + i * 0.8, ease: 'none', repeat: -1 }),
    );
    el.querySelectorAll('.mote').forEach((m, i) =>
      gsap.fromTo(
        m,
        { y: -7, x: 0 },
        { y: 7, x: i % 2 ? 4 : -4, duration: 2.6 + (i % 5) * 0.45, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: (i % 7) * 0.3 },
      ),
    );
    gsap.fromTo(
      el.querySelector('.halo-core'),
      { scale: 0.95, transformOrigin: '50% 50%' },
      { scale: 1.06, duration: 3.4, ease: 'sine.inOut', repeat: -1, yoyo: true },
    );
  },
};
