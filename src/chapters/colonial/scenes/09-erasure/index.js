import raw from './scene.html?raw';
import './scene.css';
import { printIn, story } from '@/engine/beats.js';
import { fade } from '@/engine/transitions.js';

// 원고지 20칸 × 8줄(빈칸 = 띄어쓰기). 여섯째 줄 가운데 '우리말' 세 칸이 끝에 다시 빛난다
const ROWS = [
  '우리 마을 어머니 아버지 할머니 동무',
  '바람 구름 햇살 무지개 진달래 개나리',
  '봄 여름 가을 겨울 시냇물 별빛 달님',
  '노래 이야기 옛날 고향 까치 솔잎 집',
  '사랑 웃음 눈물 마음 이름 꿈 바다 ',
  '가 나 다 라 우리말 사전 한글   ',
  '누나 동생 이웃 잔치 씨앗 들판 아침',
  '밥 떡 김치 장독 메아리 아리랑 얼쑤',
];
const KEY = 5 * 20 + 8; // '우리말'의 첫 칸
const cells = [...ROWS.join('')]
  .map((ch, i) => {
    if (ch === ' ') return '<span class="c"></span>';
    const key = i >= KEY && i < KEY + 3;
    return `<span class="c${key ? ' k' : ''}"><i>${ch}</i><b></b>${key ? `<em>${ch}</em>` : ''}</span>`;
  })
  .join('');

