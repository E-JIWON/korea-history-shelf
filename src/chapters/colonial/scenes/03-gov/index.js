import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { slideSheet } from '@/engine/transitions.js';
import { Draggable } from 'gsap/Draggable';

const SAIL = 1.6; // 항로가 그어지고 배가 건너는 시간
const BOAT_END = 0.93; // 배는 上海 표시 바로 앞에서 멈춘다(scene.html의 배 기본 위치와 같다)

/** 장면 3 · 대한민국 임시정부 (1919. 4. 11.). 문장 하나 = 그림 동작 하나. */
export default {
  id: 'gov',
  title: '대한민국 임시정부',
  html,
  enter: slideSheet,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, meet, name, equal, memo, net, unite, hook] = ['.cause', '.head', '.c-meet', '.c-name', '.c-equal', '.memo', '.c-net', '.c-unite', '.hook'].map(q);
    // 지도 위 표시의 고리가 한 번 울린다(박자 안에서만: 그 전에는 원래 크기)
    const ping = (sel) => gsap.fromTo(q(sel), { scale: 2.4, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.6, ease: 'power2.out', immediateRender: false });

    // 배는 점선 항로를 따라간다: 진행도 p를 길이로 바꿔 위치와 기울기를 정한다
    const trail = q('.trail');
    const boat = q('.boat');
    const len = trail.getTotalLength();
    const sail = { p: 0 };
    const place = () => {
      const l = sail.p * len * BOAT_END;
      const a = trail.getPointAtLength(l);
      const b = trail.getPointAtLength(l + 3);
      const tilt = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      boat.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${(tilt * 0.35).toFixed(1)})`);
    };

    const t = story(gsap, [
      // 1. 저녁 골목 판화가 찍히고, 경성(오른쪽 위)에서 상하이(왼쪽 아래)로 점선이 그어지며 배가 서해를 건넌다 · 계기 문장
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .fromTo(document.documentElement, { '--grain': 0.04 }, { '--grain': 0.1, duration: 2, ease: 'none', immediateRender: false }, 0)
            .add(printIn(gsap, qa('.alley .plate'), { from: 'top', duration: 0.9, gap: 0.15 }), 0)
            .fromTo(q('.pin.ks'), { autoAlpha: 0, scale: 0, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 0.3)
            .fromTo(q('.lbl.ks'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.4)
            .fromTo(qa('.waves path'), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.9, ease: 'sine.out', stagger: 0.12 }, 0.5)
            .fromTo(q('.route .draw'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: SAIL, ease: 'power1.inOut' }, 0.55)
            .fromTo(boat, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: 'none' }, 0.55)
            .fromTo(sail, { p: 0 }, { p: 1, duration: SAIL, ease: 'power1.inOut', onUpdate: place }, 0.55)
            .fromTo(q('.pin.sh'), { autoAlpha: 0, scale: 0, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.55, ease: 'back.out(2.2)' }, 0.4 + SAIL)
            .fromTo(q('.lbl.sh'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.5 + SAIL),
      },
      // 2. 석고문이 서고 문 옆 등롱이 켜진다 · 연도·사건
      {
        say: head,
        off: [cause],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.gate'), { autoAlpha: 0, yPercent: 6 }, { autoAlpha: 1, yPercent: 0, duration: 0.9, ease: 'power2.out' }, 0)
            .fromTo(qa('.gate .lamp'), { autoAlpha: 0, yPercent: -25 }, { autoAlpha: 1, yPercent: 0, duration: 0.6, ease: 'power3.out', stagger: 0.12 }, 0.4),
      },
      // 3. 검은 문 두 짝이 안쪽으로 열리며 등불 방에 모인 사람들이 보인다 · 프랑스 조계에서 29명이 임시의정원을 꾸린 문장
      {
        say: meet,
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.door.l'), { rotationY: 0 }, { rotationY: 74, duration: 1.1, ease: 'power2.inOut' }, 0)
            .fromTo(q('.door.r'), { rotationY: 0 }, { rotationY: -74, duration: 1.1, ease: 'power2.inOut' }, 0.05)
            .fromTo(q('.spill'), { autoAlpha: 0, scaleY: 0.3 }, { autoAlpha: 1, scaleY: 1, duration: 1.1, ease: 'power2.out' }, 0.3),
      },
      // 4. 임시헌장 종이가 미끄러져 들어오고, 제목이 드러나고, 제1조가 활자로 한 자씩 찍힌다 · 대한민국·민주공화제 문장
      {
        say: name,
        off: [meet],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.doc'), { autoAlpha: 0, xPercent: -30, rotation: -10 }, { autoAlpha: 1, xPercent: 0, rotation: -3, duration: 0.9, ease: 'power3.out' }, 0)
            .fromTo(q('.doc-title'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power2.inOut' }, 0.4)
            .fromTo(q('.doc-rule'), { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.4, ease: 'power2.out' }, 0.7)
            .fromTo(qa('.doc-line.a1 .k'), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.14, ease: 'power4.in', stagger: 0.06 }, 0.85),
      },
      // 5. 제3조가 찍히고, 나머지 줄과 날짜가 채워진다 · 평등 문장
      //    (앞 박자의 제1조 끝 글자가 다 찍힌 뒤에 시작하게 0.3 늦춘다. 박자는 act의 85%에서 다음으로 넘어간다)
      {
        say: equal,
        off: [name],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.doc-line.a3 .k'), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.14, ease: 'power4.in', stagger: 0.06 }, 0.3)
            .fromTo(qa('.doc .bar'), { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.4, ease: 'power2.out', stagger: 0.1 }, 1)
            .fromTo(q('.doc-date'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' }, 1.3),
      },
      // 5-2. 헌장 종이 위에 숨은 이야기(지금 헌법이 잇는 법통)
      { say: memo, off: [equal] },
      // 6. 항로의 금빛 점이 上海에서 京城 쪽으로 흐르고 京城 표시가 울린다 · 연통제·교통국 문장
      //    (점 간격 9.01의 네 배만큼 밀어서 끝 모습이 처음과 같다. 실제 연락길은 만주를 거쳤으니 그림은 상징이다)
      {
        say: net,
        off: [memo],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.trail'), { strokeDashoffset: 0 }, { strokeDashoffset: 36.04, duration: 1.2, ease: 'none', immediateRender: false }, 0)
            .add(ping('.pin.ks .ring'), 0.9),
      },
      // 7. 앞쪽 등롱이 내려와 켜지고 上海 표시가 울린다. 숨은 이야기가 빠진 왼쪽 자리에 체험 카드(세 정부를 하나로)가 뜬다 · 9월 통합 문장
      {
        say: unite,
        off: [net],
        act: () =>
          gsap
            .timeline()
            .fromTo(qa('.lamp.fg'), { autoAlpha: 0, yPercent: -120 }, { autoAlpha: 1, yPercent: 0, duration: 1.1, ease: 'back.out(1.4)', stagger: 0.2 }, 0)
            .fromTo(qa('.lamp.fg .glow'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'none', stagger: 0.15 }, 0.6)
            .add(ping('.pin.sh .ring'), 0.2)
            .fromTo(q('.play'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.5),
      },
      // 8. 문이 조금 닫히고 골목이 어두워진다 · 3·1운동에 놀란 일본이 통치를 바꾼다(다음 장면 문화통치로)
      {
        say: hook,
        off: [unite],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.door.l'), { rotationY: 74 }, { rotationY: 40, duration: 0.9, ease: 'power2.inOut', immediateRender: false }, 0)
            .fromTo(q('.door.r'), { rotationY: -74 }, { rotationY: -40, duration: 0.9, ease: 'power2.inOut', immediateRender: false }, 0)
            .fromTo(q('.shade'), { opacity: 0 }, { opacity: 0.3, duration: 0.9, ease: 'none' }, 0),
      },
    ]);

    // 시차: 골목은 장면 내내 느리게 내려앉는다
    t.fromTo(q('.alley'), { yPercent: 4 }, { yPercent: 0, duration: t.duration(), ease: 'sine.out' }, 0);
    return t;
  },
  // 체험: 세 정부를 하나로. 서울·연해주 도장을 끌어(또는 눌러) 상하이 칸에 놓으면 그 정부가 통합에 내놓은 것이 글로 나오고,
  // 둘 다 모이면 '대한민국 임시정부' 큰 도장과 날짜가 쾅 찍히며 지도 위 上海 표시가 울리고 등롱이 환해진다
  interact(el, gsap) {
    gsap.registerPlugin(Draggable);
    const board = el.querySelector('.unite-board');
    const out = el.querySelector('.unite-n');
    const slot = board.querySelector('.slot');
    const cols = board.querySelectorAll('.col');
    const toks = [...board.querySelectorAll('.tok')]; // 서울, 연해주
    const uni = board.querySelector('.uni');
    const hint = board.querySelector('.unite-hint');
    const reset = board.querySelector('.unite-reset');
    const gather = el.querySelector('.route .gather');
    const glows = el.querySelectorAll('.lamp .glow');
    const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const START = out.textContent;
    // 도장마다 통합에 내놓은 것(한국민족문화대백과 대한국민의회·대한민국임시정부 항목)
    const GIVE = [
      '서울의 한성정부는 국내에서 선포된 정부라, 통합 정부는 그 각료 명단을 이어받았다.',
      '연해주의 대한국민의회는 상하이 쪽과 합치기로 하고 해산을 결의했다.',
    ];
    const DONE = '1919년 9월, 세 정부가 외교에 유리한 상하이의 대한민국 임시정부 하나로 합쳐졌다.';
    const arrived = [];
    let dragged = false;

    // 지도 위 上海 표시에서 고리가 퍼진다(ambient의 .pulse와 다른 원이라 서로 건드리지 않는다)
    const ring = (s) =>
      gsap.fromTo(gather, { scale: 1, opacity: 0.9, transformOrigin: '50% 50%' }, { scale: s, opacity: 0, duration: 0.9, ease: 'power2.out', overwrite: true });

    // 도장이 상하이 칸 가운데(먼저 온 것 위에 조금 비켜)로 가는 x·y
    const target = (tok, k) => {
      const a = tok.getBoundingClientRect();
      const b = slot.getBoundingClientRect();
      return {
        x: gsap.getProperty(tok, 'x') + b.left + b.width / 2 - (a.left + a.width / 2) + (k ? -4 : 5),
        y: gsap.getProperty(tok, 'y') + b.top + b.height / 2 - (a.top + a.height / 2) + (k ? 3 : -3),
      };
    };

    const finish = () => {
      board.classList.add('is-done');
      out.textContent = DONE;
      hint.hidden = true;
      reset.hidden = false;
      // 마지막 도장 버튼이 꺼지며 초점을 잃으므로 '처음부터 다시'로 옮긴다
      reset.focus({ preventScroll: true });
      if (calm()) {
        gsap.set([...toks, slot.firstElementChild], { autoAlpha: 0 });
        return gsap.set(uni, { autoAlpha: 1, scale: 1 });
      }
      gsap
        .timeline()
        .to(toks, { autoAlpha: 0, scale: 0.7, duration: 0.2, ease: 'power2.in' }, 0.25)
        .to(slot.firstElementChild, { autoAlpha: 0, duration: 0.2 }, 0.25)
        .fromTo(uni, { autoAlpha: 0, scale: 1.8, rotation: -8 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.3, ease: 'power4.in' }, 0.3)
        .fromTo(board, { x: 0 }, { x: 3, duration: 0.05, yoyo: true, repeat: 3, ease: 'none', clearProps: 'x' }, 0.6)
        .call(ring, [4], 0.6)
        // (마스터 타임라인의 등롱 빛 autoAlpha 트윈은 다른 속성이라 'auto'로 겹치는 scale만 정리한다)
        .fromTo(glows, { scale: 1 }, { scale: 1.45, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1, overwrite: 'auto' }, 0.6);
    };

    const send = (i) => {
      if (arrived.includes(i)) return;
      const tok = toks[i];
      const k = arrived.length;
      arrived.push(i);
      tok.disabled = true;
      Draggable.get(tok)?.disable();
      cols[i + 1].classList.add('is-gone');
      tok.style.zIndex = 3 + k; // 나중에 온 도장이 위
      out.textContent = GIVE[i];
      navigator.vibrate?.(14);
      const to = target(tok, k);
      const land = () => (arrived.length === 2 ? finish() : undefined);
      if (calm()) {
        gsap.set(tok, { ...to, rotation: k ? 6 : -7 });
        return land();
      }
      gsap
        .timeline({ onComplete: land })
        .to(tok, { ...to, rotation: k ? 6 : -7, duration: 0.32, ease: 'power3.in' })
        // 상하이 칸 도장이 쾅 받아 준다
        .fromTo(slot, { scale: 1 }, { scale: 0.9, duration: 0.08, yoyo: true, repeat: 1, ease: 'power2.out' })
        .call(ring, [2.2]);
    };

    toks.forEach((tok, i) => {
      Draggable.create(tok, {
        type: 'x,y',
        bounds: board,
        dragClickables: true,
        zIndexBoost: false,
        onPress() {
          gsap.killTweensOf(tok);
          tok.style.zIndex = 6;
        },
        onDragStart() {
          dragged = true;
          tok.classList.add('is-dragging');
        },
        // 끄는 방향으로 도장이 살짝 기운다
        onDrag() {
          gsap.to(tok, { rotation: gsap.utils.clamp(-14, 14, this.deltaX * 2), duration: 0.2, overwrite: 'auto' });
        },
        onRelease() {
          tok.classList.remove('is-dragging');
          if (!this.isDragging && !dragged) return;
          if (this.hitTest(slot, '25%')) send(i);
          else {
            tok.style.zIndex = '';
            gsap.to(tok, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: 'back.out(2)' });
          }
          // 끈 뒤 따라오는 click은 무시한다(아래 click 처리)
          setTimeout(() => (dragged = false), 0);
        },
      });
      // 누르기·Enter·Space: 바로 날아간다
      tok.addEventListener('click', () => {
        if (!dragged) send(i);
      });
    });

    reset.addEventListener('click', () => {
      arrived.length = 0;
      board.classList.remove('is-done');
      cols.forEach((c) => c.classList.remove('is-gone'));
      gsap.killTweensOf([...toks, uni, slot, slot.firstElementChild]);
      gsap.set(uni, { autoAlpha: 0 });
      gsap.set(slot.firstElementChild, { autoAlpha: 1 });
      toks.forEach((tok) => {
        tok.disabled = false;
        tok.style.zIndex = '';
        Draggable.get(tok)?.enable();
        if (calm()) gsap.set(tok, { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1 });
        else gsap.to(tok, { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 0.45, ease: 'power3.out' });
      });
      out.textContent = START;
      reset.hidden = true;
      hint.hidden = false;
      toks[0].focus();
    });
  },
  ambient(el, gsap) {
    const r = gsap.utils.random;
    // 등롱이 위아래로 흔들린다(몸통만, 자리는 그대로)
    el.querySelectorAll('.lamp .bob').forEach((b) =>
      gsap.fromTo(
        b,
        { y: -3, rotation: -2, transformOrigin: '50% 0%' },
        { y: 3, rotation: 2, duration: r(1.5, 2.3), ease: 'sine.inOut', repeat: -1, yoyo: true, delay: r(0, 1.2) },
      ),
    );
    // 上海 표시의 잔물결, 배 굴뚝의 연기
    gsap.fromTo(
      el.querySelector('.pin.sh .pulse'),
      { scale: 1, opacity: 0.7, transformOrigin: '50% 50%' },
      { scale: 2.6, opacity: 0, duration: 2, ease: 'power1.out', repeat: -1 },
    );
    gsap.fromTo(
      el.querySelectorAll('.boat .puff'),
      { y: 0, scale: 0.7, opacity: 0.6, transformOrigin: '50% 50%' },
      { y: -10, scale: 1.5, opacity: 0, duration: 2.2, ease: 'sine.out', stagger: { each: 1.1, repeat: -1 } },
    );
  },
};
