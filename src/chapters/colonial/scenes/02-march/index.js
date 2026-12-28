import html from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { filmBurn } from '@/engine/transitions.js';

/** 장면 3 · 3·1운동 (1919): 색이 돌아오는 첫 순간, 그리고 그 뒤의 문화통치(겉과 속). 문장 하나 = 그림 동작 하나.
 *  앞 절반은 선언서와 손 물결, 뒤 절반은 같은 자리에 신문이 펼쳐지고 군중이 내려간 바닥에 논·철길·부두 띠가 깔린다. */
export default {
  id: 'march',
  title: '3·1운동',
  html,
  enter: filmBurn,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);
    const [cause, head, spread, suppress, head2, culture, police, rice, memo, hook, card] = [
      '.cause', '.head', '.c-spread', '.c-suppress', '.head2', '.c-culture', '.c-police', '.c-rice', '.memo', '.hook', '.play',
    ].map(q);
    // 쾅 찍기: 크게 떠 있다가 기울어진 채 내려앉는다
    const slam = (n, from = 2.4) =>
      gsap.fromTo(n, { scale: from, autoAlpha: 0, rotate: (i, s) => Number(s.dataset.r || 0) - 20 }, { scale: 1, autoAlpha: 1, rotate: (i, s) => Number(s.dataset.r || 0), duration: 0.3, ease: 'power4.in', stagger: 0.3 });
    // 군중이 가라앉는 박자(먼 층 시차가 이 박자 앞에서 끝나야 같은 yPercent를 두 트윈이 다투지 않는다)
    let sink;

    const t = story(gsap, [
      // 1. 세피아 염색지 위에 먹판 군중만 찍힌다(흰옷은 아직 어둠에 묻혀 있다) · 계기 문장
      {
        say: cause,
        act: () => printIn(gsap, [q('.far .ink'), q('.near .ink')], { from: 'left', duration: 1, gap: 0.2 }),
      },
      // 2. 종이가 새 한지로 밝아지며 흰옷이 드러나고, 회색판이 찍히고, 선언서가 펼쳐지며 글자가 먹처럼 번진다 · 연도·사건
      {
        say: head,
        off: [cause],
        act: () =>
          gsap
            .timeline()
            // 장면 전체의 --paper를 바꿔야 바탕과 군중 속 채움판이 같이 밝아진다
            .fromTo(el, { '--paper': '#3a2e22' }, { '--paper': '#efe6d2', duration: 1, ease: 'power1.inOut' }, 0)
            .fromTo(document.documentElement, { '--grain': 0.13 }, { '--grain': 0.04, duration: 1, ease: 'none', immediateRender: false }, 0)
            .fromTo(q('.bloom'), { autoAlpha: 0, scale: 0.55 }, { autoAlpha: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, 0.1)
            .add(printIn(gsap, [q('.far .spot'), q('.near .spot')], { from: 'left', duration: 0.8, gap: 0.15 }), 0.2)
            .fromTo(q('.decl'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(-10% -10% -10% -10%)', duration: 0.8, ease: 'power3.inOut' }, 0.4)
            .fromTo(q('.decl-title'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power2.inOut' }, 0.6)
            .fromTo(
              qa('.decl .ch'),
              { autoAlpha: 0, scale: 1.5, filter: 'blur(6px)' },
              { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 0.4, ease: 'power2.out', stagger: 0.035 },
              0.75,
            )
            .fromTo(q('.date'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 1.8),
      },
      // 3. 깃대 쥔 손이 물결처럼 솟고 태극기가 펴지고, 빨강판 萬歲가 찍히고, 판이 거의 맞는다 · 번져 간 운동 문장
      {
        say: spread,
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.near'), { yPercent: 14 }, { yPercent: 0, duration: 1.2, ease: 'power2.out' }, 0)
            // 가운데 줄은 앞줄 머리 사이로 비치므로 솟으면서 나타난다
            .fromTo(qa('.row.mid .u'), { yPercent: 105, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out', stagger: 0.07 }, 0.1)
            .fromTo(qa('.row.mid .cl'), { scaleX: 0.12, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.5, ease: 'back.out(1.8)', stagger: 0.07 }, 0.6)
            .fromTo(qa('.row.front .u'), { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.14 }, 0.7)
            .fromTo(qa('.row.front .cl'), { scaleX: 0.12, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.6, ease: 'back.out(1.6)', stagger: 0.14 }, 1)
            .add(printIn(gsap, [q('.manse')], { from: 'top', duration: 0.9 }), 0.8)
            .fromTo(el, { '--mis': 3 }, { '--mis': 1, duration: 0.9, ease: 'power2.inOut' }, 0.8),
      },
      // 4. 체험 카드(만세 부르기). 번진 쪽지와 함께 떠 있고, 눌러 볼 수 있게 스크롤을 조금 더 머문다
      { say: card, act: () => gsap.timeline().to({}, { duration: 2.2 }) },
      // 5. 숨은 이야기(유관순). 그림은 만세가 번진 그대로 두고, 카드는 여기서 빠진다
      { say: memo, off: [spread, card] },
      // 6. 총칼로 진압: 판이 탁 어긋나고 장면이 어두워지며, 높이 들었던 앞줄 태극기가 천천히 내려간다(가운데 줄은 남는다) · 진압 문장
      {
        say: suppress,
        off: [memo],
        act: () =>
          gsap
            .timeline()
            .fromTo(el, { '--mis': 1 }, { '--mis': 5, duration: 0.25, ease: 'power4.out', immediateRender: false }, 0)
            .fromTo(q('.shade'), { opacity: 0 }, { opacity: 0.35, duration: 0.8, ease: 'power1.inOut', immediateRender: false }, 0)
            .fromTo(qa('.row.front .u'), { yPercent: 0 }, { yPercent: 110, duration: 1.8, ease: 'sine.inOut', stagger: 0.2, immediateRender: false }, 0.2),
      },
      // 7. 첫 제목(1919)이 빠지고 같은 자리에 둘째 제목이 뜬다. 판이 2px로 돌아오고 막이 조금 걷히고, 萬歲가 바래고
      //    손 물결이 가라앉고, 선언서·날짜 쪽지가 위로 걷힌다 · 1920년대 문화통치
      {
        say: head2,
        off: [suppress, head],
        act: () =>
          gsap
            .timeline()
            .fromTo(el, { '--mis': 5 }, { '--mis': 2, duration: 0.5, ease: 'power2.inOut', immediateRender: false }, 0)
            .fromTo(q('.shade'), { opacity: 0.35 }, { opacity: 0.15, duration: 0.5, ease: 'none', immediateRender: false }, 0)
            .fromTo(q('.manse'), { opacity: 1 }, { opacity: 0.5, duration: 0.7, ease: 'none' }, 0)
            .fromTo(qa('.row'), { yPercent: 0, autoAlpha: 1 }, { yPercent: 40, autoAlpha: 0, duration: 0.7, ease: 'power2.in', stagger: 0.1 }, 0)
            .fromTo(q('.decl'), { yPercent: 0, autoAlpha: 1 }, { yPercent: -10, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 0.1)
            .fromTo(q('.date'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3, ease: 'power1.in', immediateRender: false }, 0.1),
      },
      // 7-2. 선언서가 있던 자리에 신문 한 면이 오른쪽부터 펼쳐져 제호·머리기사·기사 단이 찍힌다 · 보통 경찰과 한글 신문
      {
        say: culture,
        act: () =>
          gsap
            .timeline()
            // 그림자(filter)가 잘리지 않게 바깥으로 넉넉히 연 inset까지 편다
            .fromTo(q('.news'), { clipPath: 'inset(-10% -10% -10% 110%)' }, { clipPath: 'inset(-10% -10% -10% -10%)', duration: 0.8, ease: 'power3.inOut' }, 0)
            .fromTo(q('.mast'), { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power4.in' }, 0.55)
            .fromTo(q('.rule'), { scaleX: 0, transformOrigin: '100% 50%' }, { scaleX: 1, duration: 0.5, ease: 'power2.out' }, 0.75)
            .fromTo(qa('.hl, .tier'), { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power2.inOut', stagger: 0.2 }, 0.85),
      },
      // 8. 앞줄 군중이 내려가고 그 자리에 논·철길·부두 띠가 찍히고 앞바다에 배가 뜬다. 흰옷 마을 사람들 옆으로 경찰이 늘어서고,
      //    마을 사람 조각이 둘째·셋째 사이에서 찢겨 작은 조각이 경찰 쪽으로 기운다. 이어서 신문 기사 위로 검은 막대가 덮이고
      //    빨강 삭제 도장이 찍힌다(萬歲의 빨강이 삭제의 빨강으로) · 경찰을 늘리고 갈라놓고 기사를 지운 문장
      //    (찢긴 조각의 끝 모습은 CSS의 transform이라 x는 0으로 못 박고 xPercent·회전만 움직인다)
      {
        say: police,
        off: [culture],
        act: () =>
          (sink = gsap
            .timeline()
            .fromTo(qa('.near, .far'), { yPercent: 0 }, { yPercent: 35, duration: 0.7, ease: 'power2.in', immediateRender: false }, 0)
            .fromTo(qa('.near, .far'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.45, ease: 'none' }, 0.25)
            .add(printIn(gsap, qa('.band .plate'), { from: 'left', duration: 0.8, gap: 0.05 }), 0.3)
            .fromTo(q('.ship'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, 0.8)
            .fromTo(q('.crowd'), { autoAlpha: 0, yPercent: 8 }, { autoAlpha: 1, yPercent: 0, duration: 0.45, ease: 'power2.out' }, 0.8)
            .fromTo(qa('.cop'), { autoAlpha: 0, yPercent: 14 }, { autoAlpha: 1, yPercent: 0, duration: 0.4, ease: 'back.out(1.6)', stagger: 0.1 }, 0.95)
            .fromTo(qa('.half'), { y: 0 }, { y: -3, duration: 0.08, ease: 'power1.out', yoyo: true, repeat: 3 }, 1.75)
            .fromTo(q('.half.l'), { x: 0, xPercent: 0, rotation: 0 }, { x: 0, xPercent: -11, rotation: -4, duration: 0.8, ease: 'power3.out' }, 2)
            .fromTo(q('.half.r'), { x: 0, xPercent: 0, rotation: 0 }, { x: 0, xPercent: 2.5, rotation: 1.2, duration: 0.8, ease: 'power3.out' }, 2)
            .fromTo(qa('.ban'), { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 0.22, ease: 'power4.in', stagger: 0.25 }, 2.6)
            .add(slam(qa('.stamp')), 3.2)
            // 도장까지 다 찍힌 뒤에 쪽지가 빠지게 조금 머문다
            .to({}, { duration: 1 })),
      },
      // 9. 쌀가마 열차가 왼쪽에서 부두로 들어오고, 산미증식계획 표가 찍히고, 배가 바다로 나간다 · 쌀이 빠져나간 문장
      {
        say: rice,
        off: [police],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.train'), { xPercent: -250 }, { xPercent: 0, duration: 1.8, ease: 'power2.inOut' }, 0)
            .fromTo(q('.rice'), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power4.in' }, 0.9)
            .fromTo(q('.ship'), { xPercent: -45 }, { xPercent: 0, duration: 1.1, ease: 'power2.in' }, 1.2),
      },
      // 10. 다시 1919년 봄: 막과 신문·열차·배·사람 줄이 걷히고 논과 바다는 옅게 물러난다. 바랬던 萬歲가 다시 진해지며 울림이 번져 나간다
      //     · 독립운동의 중심을 만들자는 목소리(다음 장면 임시정부로)
      {
        say: hook,
        off: [rice, head2],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.shade'), { opacity: 0.15 }, { opacity: 0, duration: 0.6, ease: 'none', immediateRender: false }, 0)
            .fromTo(qa('.news, .train, .rice, .ship, .folk'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.6, ease: 'none', immediateRender: false }, 0)
            .fromTo(q('.band'), { opacity: 1 }, { opacity: 0.3, duration: 0.9, ease: 'none', immediateRender: false }, 0)
            .fromTo(q('.manse'), { opacity: 0.5 }, { opacity: 1, duration: 0.9, ease: 'power1.inOut', immediateRender: false }, 0.4)
            .fromTo(qa('.ring'), { autoAlpha: 0, scale: 0.25 }, { autoAlpha: 1, scale: 1.7, duration: 1, ease: 'power2.out', stagger: 0.4 }, 0.6)
            .fromTo(qa('.ring i'), { opacity: 1 }, { opacity: 0, duration: 1, ease: 'power2.in', stagger: 0.4 }, 0.6),
      },
    ]);

    // 시차: 먼 층 군중이 가라앉기 전까지 아주 조금씩 올라온다
    t.fromTo(q('.far'), { yPercent: 4 }, { yPercent: 0, duration: sink.startTime(), ease: 'sine.out' }, 0);
    return t;
  },
  // 체험: 만세 부르기. 누를 때마다 손 물결이 솟고 화면이 함성에 떨린다
  interact(el, gsap) {
    const btn = el.querySelector('.cheer-btn');
    const seal = btn.querySelector('.seal');
    const out = el.querySelector('.cheer-n');
    const art = el.querySelector('.art');
    const rows = el.querySelectorAll('.row');
    const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lines = ['만세!', '만세! 만세!', '대한 독립 만세!'];
    let n = 0;
    // 앞 누름의 트윈이 도는 중에 다시 누르면 인라인 값이 CSS :active(눌림)를 이기므로, 누르는 순간 걷어 낸다
    btn.addEventListener('pointerdown', () => {
      gsap.killTweensOf([btn, seal]);
      gsap.set(btn, { clearProps: '--press' });
      gsap.set(seal, { clearProps: 'transform,transition' });
    });
    btn.addEventListener('click', () => {
      n += 1;
      out.textContent =
        n < 3 ? `${lines[n - 1]}  ·  ${n}번` : `대한 독립 만세!  ·  ${n}번 — 이 함성은 도시에서 농촌으로, 해외로 번져 갔다.`;
      navigator.vibrate?.(18);
      if (calm()) return;
      // 도장이 종이에 쾅 찍히는 손맛(끝나면 CSS의 기울기·눌림으로 돌려준다)
      // (CSS transition이 트윈을 따라가며 늦추지 않게 트윈하는 동안만 끈다)
      // (연타·키 반복 때 앞 트윈의 clearProps가 transition:none을 먼저 지우지 않게 overwrite로 앞 트윈을 끝낸다)
      gsap.fromTo(seal, { scale: 1.14, transition: 'none' }, { scale: 1, duration: 0.22, ease: 'power4.in', overwrite: true, clearProps: 'transform,transition' });
      // 종이 판이 내려앉았다 올라온다(:active는 키보드·터치에서 잘 안 걸려서 손을 뗀 뒤 한 번 더 보여 준다)
      gsap.fromTo(btn, { '--press': 1 }, { '--press': 0, duration: 0.22, ease: 'power2.out', overwrite: true, clearProps: '--press' });
      gsap.fromTo(rows, { y: 0 }, { y: -28, duration: 0.17, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.07, overwrite: 'auto' });
      gsap.fromTo(art, { x: 0 }, { x: 3, duration: 0.05, yoyo: true, repeat: 3, ease: 'none', clearProps: 'x' });
      const ring = document.createElement('i');
      ring.className = 'cheer-ring';
      art.appendChild(ring);
      gsap.fromTo(ring, { scale: 0.3, opacity: 0.85 }, { scale: 2.3, opacity: 0, duration: 0.95, ease: 'power2.out', onComplete: () => ring.remove() });
    });
  },
  ambient(el, gsap) {
    const r = gsap.utils.random;
    // 태극기 천이 펄럭이고, 손이 아주 조금 오르내린다
    el.querySelectorAll('.fl').forEach((f) =>
      gsap.fromTo(
        f,
        { skewY: -3, scaleX: 1, transformOrigin: '0% 50%' },
        { skewY: 4, scaleX: 0.9, duration: r(0.8, 1.3), ease: 'sine.inOut', repeat: -1, yoyo: true, delay: r(0, 1) },
      ),
    );
    el.querySelectorAll('.sw').forEach((s) =>
      gsap.fromTo(s, { y: 0 }, { y: -7, duration: r(1.4, 2.4), ease: 'sine.inOut', repeat: -1, yoyo: true, delay: r(0, 1.5) }),
    );
    // 배가 물결에 흔들린다(안쪽 상자만, 자리는 play가 정한다)
    gsap.fromTo(el.querySelector('.ship .bob'), { y: -1.5, rotate: -0.6, transformOrigin: '50% 100%' }, { y: 1.5, rotate: 0.6, duration: 1.9, ease: 'sine.inOut', repeat: -1, yoyo: true });
  },
};