/** 장면 10 · 민족말살통치 (1931~1942). 위쪽 제목 띠 아래 원고지 한 장: 지키는 동안 칸이 우리말로 채워지고, 1937년부터 먹으로 덮이고, 끝에 '우리말'만 남아 빛난다. */
export default {
  id: 'erasure',
  title: '민족말살통치',
  html: raw.replace(/<!--cells[^>]*-->/, cells),
  enter: fade,
  play(el, gsap) {
    const q = (s) => el.querySelector(s);
    const qa = (s) => [...el.querySelectorAll(s)];
    const [cause, head, student, hangul, ban, oath, shrine, lang, name, arrest, memo, hook] = [
      '.cause', '.head', '.c-student', '.c-hangul', '.c-ban', '.c-oath', '.c-shrine', '.c-lang', '.c-name', '.c-arrest', '.memo', '.hook',
    ].map(q);
    const later = { immediateRender: false };
    const letters = qa('.c i');
    // 먹이 덮이는 순서: 섞되 늘 같은 순서(다시 그려도, 되감아도 같다). '우리말' 줄은 우리말 금지 박자에 한꺼번에 덮는다
    const keyRow = qa('.c').slice(100, 120).flatMap((c) => [...c.querySelectorAll('b')]);
    const blots = qa('.c b')
      .filter((b) => !keyRow.includes(b))
      .map((b, i) => [(i * 47) % 101, b])
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1]);
    const part = (a, b) => blots.slice(Math.floor(blots.length * a), Math.floor(blots.length * b));
    const write = (nodes, amount) => gsap.fromTo(nodes, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'none', stagger: { amount }, ...later });
    const blot = (nodes, amount) => gsap.fromTo(nodes, { autoAlpha: 0, scale: 0.35 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out', stagger: { amount }, ...later });
    const drop = (s, at = 0.4) => gsap.fromTo(q(s), { autoAlpha: 1 }, { autoAlpha: 0, duration: at, ease: 'none', ...later });

    return story(gsap, [
      // 1. 빈 원고지에 첫 낱말만 · 우리말을 지키려는 사람들
      {
        say: cause,
        act: () =>
          gsap
            .timeline()
            .fromTo(letters, { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0)
            .fromTo(qa('.c b, .c em, .pic, .nametag, .ban, .bundle, .shade, .dawn'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }, 0)
            .add(write(letters.slice(0, 4), 0.5), 0.3),
      },
      // 2. 마을 칠판 교실 판이 붙고, 원고지가 절반쯤 채워진다 · 브나로드
      {
        say: student,
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.lesson'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...later }, 0)
            .add(printIn(gsap, qa('.lesson > .plate'), { from: 'left', duration: 0.9, gap: 0.1 }), 0)
            .fromTo(q('.board'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'steps(4)' }, 0.7)
            .add(write(letters.slice(4, 60), 1.1), 0.2),
      },
      //    체험 카드(분필로 한 글자씩). 눌러 볼 수 있게 스크롤을 조금 더 머문다
      { say: q('.play'), act: () => gsap.timeline().to({}, { duration: 1.8 }) },
      // 3. 나머지 칸이 가득 차고, 끈으로 묶은 사전 원고가 놓인다 · 조선어학회
      {
        say: hangul,
        off: [student],
        act: () =>
          gsap
            .timeline()
            .add(write(letters.slice(60), 0.9), 0)
            .fromTo(q('.bundle'), { autoAlpha: 0, y: -26 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', ...later }, 0.5),
      },
      // 4. 칠판 교실에 금지 도장 · 1935년
      {
        say: ban,
        off: [hangul],
        act: () => gsap.fromTo(q('.ban'), { autoAlpha: 0, scale: 1.8, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power4.in', ...later }),
      },
      // 5. 교실이 걷히고, 종이가 어두워지며 첫 먹이 떨어진다 · 1937년
      {
        say: head,
        off: [cause, ban, q('.play')],
        act: () =>
          gsap
            .timeline()
            .add(drop('.lesson', 0.6), 0)
            .fromTo(q('.shade'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: 'none', ...later }, 0)
            .add(blot(part(0, 0.16), 1), 0.4),
      },
      // 6. 맹세 액자가 원고지를 가리며 내려앉는다 · 황국신민서사
      {
        say: oath,
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.oath'), { autoAlpha: 0, y: -36 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.inOut', ...later }, 0)
            .add(blot(part(0.16, 0.34), 0.8), 0.3),
      },
      // 7. 먼 언덕 위 신사 문 판으로 바뀐다 · 신사 참배
      {
        say: shrine,
        off: [oath],
        act: () =>
          gsap
            .timeline()
            .add(drop('.oath'), 0)
            .fromTo(q('.shrine'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...later }, 0.3)
            .add(printIn(gsap, qa('.shrine > .plate'), { from: 'top', duration: 1, gap: 0.12 }), 0.3)
            .add(blot(part(0.34, 0.5), 0.8), 0.3),
      },
      // 8. 그림이 걷히고, '우리말'이 든 줄이 통째로 덮인다 · 학교에서 사라진 우리말
      {
        say: lang,
        off: [shrine],
        act: () => gsap.timeline().add(drop('.shrine'), 0).add(blot(keyRow, 0.7), 0.4).add(blot(part(0.5, 0.72), 0.8), 0.5),
      },
      // 9. 이름표의 한글 이름 위로 줄이 그어진다. 이름은 흐려져도 비쳐 보인다 · 창씨개명
      {
        say: name,
        off: [lang],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.nametag'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out', ...later }, 0)
            .fromTo(q('.strike'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 0.5)
            .fromTo(q('.nt-txt'), { opacity: 1 }, { opacity: 0.55, duration: 0.6, ease: 'none' }, 0.9),
      },
      // 10. 원고 뭉치가 어둠 속으로 밀려나고 남은 칸이 모두 덮인다 · 조선어학회 사건
      {
        say: arrest,
        off: [name],
        act: () =>
          gsap
            .timeline()
            .add(drop('.nametag'), 0)
            .fromTo(q('.bundle'), { autoAlpha: 1, x: 0 }, { autoAlpha: 0, x: '-6em', duration: 1.1, ease: 'power1.in', ...later }, 0.2)
            .add(blot(part(0.72, 1), 1), 0.3),
      },
      // 11. 원고 뭉치가 돌아오고 '우리말' 세 칸이 다시 빛난다
      {
        say: memo,
        off: [arrest],
        act: () =>
          gsap
            .timeline()
            .fromTo(q('.bundle'), { autoAlpha: 0, x: '-6em' }, { autoAlpha: 1, x: 0, duration: 1, ease: 'power2.out', ...later }, 0)
            .fromTo(qa('.c em'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'sine.inOut', stagger: 0.2, ...later }, 0.6),
      },
      // 12. 아래쪽 먼 산줄기 너머가 밝아 온다
      { say: hook, off: [memo], act: () => gsap.fromTo(q('.dawn'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: 'none', ...later }) },
    ]);
  },
  // 체험: 분필로 한 글자씩. 누를 때마다 카드 칠판에 가·갸·거·겨가 한 글자씩 써진다(그림 속 칠판 .board는 play()가 쓰므로 건드리지 않는다)
  interact(el, gsap) {
    const btn = el.querySelector('.chalk-btn');
    const label = btn.querySelector('.chalk-label');
    const out = el.querySelector('.chalk-n');
    const marks = [...btn.querySelectorAll('.slate b')];
    const START = out.textContent;
    const ADD = label.textContent;
    const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hide = 'inset(0% 100% 0% 0%)';
    let n = 0;
    let wipe;
    gsap.set(marks, { clipPath: hide });
    btn.addEventListener('pointerdown', () => {
      gsap.killTweensOf(btn);
      gsap.set(btn, { clearProps: '--press' });
    });
    btn.addEventListener('click', () => {
      navigator.vibrate?.(12);
      if (!calm()) gsap.fromTo(btn, { '--press': 1 }, { '--press': 0, duration: 0.22, ease: 'power2.out', overwrite: true, clearProps: '--press' });
      // 다 쓴 뒤에 누르면 칠판을 지우고 처음으로
      if (n === 4) {
        n = 0;
        gsap.killTweensOf(marks);
        if (calm()) gsap.set(marks, { clipPath: hide });
        else wipe = gsap.to(marks, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.35, ease: 'power1.in', onComplete: () => gsap.set(marks, { clipPath: hide }) });
        label.textContent = ADD;
        out.textContent = START;
        return;
      }
      const mark = marks[n];
      n += 1;
      wipe?.progress(1); // 지우는 중에 다시 누르면 먼저 다 지운다
      // 분필이 왼쪽에서 오른쪽으로 세 번 끊어 그어진다
      if (calm()) gsap.set(mark, { clipPath: 'inset(0% 0% 0% 0%)' });
      else gsap.fromTo(mark, { clipPath: hide }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3, ease: 'steps(3)' });
      const done = marks.slice(0, n).map((m) => m.textContent).join(' ');
      if (n < 4) out.textContent = `${done}  ·  ${['한', '두', '세'][n - 1]} 글자`;
      else {
        out.textContent = `${done} — 여름 방학이면 학생들은 고향 마을로 내려가 한글을 가르쳤다.`;
        label.textContent = '지우고 다시 쓰기';
      }
    });
  },
};
