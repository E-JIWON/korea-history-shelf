import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '@/styles/base.css';
import { mountChapter } from '@/engine/stage.js';
import colonial from '@/chapters/colonial/index.js';

gsap.registerPlugin(ScrollTrigger);

// 부드러운 스크롤: Lenis가 스크롤을 보간하고, GSAP 틱에 맞춰 ScrollTrigger를 갱신한다
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// 개발용: ?scene=<id> 를 붙이면 그 장면 하나만 무대에 올린다
const only = new URLSearchParams(location.search).get('scene');
// 장면 이름표('장면 N · 이름')는 장면 목록의 순서와 title로 채운다(장면을 끼워 넣어도 뒤 장면 번호를 손으로 고치지 않게)
colonial.scenes.forEach((s, n) => {
  s.html = s.html.replace(/(<p class="sc-label">)[^<]*(<\/p>)/, `$1장면 ${n} · ${s.title}$2`);
});
const scenes = only ? colonial.scenes.filter((s) => s.id === only) : colonial.scenes;

const root = document.querySelector('#colonial');
const hudLabel = root.querySelector('.hud-label');
const hudBar = root.querySelector('.hud-bar i');
const total = colonial.scenes.length - 1;

mountChapter(root, scenes, {
  onScene(i, scene, progress) {
    const n = colonial.scenes.indexOf(scene);
    hudLabel.textContent = n === 0 ? '표지' : `장면 ${String(n).padStart(2, '0')} / ${total} · ${scene.title}`;
    hudBar.style.transform = `scaleX(${progress.toFixed(4)})`;
  },
});
