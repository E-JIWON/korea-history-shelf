import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prepWords } from './beats.js';
import { fade } from './transitions.js';

gsap.registerPlugin(ScrollTrigger);
// GSAP은 px 값을 정수로 반올림한다. pathLength="1"인 선은 0과 1 두 값만 남아 그려지지 않고 툭 나타나므로 끈다
gsap.defaults({ autoRound: false });

/**
 * 한 권(장)을 고정 무대로 올린다.
 * 장면마다 [들어오기(enter) → 장면 연출(play) → 읽을 시간(hold)]을 하나의 마스터 타임라인에 이어 붙이고,
 * 스크롤 진행도에 그 타임라인을 묶는다(scrub). 타임라인 1단위 = 화면 높이 × unit 만큼의 스크롤.
 *
 * 넓은 화면 + 움직임 허용: 무대 고정(is-pinned).
 * 좁은 화면 또는 움직임 줄이기: 장면을 차례로 쌓아 최종 상태로 보여준다(is-flat).
 */
export function mountChapter(root, scenes, { unit = 0.6, onScene } = {}) {
  const wrap = root.querySelector('.stage-wrap');
  const stage = root.querySelector('.stage');
  stage.innerHTML = scenes.map((s) => s.html).join('\n');
  const els = [...stage.children];
  els.forEach((el, i) => {
    el.style.zIndex = String(i + 1);
    prepWords(el);
  });

  // 체험(눌러 보기, 끌어 보기)은 스크롤과 따로 움직이므로 무대 방식과 상관없이 한 번만 건다
  scenes.forEach((s, i) => s.interact?.(els[i], gsap));

  const mm = gsap.matchMedia();
  mm.add(
    {
      // 가로로 든 휴대폰처럼 세로가 아주 짧은 화면은 글과 그림이 포개지므로 쌓아 보기로 보낸다
      pin: '(min-width: 900px) and (min-height: 500px) and (prefers-reduced-motion: no-preference)',
      reduce: '(prefers-reduced-motion: reduce)',
      // 조건이 하나도 맞지 않으면 matchMedia가 콜백을 부르지 않으므로, 좁은 화면도 늘 이 콜백을 타게 한다
      any: 'all',
    },
    (ctx) => {
      const { pin, reduce } = ctx.conditions;
      root.classList.toggle('is-pinned', pin);
      root.classList.toggle('is-flat', !pin);

      if (!pin) {
        // 고정 무대에서 넘어올 때 굴러가던 연도가 중간값에 멈춰 있지 않게 장면 연도로 되돌린다
        stage.querySelectorAll('.yr-n').forEach((n) => (n.textContent = n.dataset.to));
        if (!reduce) scenes.forEach((s, i) => s.ambient?.(els[i], gsap));
        return () => root.classList.remove('is-flat');
      }

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
      const starts = [];
      scenes.forEach((s, i) => {
        const el = els[i];
        starts.push(tl.duration());
        if (i > 0) {
          (s.enter || fade)(tl, el, els[i - 1], gsap);
          tl.set(els[i - 1], { autoAlpha: 0 });
        }
        tl.addLabel(s.id);
        tl.add(s.play(el, gsap));
        tl.to({}, { duration: s.hold ?? 0.9 });
      });

      const report = (self) => {
        // tl.time()은 scrub 때문에 스크롤보다 약 1초 늦게 따라오고, 스크롤이 멈추면 onUpdate가 더 오지 않아
        // 진행 표시가 앞 장면에 멈춰 있을 수 있다. 그래서 스크롤 위치(진행도) 자체로 장면을 고른다.
        const t = self.progress * tl.duration();
        let k = 0;
        starts.forEach((st, j) => {
          if (t >= st + 0.35) k = j;
        });
        onScene?.(k, scenes[k], self.progress);
      };

      const st = ScrollTrigger.create({
        trigger: wrap,
        start: 'top top',
        end: () => '+=' + Math.round(tl.duration() * innerHeight * unit),
        pin: true,
        scrub: 1,
        animation: tl,
        anticipatePin: 1,
        onUpdate: report,
        onRefresh: report,
      });

      scenes.forEach((s, i) => s.ambient?.(els[i], gsap));
      // 개발용: 콘솔에서 __stage.at('march', 0.6)처럼 장면의 특정 지점으로 바로 이동
      if (import.meta.env.DEV) {
        window.__stage = {
          tl,
          st,
          at(id, f = 0.5) {
            const i = scenes.findIndex((s) => s.id === id);
            const a = starts[i];
            const b = i + 1 < starts.length ? starts[i + 1] : tl.duration();
            const time = a + (b - a) * f;
            window.scrollTo(0, st.start + (st.end - st.start) * (time / tl.duration()));
          },
        };
      }
      return () => root.classList.remove('is-pinned');
    },
  );
  return mm;
}
