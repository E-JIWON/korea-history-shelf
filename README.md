# 한국사 서가

한국사를 시대마다 한 권의 책으로 꽂아 두고, 스크롤로 넘기며 읽는 원페이지 사이트.
지금은 **卷七 일제강점기**(표지 + 열한 장면)가 들어 있다.

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

개발 중에는 `http://localhost:5173/?scene=march`처럼 장면 하나만 띄워 볼 수 있고,
브라우저 콘솔에서 `__stage.at('erasure', 0.6)`으로 장면의 특정 지점으로 바로 갈 수 있다.

## 구조

- `src/engine/stage.js` 고정 무대. 장면마다 [들어오기 → 연출 → 읽을 시간]을 하나의 GSAP 타임라인에 잇고 스크롤(ScrollTrigger scrub + Lenis)에 묶는다. 너비 900px 미만, 높이 500px 미만, 움직임 줄이기 설정 중 하나면 장면을 차례로 쌓아 끝난 모습으로 보여준다.
- `src/engine/beats.js` 글 상자의 공통 읽기 순서(계기 → 연도 → 사건 → 풀이 → 숨은 이야기).
- `src/engine/transitions.js` 장면 전환(사진첩 넘기기, 아이리스, 필름 번쩍 등).
- `src/chapters/colonial/scenes/NN-<id>/` 장면 하나 = `index.js` + `scene.html` + `scene.css`.


## 배포

`vercel deploy --prod`로 올린다. Vercel은 올린 소스로 다시 빌드하므로 `.vercelignore`는 맨 위 폴더만 뺀다(`/assets/`처럼 앞에 `/`). `assets/`라고만 쓰면 `src/assets/`까지 빠져서 한지·먹 질감·도장 그림이 배포본에서 사라진다.
`npm run build` 뒤에 `postbuild`가 빌드 CSS에 풀리지 않은 `url(./…)`·`url(../…)`이 남았는지 보고, 남았으면 빌드를 실패시킨다.
