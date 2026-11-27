import html from './scene.html?raw';
import './scene.css';
import { textBeats } from '@/engine/beats.js';
import { fade } from '@/engine/transitions.js';

/** 장면 9 · 민족말살통치 (1937) — 가장 어두운 장면. 움직임은 느리고 조용하게. */
export default {
  id: 'erasure',
  title: '민족말살통치',
  html,
  enter: fade,
  hold: 1.1,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const t = gsap.timeline({ defaults: { ease: 'power2.out' } });

    // 필름 질감이 짙어지고, 창살 달빛이 비켜 가며 흐려지고, 가장자리에서 어둠이 번져 온다
    t.fromTo(document.documentElement, { '--grain': 0.13 }, { '--grain': 0.2, duration: 2.6, ease: 'none', immediateRender: false }, 0)
      .fromTo(q('.window'), { xPercent: -14, opacity: 1 }, { xPercent: 0, opacity: 0.4, duration: 4.4, ease: 'sine.inOut' }, 0)
      .fromTo(q('.shade'), { opacity: 0 }, { opacity: 1, duration: 3.6, ease: 'none' }, 0.6)
      .fromTo(q('.ash'), { y: -30 }, { y: 0, duration: 4.6, ease: 'sine.inOut' }, 0)
      // 책상 위에 원고지, 이름표, 신문 사진이 조용히 놓인다
      .fromTo(q('.paper'), { y: 26, rotate: -1.2 }, { y: 0, rotate: 0, duration: 1.6 }, 0)
      .fromTo(q('.nametag'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.6)
      .fromTo(q('.clip'), { autoAlpha: 0, y: -24, rotate: -4 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 1.2 }, 0.9)
      .fromTo(q('.inkstone'), { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, duration: 1.2 }, 1.1)
      .add(textBeats(gsap, el), 0.3);

    // 먹이 칸을 하나씩 덮는다. 순서는 무작위(만들 때 한 번 섞여 되감아도 같다)
    t.fromTo(
      qa('.c:not(.k) b'),
      { autoAlpha: 0, scale: 0.35 },
      { autoAlpha: 1, scale: 1, duration: 0.55, stagger: { amount: 2.4, from: 'random' } },
      0.6,
    ).fromTo(qa('.c.k b'), { autoAlpha: 0, scale: 0.35 }, { autoAlpha: 1, scale: 1, duration: 0.55, stagger: 0.45 }, 1.3);

    // 이름 위로 빨간 줄이 그어지고, 이름 글자만 흐려진다(창씨개명). 빨간 줄은 또렷하게 남는다
    t.fromTo(q('.strike'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 2)
      .fromTo(q('.nt-txt'), { opacity: 1 }, { opacity: 0.5, duration: 0.8, ease: 'none' }, 2.5)
      // 사진 속 가슴의 작은 원이 붓질로 지워진다(1936 일장기 말소)
      .fromTo(q('.smear'), { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.8, ease: 'power2.inOut' }, 2.8)
      .fromTo(q('.mark'), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: 'none' }, 3)
      // 끝내 말·글·얼만 은은하게 빛이 남는다
      .fromTo(qa('.c em'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'sine.inOut', stagger: 0.18 }, 3.6);
    return t;
  },
  ambient(el, gsap) {
    // 남은 글자의 빛이 숨 쉬듯 일렁인다
    el.querySelectorAll('.c em u').forEach((u, i) => {
      gsap.fromTo(u, { opacity: 0.6 }, { opacity: 1, duration: 2.4 + i * 0.5, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });
    // 재가 천천히 떠다닌다
    el.querySelectorAll('.ash circle').forEach((c, i) => {
      gsap.fromTo(
        c,
        { x: 0, y: 0 },
        { x: i % 2 ? 8 : -8, y: 24 + (i % 4) * 10, duration: 5 + (i % 5), ease: 'sine.inOut', yoyo: true, repeat: -1, delay: (i % 7) * 0.5 },
      );
    });
    // 벼루의 먹물이 아주 조금 일렁이고, 달빛이 가늘게 떨린다
    gsap.fromTo(el.querySelector('.ripple'), { scale: 0.9, transformOrigin: '50% 50%' }, { scale: 1.08, transformOrigin: '50% 50%', duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.fromTo(el.querySelector('.window-in'), { opacity: 0.85 }, { opacity: 1, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  },
};
