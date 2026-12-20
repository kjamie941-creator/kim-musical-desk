# 김음악 뮤지컬 데일리 제작·검수·배포 파이프라인

> 매일 **04:20 KST** — 콘텐츠 구성 → 영상 제작 → 오전 검수 → 승인 후 배포
> 2026-12-20 Mk 지시: "독서 미니앱식으로 만들되 너에게 만들지 말고 만든 거를 깃허브에 저장하고 베셀에 배포하되 매일 오전 4시 20분에 컨텐츠 구성하고 영상제작하되 자동배포시스템 만들 건데 당분간은 오전에 나에게 검수 맡고 배포"

## 1. 역할과 경계

| 항목 | 값 |
|---|---|
| 채널 | 김음악 `@김음악7` (뮤지컬·음악 해설 쇼츠, 노랑 프로필 '음악') |
| 스케줄 | 매일 04:20 KST `🎭 김음악 뮤지컬 매일 제작·검수` (`scheduled-actions/🎭-김음악-뮤지컬-매일-제작-검수/`) |
| 배포 모드 | **오전 검수 후 배포** — `auto_upload: false` |
| 웹 데스크 | https://kjamie941-creator.github.io/kim-musical-desk/ (저장소 `kjamie941-creator/kim-musical-desk`) |
| 상태 파일 | `work/kim-musical-web/data/musical-state.json` |
| 산출물 | `work/musical_shorts/epXX_<slug>/` (`short.mp4`, `cover_check.png`, `preview_storyboard.png`, `meta.json`, `en.srt`) |

**당분간의 원칙**: 04:20에는 **검수본까지만** 만든다. 유튜브에는 Mk가 오전에 확인·승인한 뒤 올린다. Mk가 "이제 바로 자동 송출하라"고 전환하면 `mode.auto_upload`를 `true`로 바꾸고 업로드 단계를 연결한다.

## 2. 매일 04:20 실행 순서

1. **상태 읽기**
   - `work/kim-musical-web/data/musical-state.json` (뮤지컬 목록·`status`·이전 에피소드·`mode`)
   - `work/channel_viral_standard.md` (전 채널 쇼츠 표준: 1.2배속·`"한 가지"`·타임스탬프·고정댓글 등)
   - `git pull`로 최신 `kjamie941-creator/kim-musical-desk` 동기화
2. **작품 1편 선정**
   - Mk가 `priority`(오늘 우선)로 지정한 뮤지컬 최우선
   - 직접 추가(`source: "custom"`) 작품 중 `priority`
   - 없으면 추천 큐레이션 중 `queue`이면서 **제작 당일 기준 시의성**(공연 중·개막 임박·기념 시즌)이 가장 높은 작품
3. **최신 사실 확인**
   - 공연 기간·장소·캐스팅·기념 시즌을 공식 예매처/제작사/공지에서 웹으로 확인 (구버전·추정치 금지)
   - 공식 포스터는 **참고만** 한다(도용·크롭 금지). 톤·색감·타이포그래피만 오리지널 생성 이미지로 재현
4. **콘텐츠 구성**
   - 27~32초 원형 루프 대본(5~6컷), 첫 문장과 마지막 문장이 루프로 이어지게
   - 0~1.2초 첫 화면: 작품 포스터 톤의 고대비 커버 + 질문형 한 줄 메시지
   - 수량 표현은 `"한 가지"`·`"두 가지"` (숫자 `1가지` 금지)
   - 자극적·어그로성 단어 0건 (아래 4장의 금지어 스캔)
5. **영상 제작** (`work/musical_shorts/epXX_<slug>/`)
   - 이미지: 오리지널 생성(흑백 + 작품별 포인트 컬러 1색), 텍스트·로고 없음
   - 음성: TTS `atempo 1.20` (1.2배속 고정), 배경음은 오리지널 생성
   - 인코딩: 1080×1920 · 30fps · H.264 High/yuv420p · AAC 48kHz 2ch · `+faststart` · 27~32초
   - 산출물: `short.mp4`, `cover_check.png`, `preview_storyboard.png`, `meta.json`, `en.srt`
   - 검증: `ffprobe` 규격·길이·음량(평균 -18dB 안팎, 피크 < 0dB), 커버·컷 프레임 `read_file` 육안 검수
