// 장면 글 상자(.txt)의 공통 읽기 순서.
// 계기 문장이 먹 번지듯 채워지고 → 장면 이름과 연도가 떠오르며 연도가 굴러 올라가고 → 사건 → 풀이 → 숨은 이야기.

/**
 * .cause 문장을 단어 단위 <span class="w">로 나눈다. 여러 번 불러도 한 번만 나눈다.
 * 글자 노드만 나눠서 뜻 덩어리(<span class="ph">) 같은 안쪽 구조는 그대로 둔다.
 */
export function prepWords(scene) {
  scene.querySelectorAll('.txt .cause').forEach((c) => {
    if (c.dataset.split) return;
    c.dataset.split = '1';
    const walk = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walk.nextNode()) texts.push(walk.currentNode);
    texts.forEach((t) => {
      const frag = document.createDocumentFragment();
      t.textContent.split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (!w.trim()) return frag.append(w);
        const span = document.createElement('span');
        span.className = 'w';
        span.textContent = w;
        frag.append(span);
      });
      t.replaceWith(frag);
    });
  });
}

/**
 * 목판 찍기: 판 층이 롤러가 지나가듯 차례로 드러난다. 별색판을 먼저, 먹판을 뒤에 넘긴다(실제 인쇄 순서).
 * `t.add(printIn(gsap, [spot, ink], { from: 'top' }), 0)`
 */
export function printIn(gsap, plates, { from = 'left', duration = 0.7, gap = 0.12, ease = 'power2.out' } = {}) {
  const start = {
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
    top: 'inset(0% 0% 100% 0%)',
  }[from];
  return gsap.fromTo(plates, { clipPath: start }, { clipPath: 'inset(0% 0% 0% 0%)', duration, ease, stagger: gap });
}

/** 글 조각을 읽는 데 줄 스크롤 길이(단위). 한글 약 45자 ≈ 1단위, 짧아도 0.6단위, 길어도 2단위 머문다. */
export const readTime = (node) => Math.min(2, Math.max(0.6, 0.35 + node.textContent.replace(/\s+/g, '').length / 45));

/**
 * 문장 하나 = 그림 동작 하나. 박자마다 그림 동작과 그 동작을 설명하는 글 조각을 같은 시점에 띄운다.
 * 박자 길이는 글 읽을 시간과 그림 동작 길이 중 긴 쪽이다(다음 박자는 그 뒤에 시작).
 *
 * steps: [{ say?: 노드, act?: () => 트윈|타임라인, off?: 노드[](감출 앞 글) }]
 * 들어오는 글은 fromTo로, 나가는 글은 immediateRender:false로 걸어서 스크롤을 거꾸로 올려도 정확히 되감긴다.
 */
export function story(gsap, steps) {
  const t = gsap.timeline();
  let at = 0;
  steps.forEach((s) => {
    const act = s.act?.();
    if (act) t.add(act, at);
    (s.off || []).forEach((n) =>
      t.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3, ease: 'power1.inOut', immediateRender: false }, at),
    );
    // 그림 동작이 있으면 그림이 먼저 눈을 끌게 조금 늦게, 감출 글이 있으면 그 글이 다 빠진 뒤에 띄운다(두 글이 포개지지 않게)
    const lag = Math.max(act ? 0.15 : 0, s.off?.length ? 0.3 : 0);
    if (s.say) t.fromTo(s.say, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, at + lag);
    at += Math.max(s.say ? readTime(s.say) : 0, act ? act.duration() * 0.85 : 0);
  });
  // 마지막 박자의 읽을 시간까지 타임라인 길이에 넣는다
  if (t.duration() < at) t.to({}, { duration: at - t.duration() });
  return t;
}

/**
 * 글 상자 읽기 순서를 담은 하위 타임라인을 돌려준다. 길이는 약 3단위.
 * 장면의 play()에서 `tl.add(textBeats(gsap, el), 0.3)`처럼 원하는 위치에 끼워 넣는다.
 */
export function textBeats(gsap, el) {
  const q = (s) => el.querySelector(`.txt ${s}`);
  const t = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // 상자형 글 상자는 빈 상자가 먼저 떠 있지 않도록 배경이 글과 함께 차오른다
  const box = el.querySelector('.txt.boxed');
  if (box) {
    const bg = getComputedStyle(box).backgroundColor;
    const clear = bg.replace(/rgba?\(([^,]+),([^,]+),([^,)]+)(?:,[^)]+)?\)/, 'rgba($1,$2,$3,0)');
    t.fromTo(box, { backgroundColor: clear, boxShadow: '0 30px 60px rgba(0,0,0,0)' }, { backgroundColor: bg, boxShadow: '0 30px 60px rgba(0,0,0,0.28)', duration: 0.6, ease: 'power2.out' }, 0);
  }

  const words = el.querySelectorAll('.txt .cause .w');
  if (words.length) {
    t.fromTo(words, { opacity: 0.12 }, { opacity: 1, duration: 0.9, ease: 'none', stagger: { amount: 0.8 } }, 0);
  }

  const label = q('.sc-label');
  const yr = q('.yr');
  const heads = [label, yr].filter(Boolean);
  if (heads.length) {
    t.fromTo(heads, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08 }, '>-0.15');
  }

  const n = q('.yr-n');
  if (n) {
    const to = Number(n.dataset.to);
    const from = Number(n.dataset.from || to);
    const o = { v: from };
    t.fromTo(
      o,
      { v: from },
      { v: to, duration: 0.75, ease: 'power2.out', onUpdate: () => (n.textContent = Math.round(o.v)) },
      '<',
    );
  }

  ['.event', '.exp', '.memo', '.extra'].forEach((s, i) => {
    const node = q(s);
    if (node) t.fromTo(node, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45 }, i === 0 ? '>-0.2' : '>-0.1');
  });

  return t;
}
