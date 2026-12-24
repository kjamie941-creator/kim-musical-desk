# 김음악 뮤지컬 연재 데스크 (Kim Musical Daily Shorts Desk)

좋아하는 뮤지컬과 추천 명작을 모아 매일 1편씩 쇼츠로 내보내는 **독립 웹앱**입니다. 피클 내부 미니앱이 아니라 GitHub에 저장하고 GitHub Pages / Vercel로 배포하는 정적 사이트이며, `work/kim-dokseo-web/`(김독서 연재 데스크)의 데이터·UI 구조를 그대로 참고해 만들었습니다.

- **GitHub 저장소**: https://github.com/kjamie941-creator/kim-musical-desk
- **즉시 접속 라이브 URL (GitHub Pages)**: https://kjamie941-creator.github.io/kim-musical-desk/
- **Vercel 준비**: `vercel.json` 포함 — Vercel 2FA 6자리 코드를 받은 뒤 저장소를 연결하면 바로 배포됩니다.

## 무엇을 보여 주나요

- **매일 04:20 KST 제작 파이프라인**: 콘텐츠 구성 → 영상 제작(검수본) → 오전 Mk 검수 → 승인 후 `@김음악7` 업로드.
- **검수 후 배포 모드**: `auto_upload: false`. 당분간은 승인 전까지 유튜브에 올리지 않습니다. 전환 시 `data/musical-state.json`의 `mode.auto_upload`를 `true`로 바꿉니다.
- **제작 표준 9가지**: 포스터 톤(흑백/포인트 컬러), 자극적 단어 금지, 1.2배속(`atempo 1.20`), `"한 가지"` 표기, 검수 후 배포, 쇼츠 규격, 검색형 메타데이터, 최신 공연 정보, AI 표시.
- **EP.01 〈시카고〉 완료·검수 이력**: v1(34.1초) → v2(30.6초) → v3(30.6초, 폐기) → v4(31.7초) 승인 "딱좋네~". `김뮤지컬(@김뮤지컬7)` 예약 공개 `https://youtube.com/shorts/1qQPCzQ35Nw` (2026-12-21 01:00 KST).
- **EP.02 〈킹키부츠〉 완료·검수 이력**: v1(시카고 톤) → v2(킹키부츠 고유 포스터 톤) → v3(커버 옛날 날짜 제거) 승인 "갈아끼움". 업로드 상태는 `data/musical-state.json`의 `episodes[1].uploadNote` 참고.
- **EP.07 〈하데스타운〉 검수본 v1 (2026-12-21 04:20)**: 고유 전체 포스터 톤(딥 틸·에메랄드·앤티크 골드 아르데코·선홍 카네이션) · 제목 위 에센셜 메시지 “슬픈 노래지만, 우리는 다시 노래한다” · 30.97초 · 1.2배속 · 뉴올리언스 포크·재즈·블루스 오리지널 BGM(-17.3dB) · 자극적 단어 0건 · `status: ready_for_review`, `uploaded: false`. 산출물 `work/musical_shorts/ep07_hadestown/`.
- **EP.05 〈위키드〉 검수본 v1 (2026-12-23 04:20)**: 고유 전체 포스터 톤(에메랄드 그린·길디드 골드·딥 포레스트) · 제목 위 에센셜 메시지 “초록 피부 마녀를, 누가 악이라 불렀는가” · 28.80초 · 1.2배속 · 브로드웨이 오케스트럴 오리지널 BGM(-17.2dB) · 자극적 단어 0건 · `status: ready_for_review`, `uploaded: false`. 산출물 `work/musical_shorts/ep05_wicked/`.
- **EP.06 〈지킬 앤 하이드〉 검수본 v1 (2026-12-24 04:20)**: 고유 전체 포스터 톤(딥 버건디·크림슨·블랙 빅토리아 고딕, 거울 이중 실루엣) · 제목 위 에센셜 메시지 “선과 악을 가르는 선 하나, 무너지면 남는 건 누구인가” · 31.60초 · 1.2배속 · 빅토리아 고딕 오케스트럴 오리지널 BGM(-17.2dB) · 자극적 단어 0건 · `status: ready_for_review`, `uploaded: false`. 산출물 `work/musical_shorts/ep06_jekyll_hyde/`.
- **EP.08 〈해밀턴〉 검수본 v1 (2026-12-25, Mk 최우선 지정)**: 고유 전체 포스터 톤(차콜 블랙·웜 골드 별·빈티지 파치먼트, 한 팔을 하늘로 든 18세기 실루엣) · 제목 위 에센셜 메시지 “누가 당신의 이야기를 들려줄 것인가” · 30.70초 · 1.2배속 · 힙합 뮤지컬 오리지널 BGM(-17.2dB, 180 BPM 그루브·피아노/현악 4중주) · 자극적 단어 0건 · 지난 공연·날짜·극장 문구 0건 · 메인 넘버 'My Shot' 공식 영상 `https://www.youtube.com/watch?v=lZ4UmlFNdSI` · `status: ready_for_review`, `uploaded: false`(로컬 검수본, 업로드·Studio 접속 없음). 산출물 `work/musical_shorts/ep08_hamilton/`.
- **추천 뮤지컬 6편** (2026-12-24 기준 시의성·명작 맥락 반영):
  1. **EP.03 오페라의 유령** — 세계 초연 40주년·한국 초연 25주년, 2026.12.22~2027.2.28 블루스퀘어 우리은행홀 (개막 임박)
  2. **EP.04 레미제라블** — 2028.5~8 네 번째 한국 시즌 확정(2026-11-02 발표), 파리 샤틀레 프랑스어 프로덕션 공연 중
  3. **EP.05 위키드** — 검수본 v1 제작 완료(2026-12-23). 국내 내한(2025.7~2026.3.1) 종료, 2026.12 현재 국내 공연 없음 · 브로드웨이 23년·9,000회 이상 · 웨스트엔드 20주년(2027.12.11까지 예매) · 영화 2편 합계 약 13억 달러
  4. **EP.06 지킬 앤 하이드** — 검수본 v1 제작 완료(2026-12-24). 국내 20주년 시즌(2024.11~2025.5)·11개 도시 투어(2025.8.31 천안 종료) 이후 2026.12 현재 국내 공연·차기 시즌 없음 · 2026년 동명 연극(3.16~8.23) 종료 · 브로드웨이 1997~2001 1,543회
  5. **EP.07 하데스타운** — 검수본 v1 제작 완료(2026-12-21). 국내 2024 재연 이후 2026.12 현재 국내 공연 없음 · 2026.7.24 원년 캐스트 실황 영화 개봉 · 웨스트엔드·브로드웨이 공연 중
  6. **추천 · 노트르담 드 파리** — 2027.3~5 한국어 라이선스 예고(블루스퀘어, 공식 발표 확인 대기), 2027년 한국어 버전 20주년 (EP.08은 해밀턴으로 확정)
