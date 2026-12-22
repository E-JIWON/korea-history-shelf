import raw from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { wipeUp } from '@/engine/transitions.js';

// 태극기(72×48). 괘는 가운데에서 22만큼 떨어진 네 귀. 1 = 이어진 막대, 0 = 끊어진 막대
const GUA = [
  [-56.31, [1, 1, 1]], // 건: 왼쪽 위
  [56.31, [0, 1, 0]], // 감: 오른쪽 위
  [-123.69, [1, 0, 1]], // 리: 왼쪽 아래
  [123.69, [0, 0, 0]], // 곤: 오른쪽 아래
];
const HALF = {
  red: 'M0-12A6 6 0 0 0 0 0A6 6 0 0 1 0 12A12 12 0 0 0 0-12Z',
  blue: 'M0-12A6 6 0 0 0 0 0A6 6 0 0 1 0 12A12 12 0 0 1 0-12Z',
};
/** 괘 하나를 선 좌표로. r 가운데에서 떨어진 거리, w 막대 굵기 */
const gua = ([turn, bars], r, w) => {
  const c = Math.cos((turn * Math.PI) / 180);
  const n = Math.sin((turn * Math.PI) / 180);
  const at = (x, y) => `${(x * c - y * n).toFixed(1)} ${(x * n + y * c).toFixed(1)}`;
  return bars
    .flatMap((bar, i) => (bar ? [[-6, 6]] : [[-6, -0.7], [0.7, 6]]).map(([p, q]) => `M${at(p, (i - 1) * w * 1.5 - r)}L${at(q, (i - 1) * w * 1.5 - r)}`))
    .join('');
};
/** 태극기 한 장. turn 태극 기울기, size 태극 크기, r·w 괘 자리와 굵기. parts는 체험 카드용(테두리와 괘 넷을 따로 움직인다) */
const flag = ({ turn = -56.31, size = 1, r = 22, w = 2, four = GUA } = {}, parts = false) => {
  const g = four.map((f) => gua(f, r, w));
  return `<svg class="tg" viewBox="-36 -24 72 48"><g transform="rotate(${turn}) scale(${size})"><path class="red" d="${HALF.red}" /><path class="blue" d="${HALF.blue}" />${parts ? '<path class="line" d="M0-12A12 12 0 0 1 0 12A12 12 0 0 1 0-12A6 6 0 0 0 0 0A6 6 0 0 1 0 12" />' : ''}</g><g class="gua" style="stroke-width:${w}">${(parts ? g : [g.join('')]).map((d) => `<path d="${d}" />`).join('')}</g></svg>`;
};
// 군중이 손수 만든 태극기: 태극 크기·기울기, 괘 굵기, 천 모양(ar)이 저마다 다르다. 괘 자리와 빨강이 위인 것은 지킨다
const KINDS = [
  {},
  { turn: -104, size: 1.32, w: 1.5 },
  { turn: -30, size: 0.72, w: 2.6, r: 20 },
  { turn: -80, size: 1.15, w: 2.9, r: 23, ar: 1.24 },
  { turn: -45, size: 0.9, w: 1.3, r: 23, ar: 1.78 },
];
// 체험에서 만드는 태극기. 둘째는 건과 곤이 뒤바뀌었다(바로 옆 결과 글이 까닭을 말한다)
const MADE = [KINDS[1], { ...KINDS[3], four: GUA.map(([t], i) => [t, GUA[[3, 1, 2, 0][i]][1]]) }, KINDS[2]];
const cloth = (k) => `<span class="hf-c" style="--ar:${k.ar || 1.5}">${flag(k)}</span>`;
// 군중 그림(1493×454)에서 치켜든 손 자리 [x, y, 크기]. 막대 끝에 태극기를 단다
const HANDS = [[108, 40, 1.1], [262, 50, 0.95], [380, 58, 0.8], [477, 74, 0.72], [557, 48, 0.85], [640, 58, 1.1], [833, 58, 0.85], [930, 40, 0.8], [1077, 28, 0.95], [1197, 80, 1.05], [1303, 58, 0.85], [1385, 52, 0.8]];
const held = (x, y, k, i, cls = '') =>
  `<span class="hf ${cls}" style="left:${(x / 14.93).toFixed(2)}%;top:${(y / 4.54).toFixed(2)}%;--k:${k}"><i class="hf-in"><b></b>${cloth(KINDS[(i * 2) % KINDS.length])}</i></span>`;

