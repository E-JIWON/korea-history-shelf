import html from './scene.html?raw';
import './scene.css';
import { textBeats } from '@/engine/beats.js';
import { wipeUp } from '@/engine/transitions.js';

/** 장면 10 · 한국광복군 (1940) */
export default {
  id: 'kwangbok',
  title: '한국광복군',
  html,
  enter: wipeUp,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const t = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // 徐州 → 重慶: 길 머리의 점, 뒤따르는 행군 줄, 리 수 카운터를 하나의 진행도(p)로 묶는다
    const route = q('.route');
    const len = route.getTotalLength();
    const walker = q('.walker');
    const men = [...qa('.mr')];
    const num = q('.li-n');
    const point = (d) => route.getPointAtLength(Math.min(len, Math.max(0, d)));
    const walk = (p) => {
      const h = point(p * len);
      walker.setAttribute('transform', `translate(${h.x} ${h.y})`);
      men.forEach((m, i) => {
        const d = p * len - 28 - i * 19;
        const pt = point(d);
        m.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
        m.style.opacity = String(Math.min(1, Math.max(0, d / 18)));
      });
      num.textContent = (Math.round(p * 600) * 10).toLocaleString('en-US');
    };
    const prog = { p: 0 };
    walk(0);

    t.fromTo(document.documentElement, { '--grain': 0.2 }, { '--grain': 0.12, duration: 2.6, ease: 'none', immediateRender: false }, 0)
      // 새벽빛이 동쪽(오른쪽 위)에서 조금씩 든다: 별이 지고 지도가 밝아진다
      .fromTo(q('.dawn'), { opacity: 0 }, { opacity: 1, duration: 4.6, ease: 'none' }, 0)
      .fromTo(q('.stars'), { opacity: 0.9 }, { opacity: 0, duration: 2.6, ease: 'none' }, 0.2)
      .fromTo(q('.shade'), { opacity: 1 }, { opacity: 0, duration: 3.4, ease: 'none' }, 0.1)
      .fromTo(q('.ridge-far'), { yPercent: 14 }, { yPercent: 0, duration: 2, ease: 'power2.out' }, 0)
      .fromTo(q('.ridge-near'), { yPercent: 32 }, { yPercent: 0, duration: 1.7, ease: 'power2.out' }, 0)
      .fromTo(q('.sheet'), { y: 80, rotation: 2.4, scale: 0.95 }, { y: 0, rotation: -1.2, scale: 1, duration: 1.4 }, 0)
      .add(textBeats(gsap, el), 0.3)
      // 강줄기가 그려지고 두 도시가 찍힌다
      .fromTo(qa('.river'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', stagger: 0.14 }, 0.35)
      .fromTo(qa('.pin'), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(2)', stagger: 0.3, transformOrigin: '50% 50%' }, 0.7)
      .fromTo(qa('.cname'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.3 }, 0.8)
      // 6천 리: 점선 길이 서쪽으로 그려지며 행군 줄이 따라간다
      .fromTo(q('.route-mask'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.9, ease: 'sine.inOut' }, 1.05)
      .fromTo(prog, { p: 0 }, { p: 1, duration: 1.9, ease: 'sine.inOut', onUpdate: () => walk(prog.p) }, 1.05)
      .fromTo(walker, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: 'none' }, 1.05)
      .fromTo(walker, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3, ease: 'none', immediateRender: false }, 2.95)
      .fromTo(q('.li'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.45 }, 1.15)
      // 重慶에 깃대가 서고 태극기가 올라간다
      .fromTo(q('.pole'), { scaleY: 0 }, { scaleY: 1, duration: 0.5, transformOrigin: '50% 100%' }, 2.6)
      .fromTo(q('.flag-rise'), { y: 88, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.05, ease: 'power2.out' }, 2.85)
      .fromTo(q('.seal'), { scale: 1.8, autoAlpha: 0, rotation: 9 }, { scale: 1, autoAlpha: 1, rotation: 0, duration: 0.38, ease: 'power4.in', transformOrigin: '50% 50%' }, 3.1)
      // 국내 진공 작전: 重慶에서 한반도로 굵은 점선 화살표
      .fromTo(q('.arrow-mask'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.15, ease: 'power2.inOut' }, 3.3)
      .fromTo(q('.arrow-lbl'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: 'none' }, 3.75)
      .fromTo(q('.ah'), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'back.out(2)', transformOrigin: '100% 50%' }, 4.35)
      .fromTo(q('.target'), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.6)', transformOrigin: '50% 50%' }, 4.4);
    return t;
  },
  ambient(el, gsap) {
    const loop = { repeat: -1, yoyo: true, ease: 'sine.inOut' };
    gsap.fromTo(el.querySelector('.kb-cloth'), { skewY: -3, scaleX: 1 }, { skewY: 4, scaleX: 0.93, duration: 0.9, transformOrigin: '0% 50%', ...loop });
    el.querySelectorAll('.mr-b').forEach((m, i) => gsap.fromTo(m, { y: 0 }, { y: -1.6, duration: 0.3, delay: i * 0.09, ...loop }));
    gsap.fromTo(el.querySelector('.wk-ring'), { scale: 0.7, opacity: 0.9 }, { scale: 1.7, opacity: 0, duration: 1.2, ease: 'power2.out', repeat: -1, transformOrigin: '50% 50%' });
    gsap.fromTo(el.querySelector('.tg-ring'), { scale: 0.8, opacity: 0.9 }, { scale: 2, opacity: 0, duration: 1.6, ease: 'power2.out', repeat: -1, transformOrigin: '50% 50%' });
    el.querySelectorAll('.motes i').forEach((m, i) =>
      gsap.fromTo(m, { x: 0, y: 0, opacity: 0.15 }, { x: i % 2 ? 12 : -12, y: -36 - (i % 4) * 12, opacity: 0.8, duration: 3 + (i % 5) * 0.7, delay: i * 0.37, ...loop }),
    );
  },
};