- **직접 추가·우선순위**: 카드에서 `대기 / 오늘 우선 / 제작 완료`를 누르거나 `+ 뮤지컬 직접 추가`로 좋아하는 작품을 넣습니다.
- **제작 요청 문구 복사**: 카드의 버튼을 누르면 럭키에게 붙여넣을 요청 문구가 클립보드에 복사됩니다.

## 파일 구조

```
index.html                 정적 단일 페이지 (레이아웃·접근성)
styles.css                 에디토리얼 플레이빌 테마 (라이트/다크)
app.js                     데이터 로딩·렌더링·localStorage·복사 로직
data/musical-state.json    ★ 표준 데이터 (스케줄·럭키·웹앱이 함께 쓰는 파일)
docs/production-pipeline.md  매일 04:20 제작·검수·배포 파이프라인 문서
docs/review-history-ep01-chicago.md  EP.01 〈시카고〉 v1~v4 검수 이력 상세
vercel.json                Vercel 연결용 설정 (데이터 JSON no-store)
.nojekyll                  GitHub Pages Jekyll 처리 건너뛰기
```

## 데이터 동기화 (브라우저 ↔ GitHub)

페이지는 열릴 때 `data/musical-state.json`을 먼저 `fetch`(캐시 방지 쿼리)해 렌더링하고, 브라우저에서 바꾼 내용은 `localStorage`에 먼저 저장합니다.

- `km_status_<id>` · `km_status_ts_<id>` — 우선순위 변경분 (`queue` / `priority` / `done`), 타임스탬프가 원격 `updatedAt`보다 새로울 때만 원격 상태를 덮어씀
- `km_custom_musicals` — 직접 추가한 뮤지컬 (`source: "custom"`)
- `km_selected_musical` — 마지막으로 선택한 카드

