// 다음 장면이 들어오는 방법들. 모두 (tl, el, prev, gsap) 형태이고, 길이는 약 1단위.
// 규칙: 들어오는 장면(el)은 전환이 시작될 때 완전히 가려져 있어야 한다 → 항상 fromTo로 시작 상태를 못 박는다.
// 전환이 끝나면 엔진이 이전 장면(prev)을 숨긴다.

const IN = 'power2.inOut';

/** 서서히 겹쳐 보이기 */
export function fade(tl, el) {
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, ease: 'none' });
}

/** 사진첩 한 장을 넘기듯: 왼쪽 모서리를 축으로 넘어오고, 앞 장은 그늘진다 */
export function pageTurn(tl, el, prev) {
  tl.fromTo(
    el,
    { rotateY: 90, transformOrigin: '0% 50%', autoAlpha: 0, filter: 'brightness(0.55)' },
    { rotateY: 0, autoAlpha: 1, filter: 'brightness(1)', duration: 1.15, ease: IN },
  );
  // 시작값을 박아 둔다: filter 'none'에서 바로 트윈하면 GSAP가 brightness(0)부터 시작해 앞 장이 확 꺼진다
  if (prev) tl.fromTo(prev, { filter: 'brightness(1)' }, { filter: 'brightness(0.4)', duration: 1.15, ease: IN, immediateRender: false }, '<');
}

/** 무성영화의 아이리스: 동그란 구멍이 열리며 다음 장면이 보인다 */
export function iris(tl, el, prev, gsap, { x = '50%', y = '50%' } = {}) {
  tl.fromTo(
    el,
    { clipPath: `circle(0% at ${x} ${y})`, autoAlpha: 1 },
    { clipPath: `circle(150% at ${x} ${y})`, duration: 1.15, ease: IN },
  );
}

/** 아래에서 위로 덮기 */
export function wipeUp(tl, el) {
  tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)', autoAlpha: 1 }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut' });
}

/** 오른쪽에서 왼쪽으로 덮기 */
export function wipeLeft(tl, el) {
  tl.fromTo(el, { clipPath: 'inset(0% 0% 0% 100%)', autoAlpha: 1 }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut' });
}

/** 가운데에서 양옆으로 열기 */
export function split(tl, el) {
  tl.fromTo(el, { clipPath: 'inset(0% 50% 0% 50%)', autoAlpha: 1 }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: IN });
}

/** 신문 한 장이 미끄러져 들어오듯: 아래에서 살짝 기울어진 채 올라와 자리를 잡는다 */
export function slideSheet(tl, el, prev) {
  tl.fromTo(el, { yPercent: 118, rotate: -4, autoAlpha: 1 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: 'power3.out' });
  if (prev) tl.fromTo(prev, { yPercent: 0, filter: 'brightness(1)' }, { yPercent: -12, filter: 'brightness(0.5)', duration: 1.1, ease: 'power3.out', immediateRender: false }, '<');
}

/** 필름이 타들어가듯: 하얗게 번쩍였다가 다음 장면이 맺힌다 */
export function filmBurn(tl, el) {
  tl.fromTo(
    el,
    { autoAlpha: 0, filter: 'brightness(2.6) contrast(0.6) blur(8px)' },
    { autoAlpha: 1, filter: 'brightness(1) contrast(1) blur(0px)', duration: 1.1, ease: 'power2.out' },
  );
}