/** 장면 11 · 광복 (1940~1945). 주인공은 가운데 깃대의 태극기: 어긋나게 찍혀 있던 색판이 1945년 8월에 딱 맞고, 거기서 색이 온 화면으로 번진다. */
export default {
  id: 'liberation',
  title: '광복',
  html: raw
    .replace('<!--flag-->', flag())
    .replace('<!--flags-->', HANDS.map((h, i) => held(...h, i)).join('') + held(740, 236, 1.2, 0, 'mine')),
  enter: wipeUp,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => [...el.querySelectorAll(s)];
    const [cause, head, army, war, escape, plan, fall, joy, free, fruit, memo, s38, hook] = [
      '.cause', '.head', '.c-army', '.c-war', '.c-escape', '.c-plan', '.c-fall', '.c-joy', '.c-free', '.c-fruit', '.memo', '.c-38', '.hook',
    ].map(q);
    const later = { immediateRender: false };
    const show = (s, d = 0.5) => gsap.fromTo(qa(s), { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', ...later });
    const drop = (s, d = 0.5) => gsap.fromTo(qa(s), { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', ...later });
    // 점선은 가림 길(mask)을 그어서 드러낸다
    const draw = (s, d) => gsap.fromTo(q(s), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: d, ease: 'sine.inOut', ...later });

    // 학도병 행렬: 진행도 하나로 여섯 사람의 자리를 정한다
    const route = q('.t-walk');
    const len = route.getTotalLength();
    const men = qa('.mr');
    const walk = (p) =>
      men.forEach((m, i) => {
        const d = p * (len + 30) - i * 34;
        const pt = route.getPointAtLength(Math.min(len, Math.max(0, d)));
        m.setAttribute('transform', `translate(${pt.x} ${pt.y}) scale(1.7)`);
        m.style.opacity = Math.min(1, Math.max(0, Math.min(d, len - d + 12) / 14));
      });
    const prog = { p: 0 };
    walk(0);

    const t = story(gsap, [
      // 1. 빈 깃대가 선 충칭으로, 상하이에서 떠난 점선이 구불구불 이어진다
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .fromTo(document.documentElement, { '--grain': 0.13 }, { '--grain': 0.13, duration: 0.01, ...later }, 0)
            .fromTo(qa('.sky, .pole-b, .korea, .village, .crowd, .book, .night, .dusk, .army, .flag, .p-xi, .india, .men, .next, .corners, .shut, .decl'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }, 0)
            .fromTo(qa('.m-move, .m-walk, .m-plan'), { strokeDashoffset: 1 }, { strokeDashoffset: 1, duration: 0.01 }, 0)
            .fromTo(q('.map'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, 0)
            .fromTo(q('.p-sh'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, 0.1)
            .add(draw('.m-move', 1.5), 0.3)
            .fromTo(q('.p-cq'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, 1.6),
      },
      // 2. 태극기가 깃대를 오른다. 빨강·파랑·먹이 서로 어긋나 찍혀 있다 · 광복군
      {
        say: army,
        act: () =>
          gsap
            .timeline()
            .add(show('.flag', 0.2), 0)
            .fromTo(q('.flag'), { yPercent: 135 }, { yPercent: 0, duration: 1.4, ease: 'power2.out' }, 0)
            .fromTo(q('.army'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', ...later }, 0.3)
            .add(printIn(gsap, qa('.army > .plate'), { from: 'left', duration: 0.9, gap: 0.1 }), 0.3),
      },
      // 3. 충칭에서 전쟁 선언문이 펼쳐지고 도장이 찍힌 뒤, 서쪽 인도로 화살표가 가고 거기서 한 일이 뜬다
      {
        say: war,
        off: [army],
        act: () =>
          gsap
            .timeline()
            .add(show('.decl', 0.05), 0)
            .fromTo(q('.decl'), { scaleY: 0.08 }, { scaleY: 1, transformOrigin: '50% 0%', duration: 0.5, ease: 'power2.out' }, 0)
            .fromTo(q('.stamp'), { autoAlpha: 0, scale: 1.9 }, { autoAlpha: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.25, ease: 'power3.in' }, 0.5)
            .add(show('.india', 0.3), 1)
            .fromTo(qa('.horn, .docs'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out', stagger: 0.2 }, 1.15),
      },
      // 4. 먼 길을 걸어 충칭으로 오는 사람들 · 학도병
      {
        say: escape,
        off: [war],
        act: () =>
          gsap
            .timeline()
            .add(drop('.india, .decl, .t-move, .p-sh', 0.4), 0)
            .add(show('.men', 0.1), 0.2)
            .add(draw('.m-walk', 1.7), 0.2)
            .fromTo(prog, { p: 0 }, { p: 1, duration: 1.7, ease: 'sine.inOut', onUpdate: () => walk(prog.p) }, 0.2),
      },
      // 5. 시안에서 한반도로 가던 점선이 닿기 전에 멈춘다 · 훈련
      {
        say: plan,
        off: [escape],
        act: () => gsap.timeline().add(drop('.men, .t-walk', 0.4), 0).add(show('.p-xi', 0.3), 0.2).add(draw('.m-plan', 1.3), 0.4),
      },
      // 6. 가장 어두운 때. 깃발도 바람을 잃고 늘어진다 · 1945년 8월(폭발은 그리지 않는다)
      {
        say: fall,
        off: [plan, cause],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.night'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.3, ease: 'none', ...later }, 0)
            .fromTo(q('.droop'), { scaleX: 1, skewY: 0 }, { scaleX: 0.5, skewY: 24, duration: 1.2, ease: 'power1.inOut' }, 0),
      },
      // 7. 어긋났던 색판이 딱 맞물리고, 태극기에서 온 화면으로 색이 번진다 · 광복
      {
        say: head,
        off: [fall],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.droop'), { scaleX: 0.5, skewY: 24 }, { scaleX: 1, skewY: 0, duration: 0.8, ease: 'back.out(1.5)', ...later }, 0)
            .fromTo(q('.night'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4, ease: 'none', ...later }, 0)
            .fromTo(q('.flag .red'), { x: 1.3, y: 1.9 }, { x: 0, y: 0, duration: 0.5, ease: 'power3.inOut' }, 0)
            .fromTo(q('.flag .blue'), { x: -1.3, y: -1.9 }, { x: 0, y: 0, duration: 0.5, ease: 'power3.inOut' }, 0)
            .fromTo(q('.flag .gua'), { x: 1.5, y: 1.4 }, { x: 0, y: 0, duration: 0.5, ease: 'power3.inOut' }, 0)
            .fromTo(q('.cloth'), { filter: 'saturate(0.35) brightness(0.86)' }, { filter: 'saturate(1) brightness(1)', duration: 0.4, ease: 'none' }, 0.3)
            .add(show('.sky, .pole-b', 0.01), 0.35)
            .fromTo(q('.sky'), { clipPath: 'circle(0% at 50% 28%)' }, { clipPath: 'circle(120% at 50% 28%)', duration: 0.9, ease: 'power1.inOut' }, 0.35)
            .add(drop('.map, .army', 0.5), 0.5)
            .fromTo(q('.flag'), { scale: 1 }, { scale: 1.12, duration: 0.8, ease: 'power2.out', ...later }, 1)
            .fromTo(document.documentElement, { '--grain': 0.13 }, { '--grain': 0.02, duration: 1, ease: 'none', ...later }, 0.35),
      },
      // 8. 흰옷 입은 사람들이 차오르고, 저마다 다른 태극기가 솟는다 · 만세
      {
        say: joy,
        act: () =>
          gsap
            .timeline()
            .add(show('.crowd', 0.1), 0)
            .fromTo(q('.crowd'), { yPercent: 100 }, { yPercent: 0, duration: 1.1, ease: 'power3.out' }, 0)
            .fromTo(qa('.hf:not(.mine)'), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.5)', stagger: { each: 0.06, from: 'center' } }, 0.6),
      },
      //    체험 카드(태극기 만들기). 눌러 볼 수 있게 스크롤을 조금 더 머문다
      { say: q('.play'), off: [joy], act: () => gsap.timeline().to({}, { duration: 1.8 }) },
      //    감옥 문이 열리고 흰옷 입은 사람들이 걸어 나온다
      {
        say: free,
        off: [q('.play')],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.door'), { '--open': 1 }, { '--open': 0.2, duration: 0.6, ease: 'power2.inOut' }, 0.6)
            .fromTo(qa('.who'), { x: (i) => [187, 137, 91][i], autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8, ease: 'power1.out', stagger: 0.15 }, 0.95),
      },
      // 9. 표지의 마을이 이번에는 어긋남 없이 제 색으로 떠오른다 · 광복의 뜻
      {
        say: fruit,
        off: [free],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.crowd'), { yPercent: 0 }, { yPercent: 112, duration: 0.8, ease: 'power2.in', ...later }, 0)
            .add(drop('.crowd', 0.1), 0.8)
            .add(show('.village', 0.01), 0.5)
            .add(printIn(gsap, qa('.village .plate'), { from: 'left', duration: 1.1, gap: 0.12 }), 0.5),
      },
      // 10. 저녁빛이 내리고, 김구가 쓴 책이 펼쳐진다
      {
        say: memo,
        off: [fruit],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.dusk'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: 'none', ...later }, 0)
            .fromTo(q('.book'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', ...later }, 0.2),
      },
      // 11. 마을이 내려간 자리에 한반도가 나타나고, 허리에 곧은 선이 그어진다
      {
        say: s38,
        off: [memo],
        act: () =>
          gsap
            .timeline()
            .add(drop('.village, .book', 0.6), 0)
            .fromTo(q('.flag'), { scale: 1.12 }, { scale: 1, duration: 0.6, ease: 'power2.inOut', ...later }, 0)
            .add(show('.korea', 0.01), 0.5)
            .add(printIn(gsap, qa('.korea > .plate'), { from: 'top', duration: 0.9, gap: 0.1 }), 0.5)
            .fromTo(q('.k38'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 1.3)
            .fromTo(qa('.k38-t, .kn, .ks'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: 'none', stagger: 0.2 }, 1.9),
      },
      // 12. 그림이 사진첩의 한 장으로 물러나고, 다음 권 책등이 보인다
      {
        say: hook,
        off: [s38],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.page'), { clipPath: 'inset(0px 0px 0px 0px)' }, { clipPath: 'inset(40px 22px 46px 22px)', duration: 1.1, ease: 'power2.inOut' }, 0)
            .add(show('.corners', 0.3), 0.9)
            .fromTo(q('.next'), { autoAlpha: 0, x: 60 }, { autoAlpha: 1, x: 0, duration: 0.7, ease: 'power3.out', ...later }, 0.7)
            .to({}, { duration: 0.6 }),
      },
      // 13. 표지에서 열었던 사진첩이 덮인다. 다음 권 책등만 남는다
      {
        off: [head, hook],
        act: () =>
          gsap
            .timeline()
            .add(show('.shut', 0.01), 0.25)
            .fromTo(q('.shut'), { rotationY: -96 }, { rotationY: 0, transformPerspective: 2200, transformOrigin: '0% 50%', duration: 1.1, ease: 'power2.inOut' }, 0.25)
            .to({}, { duration: 0.6 }),
      },
    ]);
    // 어둠이 짙을수록 바람이 잦아든다: 깃발 흔들림(ambient)이 가장 어두운 박자에 멎었다가 광복에 되살아난다
    const night = q('.night');
    t.eventCallback('onUpdate', () => el.sway?.forEach((w) => w.timeScale(1 - gsap.getProperty(night, 'opacity'))));
    return t;
  },
  ambient(el, gsap) {
    const loop = { repeat: -1, yoyo: true, ease: 'sine.inOut' };
    el.sway = [
      gsap.fromTo(el.querySelector('.cloth'), { skewY: -1.6, scaleX: 1 }, { skewY: 2.2, scaleX: 0.965, duration: 1.5, transformOrigin: '0% 50%', ...loop }),
      gsap.fromTo(el.querySelector('.fold'), { xPercent: -30 }, { xPercent: 30, duration: 2.1, ...loop }),
    ];
    el.querySelectorAll('.hf-in').forEach((n, i) => gsap.fromTo(n, { rotation: -7 }, { rotation: 7, duration: 0.75 + (i % 5) * 0.08, delay: (i % 7) * 0.1, transformOrigin: '0% 100%', ...loop }));
    el.querySelectorAll('.mr-b').forEach((n, i) => gsap.fromTo(n, { y: 0 }, { y: -1.6, duration: 0.3, delay: i * 0.09, ...loop }));
  },
  // 체험: 흰 천을 세 번 눌러 태극기 한 장을 만든다(태극 → 색 → 괘). 다 되면 앞줄 아이의 손에 같은 태극기가 들린다
  interact(el, gsap) {
    const btn = el.querySelector('.flag-btn');
    const label = btn.querySelector('.flag-label');
    const mini = btn.querySelector('.mini');
    const mine = el.querySelector('.mine');
    const out = el.querySelector('.flag-n');
    const LABELS = ['태극 그리기', '빨강 파랑 칠하기', '네 귀에 괘 놓기', '하나 더 만들기'];
    const SAYS = [
      out.textContent,
      '동그란 태극을 그렸어요',
      '태극에 색을 칠했어요',
      '<span class="ph">그때는 태극기 모양을</span> <span class="ph">정확히 아는 사람이 드물어,</span> <span class="ph">저마다 조금씩 다른</span> <span class="ph">태극기를 들고 나왔다.</span>',
    ];
    const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    let n = 0;
    let count = 0;
    let tw;
    const part = (s) => [...mini.querySelectorAll(s)];
    const lay = () => {
      mini.innerHTML = flag(MADE[count % MADE.length], true);
      gsap.set(part('.line, .red, .blue, .gua path'), { autoAlpha: 0 });
    };
    lay();
    gsap.set(mine, { autoAlpha: 0 });
    btn.addEventListener('pointerdown', () => {
      gsap.killTweensOf(btn);
      gsap.set(btn, { clearProps: '--press' });
    });
    btn.addEventListener('click', () => {
      navigator.vibrate?.(12);
      if (!calm()) gsap.fromTo(btn, { '--press': 1 }, { '--press': 0, duration: 0.22, ease: 'power2.out', overwrite: true, clearProps: '--press' });
      tw?.progress(1); // 빨리 눌러도 앞 단계가 빠지지 않게 먼저 끝낸다
      if (n === 3) {
        n = 0;
        count += 1;
        lay();
      } else {
        n += 1;
        const now = part(['.line', '.red, .blue', '.gua path'][n - 1]);
        tw = gsap.fromTo(now, { autoAlpha: 0 }, { autoAlpha: 1, duration: calm() ? 0 : 0.28, ease: 'none', stagger: calm() ? 0 : 0.12 });
        if (n === 3) {
          mine.querySelector('.hf-c').outerHTML = cloth(MADE[count % MADE.length]);
          gsap.fromTo(mine, { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: calm() ? 0 : 0.6, ease: 'back.out(1.6)', overwrite: true });
        }
      }
      label.textContent = LABELS[n];
      out.innerHTML = SAYS[n];
    });
  },
};