**GitHub에 영구 반영하려면**

1. 페이지의 `내 변경분 JSON 복사 (GitHub 동기화)` 버튼을 누르면 `{ updatedAt, customMusicals, status }` JSON이 클립보드에 복사됩니다. 럭키에게 붙여넣어도 됩니다.
2. 또는 `data/musical-state.json`의 `customMusicals`와 `status`에 같은 내용을 넣고:

```bash
git add data/musical-state.json && git commit -m "sync: musical desk state" && git push origin main
```

GitHub Pages(및 연결 후 Vercel)가 자동으로 새 커밋을 배포합니다.

## `data/musical-state.json` 형식

```json
{
  "version": 1,
  "updatedAt": "2026-12-20T19:30:00+09:00",
  "channel": { "id": "kim-music", "name": "김음악", "handle": "@김음악7", "role": "..." },
  "mode": {
    "key": "review_then_publish",
    "label": "오전 검수 후 배포",
    "auto_upload": false,
    "schedule": "매일 04:20 KST — 콘텐츠 구성 → 영상 제작",
    "flow": [ { "time": "04:20", "icon": "🌙", "title": "...", "desc": "..." } ],
    "autoDeployNote": "..."
  },
  "productionStandards": [ { "key": "poster-tone", "icon": "🎨", "label": "포스터 톤", "value": "...", "detail": "..." } ],
  "curationNote": "...",
  "musicals": [
    {
      "id": "chicago", "ep": "EP.01", "source": "series|rec|custom", "sourceLabel": "...",
      "category": "...", "title": "...", "originalTitle": "...", "composer": "...",
      "posterAccent": "#E1121F", "posterPalette": ["#050506", "#F5F5F5", "#E1121F"],
      "posterTone": "...", "firstFrameIdea": "...",
      "hook": "...", "summary": "...", "whyNow": "...",
      "signatureNumbers": ["..."],
      "performance": { "status": "공연 중", "statusTone": "live|wait|idle", "period": "...", "venue": "...", "cast": "...", "note": "..." },
      "sources": [ { "name": "...", "url": "..." } ]
    }
  ],
  "customMusicals": [],
  "status": { "chicago": "done" },
  "selectedMusical": null,
  "episodes": [
    {
      "ep": "EP.01", "id": "chicago", "title": "시카고", "youtubeTitle": "...",
      "status": "done", "approval": { "label": "검수 승인", "by": "Mk", "quote": "딱좋네~", "at": "2026-12-20" },
      "finalVersion": "v4", "uploaded": false, "uploadNote": "...",
      "deliverables": { "video": "work/chicago_short/chicago_v4.mp4", "...": "..." },
      "spec": { "durationSec": 31.7, "width": 1080, "height": 1920, "fps": 30, "narrationTempo": 1.2 },
      "hashtags": ["..."], "pinnedComment": "...",
      "checks": { "bannedWordsHits": 0, "durationInRange27to32": true },
      "reviewHistory": [ { "version": "v4", "at": "2026-12-20 19:24", "durationSec": 31.7, "summary": "...", "outcome": "승인", "feedback": "..." } ]
    }
  ]
}
```

- **상태 값**: `status["<id>"]`는 `"queue"`(대기) · `"priority"`(오늘 우선) · `"done"`(제작 완료).
- **스케줄이 갱신하는 방식**: 매일 04:20 스케줄이 새 에피소드의 `episodes[]` 항목과 `status`를 추가하고 `updatedAt`을 ISO 8601(+09:00)로 갱신 → 커밋·푸시 → 페이지가 다음 열람 때 반영.
- 상세 파이프라인은 [`docs/production-pipeline.md`](docs/production-pipeline.md), EP.01 검수 이력은 [`docs/review-history-ep01-chicago.md`](docs/review-history-ep01-chicago.md) 참고.

## 배포

- **GitHub Pages** (현재 라이브): `main` 브랜치 루트를 그대로 서빙. 정적 파일만 있어 빌드가 필요 없습니다.
- **Vercel** (준비 완료): `vercel.json`이 저장소 루트에 있습니다. Vercel 계정에서 `kjamie941-creator/kim-musical-desk`를 Import 하거나 CLI로 연결하면 `https://kim-musical-desk.vercel.app` 형태로 바로 배포됩니다. `data/*.json`은 `Cache-Control: no-store`로 설정되어 있습니다.
