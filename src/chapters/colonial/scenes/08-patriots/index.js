import html from './scene.html?raw';
import './scene.css';
import { textBeats } from '@/engine/beats.js';
import { iris } from '@/engine/transitions.js';

const at = (o) => ({ svgOrigin: o });
const O = at('0 0');

/** 장면 8 · 한인애국단 의거 (1932) */
export default {
  id: 'patriots',
  title: '한인애국단 의거',
  html,
  // 오른쪽 시계 가운데에서 열린다
  enter: (tl, el, prev, gsap) => iris(tl, el, prev, gsap, { x: '72%', y: '50%' }),
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const r = (d) => (i, n) => Number(n.dataset.r) + d;
    const t = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // 바탕과 먼 층: 시계 뒤 놋쇠빛이 차오르고, 톱니바퀴가 스크롤에 맞물려 돌며 천천히 떠오른다
    t.fromTo(q('.bg'), { opacity: 0.4 }, { opacity: 1, duration: 1.4, ease: 'none' }, 0)
      .fromTo(q('.gears'), { yPercent: 7 }, { yPercent: 0, duration: 4.6, ease: 'sine.inOut' }, 0)
      .fromTo(
        qa('.gear'),
        { rotation: (i, n) => Number(n.dataset.spin), ...O },
        { rotation: 0, ...O, duration: 4.6, ease: 'sine.inOut' },
        0,
      )
      // 큰 시계: 판이 돌며 자리 잡고, 눈금이 12시부터 한 바퀴 그려지고, 점이 차례로 찍힌다
      .fromTo(q('.face'), { rotation: -14, scale: 0.92, ...O }, { rotation: 0, scale: 1, ...O, duration: 1.6, ease: 'expo.out' }, 0)
      .fromTo(q('.sweep'), { strokeDashoffset: 1445.13 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 0.15)
      .fromTo(
        qa('.hd'),
        { scale: 0, transformOrigin: '50% 50%' },
        { scale: 1, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)', stagger: 0.07 },
        0.5,
      )
      .fromTo(q('.engrave'), { autoAlpha: 0 }, { autoAlpha: 0.72, duration: 0.8, ease: 'none' }, 1)
      // 시곗바늘이 스크롤을 따라 돈다
      .fromTo(q('.hand-m'), { rotation: -1080, ...O }, { rotation: 0, ...O, duration: 4.6, ease: 'sine.inOut' }, 0)
      .fromTo(q('.hand-h'), { rotation: -90, ...O }, { rotation: 0, ...O, duration: 4.6, ease: 'sine.inOut' }, 0)
      .add(textBeats(gsap, el), 0.3)
      // 1932. 1. 8 東京
      .fromTo(q('.c1'), { autoAlpha: 0, y: 40, rotate: r(-12) }, { autoAlpha: 1, y: 0, rotate: r(0), duration: 0.6, ease: 'back.out(1.6)' }, 0.9)
      // 회중시계 두 개가 올라오고
      .fromTo(q('.watches'), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1 }, 1)
      // 호를 그리며 서로 자리를 바꾼다(금빛은 앞으로 커지며 위로, 은빛은 작아지며 아래로)
      .fromTo(q('.swap'), { rotation: 180, ...at('-55 275') }, { rotation: 0, ...at('-55 275'), duration: 1.2, ease: 'power3.inOut' }, 1.9)
      .fromTo(q('.w-gold'), { rotation: -180, ...at('-250 230') }, { rotation: 0, ...at('-250 230'), duration: 1.2, ease: 'power3.inOut' }, 1.9)
      .fromTo(q('.w-silver'), { rotation: -180, ...at('140 320') }, { rotation: 0, ...at('140 320'), duration: 1.2, ease: 'power3.inOut' }, 1.9)
      .fromTo(q('.w-gold .w-body'), { scale: 1, ...O }, { scale: 1.14, ...O, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.9)
      .fromTo(q('.w-silver .w-body'), { scale: 1, ...O }, { scale: 0.9, ...O, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 1.9)
      // 1932. 4. 29 上海 虹口公園
      .fromTo(q('.c2'), { autoAlpha: 0, y: 40, rotate: r(10) }, { autoAlpha: 1, y: 0, rotate: r(0), duration: 0.6, ease: 'back.out(1.6)' }, 2.9)
      // 의거의 순간은 그리지 않고 빛으로만: 시계 뒤에서 흰 고리가 퍼지고, 화면이 잠깐 밝아진다
      .fromTo(qa('.ring'), { scale: 0.8, ...O }, { scale: 2.6, ...O, duration: 1.3, ease: 'power2.out', stagger: 0.12 }, 3.35)
      .fromTo(
        qa('.ring'),
        { opacity: 0 },
        { opacity: 0.9, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1, repeatDelay: 0.2, stagger: 0.12 },
        3.35,
      )
      .fromTo(q('.rim-glow'), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1, repeatDelay: 0.3 }, 3.35)
      .fromTo(q('.flash'), { opacity: 0 }, { opacity: 0.85, duration: 0.28, ease: 'power2.out', yoyo: true, repeat: 1, repeatDelay: 0.12 }, 3.4)
      // 빛이 지나간 자리에 은은한 놋쇠빛 여운과 떠도는 먼지가 남는다
      .fromTo(q('.halo'), { opacity: 0, scale: 0.6, ...O }, { opacity: 0.6, scale: 1, ...O, duration: 1.1, ease: 'expo.out' }, 3.5)
      .fromTo(q('.motes'), { autoAlpha: 0.2, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.4, ease: 'power2.out' }, 3.2);
    return t;
  },
  ambient(el, gsap) {
    // 회중시계 초침이 한 칸씩 계속 돈다
    el.querySelectorAll('.sec').forEach((s, i) => {
      const a = i ? 20 : 130;
      gsap.fromTo(s, { rotation: a, ...O }, { rotation: a + 360, ...O, duration: 60, ease: 'steps(60)', repeat: -1 });
    });
    // 먼지가 천천히 떠다닌다
    el.querySelectorAll('.mote').forEach((m, i) => {
      gsap.fromTo(
        m,
        { x: 0, y: 0 },
        { x: i % 2 ? 7 : -7, y: -16 - (i % 5) * 6, duration: 3 + (i % 4) * 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: (i % 6) * 0.4 },
      );
    });
  },
};