6. **메타데이터**
   - 제목 35자 이내, 첫 15자에 승부 (자극적 단어 대신 질문·반전·작품명)
   - 설명란: 검색어형 타임스탬프(`00:00 ...`), 영문 요약, AI 생성 표기, 출처
   - 해시태그 3~5개, 질문형 고정댓글 1개, 영문 자막 `.srt`, 리믹스/샘플링 허용 ON, madeForKids false, 변형 콘텐츠 '예'
7. **웹 데스크 동기화**
   - `data/musical-state.json`에 새 에피소드를 추가:
     - `episodes[]`: `ep`, `id`, `title`, `youtubeTitle`, `status: "ready_for_review"`, `finalVersion: "v1"`, `approval: null`, `uploaded: false`, `deliverables`, `spec`, `checks`, `reviewHistory[]`
     - `status["<id>"]`는 승인 전까지 `"done"`으로 올리지 않는다(검수 대기 → 승인 시 `"done"`)
     - `updatedAt`을 ISO 8601(+09:00)로 갱신
   - `git add ... && git commit -m "..." && git push origin main` → GitHub Pages 자동 반영
8. **오전 검수 요청**
   - Mk에게 `cover_check.png`·`preview_storyboard.png`·`short.mp4`·메타 요약을 짧게 보고
   - 승인 → `@김음악7` 업로드 → `episodes[]`의 `uploaded: true`, `status: "done"` 반영
   - 수정 피드백 → 새 버전(`v2`, `v3` …)을 같은 `reviewHistory[]`에 누적

## 3. 제작 표준 (2026-12-20, 〈시카고〉 v4 기준 확정)

| 표준 | 값 | 비고 |
|---|---|---|
| 포스터 톤 | 흑백 + 작품별 포인트 컬러 1색 | 첫 화면 0.00~1.18초. 공식 포스터 감성·색감·타이포그래피를 살린 고대비 에디토리얼. 어그로성 색 박스 금지 |
| 자극적 단어 | 0건 | 대본·화면 자막·커버·제목·설명란·고정댓글·타임스탬프·영문 자막 전수 스캔 |
| 내레이션 | 1.2배속 (`atempo 1.20`) | 전 채널 고정 |
| 수량 표기 | `"한 가지"` | `"1가지"` 금지 (TTS 오독 방지) |
| 배포 모드 | `auto_upload: false` | 오전 검수 후 배포 |
| 규격 | 1080×1920 · 30fps · H.264/AAC · `+faststart` | 27~32초, 평균 -18dB 안팎 |
| 메타 | 검색형 타임스탬프 · 영문 자막 · 질문형 고정댓글 | 해시태그 3~5개, 제목 35자 이내 |
| 최신 정보 | 제작 당일 기준 확인 | 공연 일정·캐스팅·기념 시즌 |
| AI 표시 | AI 생성 이미지·음성·음악 표기 | 리믹스 허용 ON · madeForKids false |

### 자극적 단어 스캔 대상 (예시)

`살인`, `살인자`, `거짓말`, `사기`, `충격`, `경악`, `소름`, `미친` 등 어그로성 표현. 〈시카고〉 v3의 `'살인하고도 스타가 됐다?!'` 카피가 대표적인 폐기 사례입니다.

## 4. 자동배포 전환 로드맵 (당분간 수동 승인)

1. **현재 (2026-12-20~)**: 04:20 검수본 생성 → 오전 Mk 검수 → 승인 후 업로드. GitHub 푸시는 자동 반영.
2. **전환 준비**: 검수 통과가 안정되면 유튜브 업로드 단계를 스케줄에 연결하고 `mode.auto_upload: true`로 변경. 실패 시 알림·롤백 규칙 추가.
3. **전환 후**: 승인 대기 없이 예약 업로드. 검수 데스크에는 결과·지표만 기록.

## 5. 체크리스트 (매일)

- [ ] `data/musical-state.json`의 `priority`/`customMusicals` 확인 후 선정
- [ ] 공연 정보 최신 확인(공식 예매처·공지) 및 출처 기록
- [ ] 자극적 단어 0건 스캔
- [ ] 1.2배속·`"한 가지"` 표기 확인
- [ ] 1080×1920·30fps·27~32초·`+faststart` ffprobe 확인
- [ ] 커버·스토리보드 육안 검수(`read_file`)
- [ ] `meta.json` 제목 35자 이내·타임스탬프·해시태그 3~5개·영문 자막·고정댓글
- [ ] `data/musical-state.json` 갱신 후 커밋·푸시
- [ ] 오전 Mk 검수 보고 (승인 전 업로드 금지)
