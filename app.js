/* 김음악 뮤지컬 연재 데스크 — app.js
 * 데이터 표준: data/musical-state.json (GitHub Pages / Vercel 정적 호스팅)
 * 브라우저 수정분: localStorage (km_custom_musicals, km_status_<id>, km_status_ts_<id>, km_selected_musical)
 */
const DEFAULT_STATE = {
  "version": 1,
  "updatedAt": "2026-12-20T19:30:00+09:00",
  "channel": {
    "id": "kim-music",
    "name": "김음악",
    "handle": "@김음악7",
    "role": "뮤지컬·음악 해설 쇼츠 연재 채널 (노랑 프로필 '음악')"
  },
  "mode": {
    "key": "review_then_publish",
    "label": "오전 검수 후 배포",
    "auto_upload": false,
    "schedule": "매일 04:20 KST — 콘텐츠 구성 → 영상 제작",
    "flow": [
      {
        "time": "04:20",
        "icon": "🌙",
        "title": "콘텐츠 구성·제작",
        "desc": "작품 1편 선정 → 대본·포스터 톤 이미지·영상·영문 자막·메타까지 검수본 생성"
      },
      {
        "time": "오전",
        "icon": "🔎",
        "title": "Mk 검수",
        "desc": "첫 화면 커버·스토리보드·mp4·제목·설명란·고정댓글 확인"
      },
      {
        "time": "승인 후",
        "icon": "📤",
        "title": "@김음악7 업로드",
        "desc": "당분간은 승인 뒤 수동 배포 — 자동배포 전환 전까지 바로 올리지 않음"
      }
    ],
    "autoDeployNote": "당분간은 오전 검수 후 배포 모드입니다. Mk가 자동 송출로 전환하기 전까지 유튜브에 바로 업로드하지 않습니다(전환 시 auto_upload: true)."
  },
  "productionStandards": [
    {
      "key": "poster-tone",
      "icon": "🎨",
      "label": "포스터 톤",
      "value": "흑백 / 포인트 컬러",
      "detail": "첫 화면(0.00~1.18초)은 해당 작품 공식 포스터의 감성·색감·타이포그래피를 살린 고대비 포스터 톤. 흑백 누아르 + 작품별 포인트 컬러 1색으로 구성하고 어그로성 색 박스는 금지합니다. 공식 포스터 도용·크롭 없이 오리지널 생성 이미지로 재현합니다."
    },
    {
      "key": "no-provocative",
      "icon": "🚫",
      "label": "자극적 단어 금지",
      "value": "0건 전수 스캔",
      "detail": "'살인', '거짓말' 같은 자극적·어그로성 단어는 대본·화면 자막·커버·제목·설명란·고정댓글·타임스탬프·영문 자막 전수 스캔 0건을 원칙으로 합니다."
    },
    {
      "key": "tempo",
      "icon": "⚡",
      "label": "내레이션 1.2배속",
      "value": "atempo 1.20 고정",
      "detail": "전 채널 공통 표준인 1.2배속(atempo 1.20)을 고정 적용합니다. 27~32초 원형 루프 대본으로 마지막 문장이 첫 화면과 자연스럽게 이어지게 합니다."
    },
    {
      "key": "number-style",
      "icon": "✍️",
      "label": "'한 가지' 표기",
      "value": "\"1가지\" ✕ → \"한 가지\" ○",
      "detail": "TTS가 '1가지'를 '일가지'로 오독하지 않도록 수량 표현은 '한 가지'·'두 가지'처럼 한글 표기를 사용합니다."
    },
    {
      "key": "review-mode",
      "icon": "🔎",
      "label": "검수 후 배포",
      "value": "auto_upload: false",
      "detail": "매일 04:20 제작 → 오전 Mk 검수 → 승인 후 @김음악7 업로드. 자동배포로 전환하기 전까지 맨 앞의 '검수본'만 만듭니다."
    },
    {
      "key": "format",
      "icon": "📱",
      "label": "쇼츠 규격",
      "value": "1080×1920 · 30fps · H.264/AAC",
      "detail": "세로형 풀스크린, +faststart, 27~32초. 음량은 평균 -18dB 안팎, 피크 0dB 미만으로 마스터링합니다."
    },
    {
      "key": "metadata",
      "icon": "🔍",
      "label": "검색형 메타데이터",
      "value": "타임스탬프 · 영문 자막 · 질문형 고정댓글",
      "detail": "설명란에 검색어형 타임스탬프, 영문 자막(.srt), 1초 답변 가능한 질문형 고정댓글 1개, 핵심 해시태그 3~5개를 넣습니다. 제목은 35자 이내."
    },
    {
      "key": "latest-info",
      "icon": "📅",
      "label": "최신 공연 정보",
      "value": "제작 당일 기준 확인",
      "detail": "제작 당일 기준으로 공연 기간·장소·캐스팅·기념 시즌을 공식 예매처와 공지에서 확인해 대본·메타에 반영합니다."
    },
    {
      "key": "ai-disclosure",
      "icon": "🤖",
      "label": "AI 표시 · 설정",
      "value": "AI 생성 표기 · 리믹스 허용 ON",
      "detail": "화면과 설명란에 AI 생성 이미지·음성·음악 사용을 표기합니다. madeForKids false, 변형 콘텐츠 '예', 리믹스/샘플링 허용 ON."
    }
  ],
  "curationNote": "2026-12-20 기준 확인한 공연·명작 맥락입니다. 공연 기간·캐스팅·예매 일정은 바뀔 수 있으므로 제작 당일 공식 예매처와 제작사 공지에서 다시 확인합니다.",
  "musicals": [
    {
      "id": "chicago",
      "ep": "EP.01",
      "source": "series",
      "sourceLabel": "EP.01 제작 완료",
      "category": "재즈 · 풍자",
      "title": "시카고",
      "originalTitle": "Chicago",
      "composer": "존 칸더 · 프레드 엡 · 밥 포시 (1975) · 모린 왓킨스 1926년 희곡 원작",
      "posterAccent": "#E1121F",
      "posterPalette": [
        "#050506",
        "#F5F5F5",
        "#E1121F"
      ],
      "posterTone": "흑백 누아르 인물 패널 + 얇은 시카고 레드 구분선 + 글리터 레드 'CHICAGO' 타이포",
      "firstFrameIdea": "1924년 시카고·금주법과 재즈의 시대 → '한 재판'을 고대비 세로 카피로",
      "hook": "사실보다 화려한 쇼가 마음을 흔들 때, 우리는 무엇을 진실이라 믿는가.",
      "summary": "1924년 시카고의 한 재판에서 출발해 1926년 모린 왓킨스의 희곡, 1975년 존 칸더·프레드 엡의 뮤지컬로 이어진 작품. 금주법 시대의 재즈 'All That Jazz'와 법정을 무대로 바꾼 'Razzle Dazzle'을 통해 언론·쇼·진실의 의미를 묻습니다.",
      "whyNow": "1996년 브로드웨이 리바이벌 30주년이자 아이비가 한국인 최초로 브로드웨이 〈시카고〉 록시 하트 역에 오른 해. 2026.12.5~2027.3.14 LG아트센터 서울 LG SIGNATURE 홀 공연 중.",
      "signatureNumbers": [
        "All That Jazz",
        "Razzle Dazzle",
        "Cell Block Tango"
      ],
      "performance": {
        "status": "공연 중",
        "statusTone": "live",
        "period": "2026.12.05 ~ 2027.03.14",
        "venue": "LG아트센터 서울 LG SIGNATURE 홀",
        "cast": "벨마 켈리 최정원·윤공주·린아 / 록시 하트 아이비·티파니 영·김수하 / 빌리 플린 박건형·에녹",
        "note": "145분 · 만 14세 이상 · VIP·OP 17만~A 8만 원 · 3차 티켓 2026.12.16 오픈(조기예매 15% 할인 ~12.22)"
      },
      "sources": [
        {
          "name": "LG아트센터 서울 — 뮤지컬 〈시카고〉 공연 상세",
          "url": "https://www.lgart.com/product/ko/performance/252983"
        },
        {
          "name": "연합뉴스 2026-12-10 「‘시카고’ 개막…브로드웨이 데뷔한 아이비」",
          "url": "https://www.yna.co.kr/view/AKR20261210187600005"
        },
        {
          "name": "한겨레 2026-10-15 「조승우 복귀작부터 첫 내한 ‘해밀턴’까지…연말 뮤지컬 대작 ‘풍년’」",
          "url": "https://www.hani.co.kr/arti/culture/music/1282554.html"
        }
      ]
    },
    {
      "id": "phantom",
      "ep": "EP.02",
      "source": "rec",
      "sourceLabel": "추천 · 개막 임박",
      "category": "오페라 · 고딕 로맨스",
      "title": "오페라의 유령",
      "originalTitle": "The Phantom of the Opera",
      "composer": "앤드루 로이드 웨버 · 찰스 하트 · 가스턴 르루 원작",
      "posterAccent": "#C9A227",
      "posterPalette": [
        "#0B0B0C",
        "#F5F1E6",
        "#C9A227"
      ],
      "posterTone": "흑백 가면·촛대 실루엣 + 앤티크 골드 포인트 1색",
      "firstFrameIdea": "가면과 촛대가 떠 있는 지하 호수 — '가면 뒤의 천재' 질문 카피",
      "hook": "가면 뒤의 천재는 왜 사랑 대신 음악을 택했는가.",
      "summary": "19세기 파리 오페라하우스 지하에 숨어 사는 '유령'과 그의 음악으로 성장하는 크리스틴, 그리고 라울의 이야기. 1톤 규모의 샹들리에와 지하 호수 무대, 'The Music of the Night'·'All I Ask of You'로 40년 넘게 사랑받은 대표작입니다.",
      "whyNow": "세계 초연 40주년·한국 초연 25주년 스페셜 시즌. 2026.12.22 개막(프리뷰 12.18~20), 2027.2.28까지 블루스퀘어 우리은행홀. 팬텀 최재림·전동석·박강현 / 크리스틴 이해원·최선호 / 라울 송원근·김성식.",
      "signatureNumbers": [
        "The Phantom of the Opera",
        "The Music of the Night",
        "All I Ask of You"
      ],
      "performance": {
        "status": "개막 임박 · 12.22",
        "statusTone": "wait",
        "period": "2026.12.22 ~ 2027.02.28 (프리뷰 12.18~20)",
        "venue": "블루스퀘어 우리은행홀",
        "cast": "유령 최재림·전동석·박강현 / 크리스틴 이해원·최선호 / 라울 송원근·김성식",
        "note": "150분(인터미션 20분) · 만 8세 이상 · VIP 19만~A 9만 원 · 월 공연 없음"
      },
      "sources": [
        {
          "name": "뮤지컬 〈오페라의 유령〉 공식 홈페이지 — 공연 일정",
          "url": "https://www.phantomoftheopera.co.kr/Tickets/TourList"
        },
        {
          "name": "블루스퀘어 — 뮤지컬 〈오페라의 유령〉 공연 정보",
          "url": "https://www.bluesquare.kr/pages/whatson/view.php?id=847"
        },
        {
          "name": "국민일보 2026-11-27 「‘오페라의 유령’ ‘해밀턴’ ‘시카고’⋯ 대극장 뮤지컬 쏟아진다」",
          "url": "https://www.kmib.co.kr/article/20261127500933"
        }
      ]
    },
    {
      "id": "lesmis",
      "ep": "EP.03",
      "source": "rec",
      "sourceLabel": "추천 · 차기 시즌 예고",
      "category": "서사 · 혁명",
      "title": "레미제라블",
      "originalTitle": "Les Misérables",
      "composer": "클로드-미셸 쇤베르크 · 알랭 부블릴 · 빅토르 위고 원작",
      "posterAccent": "#8C1D18",
      "posterPalette": [
        "#0B0B0C",
        "#EFE9DD",
        "#8C1D18"
      ],
      "posterTone": "흑백 바리케이드 실루엣 + 깊은 혁명 레드 포인트 1색",
      "firstFrameIdea": "어두운 거리 위 깃발과 촛불 — '용서와 선택' 질문 카피",
      "hook": "용서받지 못한 과거도 한 사람의 선한 선택으로 바뀔 수 있는가.",
      "summary": "빵 한 덩이를 위해 감옥에 갇힌 장발장이 주교의 용서를 만나 새 삶을 사는 이야기. 자베르와의 추격, 코제트·마리우스, 1832년 파리의 바리케이드까지 — 'I Dreamed a Dream'·'One Day More'·'Do You Hear the People Sing?'으로 이어지는 서사 뮤지컬의 정점입니다.",
      "whyNow": "2024년 세 번째 시즌 이후 2028년 5~8월 네 번째 한국 시즌(블루스퀘어) 개막이 확정됐습니다(2026-11-02 발표). 지금 파리 테아트르 뒤 샤틀레에서는 프랑스어 프로덕션(2026.11.11~2027.1.10)이 공연 중입니다.",
      "signatureNumbers": [
        "I Dreamed a Dream",
        "One Day More",
        "Do You Hear the People Sing?"
      ],
      "performance": {
        "status": "차기 시즌 예고 · 2028",
        "statusTone": "wait",
        "period": "2028.05 ~ 2028.08 (한국 4번째 시즌)",
        "venue": "블루스퀘어 (서울)",
        "cast": "주요 배역 공개 오디션 진행 중",
        "note": "프랑스어 프로덕션: 테아트르 뒤 샤틀레 2026.11.11~2027.1.10 · 웨스트엔드 40년 넘게 장기 공연"
      },
      "sources": [
        {
          "name": "세계일보 2026-11-02 「뮤지컬 ‘레미제라블’, 2028년 5월 네 번째 시즌 개막」",
          "url": "https://www.segye.com/newsView/20261102507987"
        },
        {
          "name": "Théâtre du Châtelet — Les Misérables (2026.11.11~2027.1.10)",
          "url": "https://www.chatelet.com/programmation/26-27/les-miserables-2026/"
        }
      ]
    },
    {
      "id": "wicked",
      "ep": "EP.04",
      "source": "rec",
      "sourceLabel": "추천 · 명작 아카이브",
      "category": "판타지 · 우정",
      "title": "위키드",
      "originalTitle": "Wicked",
      "composer": "스티븐 슈워츠 · 위니 홀즈만 원작",
      "posterAccent": "#2E8B57",
      "posterPalette": [
        "#0B0B0C",
        "#F3F1E8",
        "#2E8B57"
      ],
      "posterTone": "흑백 두 마녀 실루엣 + 에메랄드 그린 포인트 1색",
      "firstFrameIdea": "초록 모자와 마법사 모자 그림자 — '선과 악의 이름표' 질문 카피",
      "hook": "선과 악은 타고나는 걸까, 이름 붙이는 쪽이 정하는 걸까.",
      "summary": "초록 마녀 엘파바와 금발 마녀 글린다의 우정과 갈림을 그린 《오즈의 마법사》 프리퀄. 'Defying Gravity'·'Popular'로, 착한 아이와 나쁜 아이의 이름표가 누가 붙인 것인지 되묻습니다.",
      "whyNow": "브로드웨이 초연 20주년 월드투어가 2025.7 서울을 시작으로 2026.1 부산, 2026.3.1 대구까지 한국을 찾았고, 2026년 12월 현재 국내 공연 예정은 없습니다. 차기 내한·라이선스 발표 시 우선 편성합니다.",
      "signatureNumbers": [
        "Defying Gravity",
        "Popular",
        "For Good"
      ],
      "performance": {
        "status": "명작 아카이브",
        "statusTone": "idle",
        "period": "2025.07.12 ~ 2026.03.01 (20주년 월드투어 내한 종료)",
        "venue": "블루스퀘어 신한카드홀 → 드림씨어터(부산) → 계명아트센터(대구)",
        "cast": "엘파바 셰리든 아담스 / 글린다 코트니 몬스마 (내한 캐스트)",
        "note": "170분 · 만 8세 이상 · 2026년 12월 현재 국내 일정 없음"
      },
      "sources": [
        {
          "name": "뮤지컬 〈위키드〉 공식 홈페이지 — 공연 일정",
          "url": "https://www.wickedthemusical.co.kr/Tickets/TourList"
        },
        {
          "name": "더뮤지컬 2025-05-16 「\"판단 아닌 사랑을\"…13년 만에 돌아온 〈위키드〉 내한」",
          "url": "https://www.themusical.co.kr/News/Detail?num=14396"
        }
      ]
    },
    {
      "id": "jekyll-hyde",
      "ep": "EP.05",
      "source": "rec",
      "sourceLabel": "추천 · 명작 아카이브",
      "category": "고딕 · 이중인격",
      "title": "지킬 앤 하이드",
      "originalTitle": "Jekyll & Hyde",
      "composer": "프랭크 와일드혼 · 레슬리 브리커스 · R.L. 스티븐슨 원작",
      "posterAccent": "#6E1B2E",
      "posterPalette": [
        "#0B0B0C",
        "#EFE9DD",
        "#6E1B2E"
      ],
      "posterTone": "흑백 이중 노출 인물 + 짙은 와인 레드 포인트 1색",
      "firstFrameIdea": "한 얼굴이 둘로 갈라지는 이중 노출 — '선 하나' 질문 카피",
      "hook": "선과 악을 가르는 선 하나가 무너질 때, 남는 것은 누구인가.",
      "summary": "자신의 이론을 사람에게 시험하려는 지킬 박사가 또 다른 자아 '하이드'로 갈라지는 이야기. 'This Is the Moment(지금 이 순간)'과 'Confrontation'의 이중창이 선과 악이 한 몸에 공존하는 인간의 얼굴을 보여줍니다.",
      "whyNow": "국내 라이선스 뮤지컬은 2024~25년 20주년 시즌(블루스퀘어 신한카드홀·전국 투어) 이후 2026년 12월 현재 다음 시즌 일정이 없습니다. 2026년 상반기에는 같은 원작의 연극 〈지킬앤하이드〉(게리 맥네어 각색, 3~8월 링크더스페이스)가 공연되며 이중성 테마가 다시 회자됐습니다.",
      "signatureNumbers": [
        "This Is the Moment",
        "Confrontation",
        "Take Me as I Am"
      ],
      "performance": {
        "status": "명작 아카이브",
        "statusTone": "idle",
        "period": "2024.11.29 ~ 2025.08.31 (20주년 시즌·지방 투어 종료)",
        "venue": "블루스퀘어 신한카드홀 외 11개 도시",
        "cast": "지킬/하이드 홍광호·신성록·최재림·전동석·김성철 / 루시 윤공주·아이비·린아·김환희",
        "note": "OD컴퍼니 · 한국 정서에 맞춘 논 레플리카 버전 · 2026년 12월 현재 다음 시즌 미정"
      },
      "sources": [
        {
          "name": "나무위키 — 지킬 앤 하이드 (한국 공연·캐스팅)",
          "url": "https://namu.wiki/w/%EC%A7%80%ED%82%AC%20%EC%95%A4%20%ED%95%98%EC%9D%B4%EB%93%9C"
        },
        {
          "name": "더뮤지컬 2026-02-12 「연극 <지킬앤하이드> 3월 개막」",
          "url": "https://www.themusical.co.kr/News/Detail?num=14614"
        }
      ]
    },
    {
      "id": "hadestown",
      "ep": "EP.06",
      "source": "rec",
      "sourceLabel": "추천 · 명작 아카이브",
      "category": "신화 · 포크 재즈",
      "title": "하데스타운",
      "originalTitle": "Hadestown",
      "composer": "아나이스 미첼 (음악·가사·극본)",
      "posterAccent": "#C26A3A",
      "posterPalette": [
        "#0B0B0C",
        "#F4EBDD",
        "#C26A3A"
      ],
      "posterTone": "흑백 지하 통로와 꽃 실루엣 + 앰버·로즈 포인트 1색",
      "firstFrameIdea": "어두운 계단 끝의 작은 꽃 — '돌아보지 말라는 조건' 질문 카피",
      "hook": "돌아보지 말라는 조건을 어긴 것은 믿음이 부족해서였을까, 사랑해서였을까.",
      "summary": "오르페우스와 에우리디케의 신화를 지하세계 광산과 '계약'이라는 현대적 언어로 다시 쓴 작품. 재즈·포크·블루스가 섞인 음악과 'Wait for Me'·'Way Down Hadestown'이 사랑과 의심, 계절의 순환을 노래합니다.",
      "whyNow": "2021년 초연·2024년 재연(샤롯데씨어터) 이후 2026년 12월 현재 국내 일정은 없습니다. 웨스트엔드 리릭 극장에서 2024년 개막 후 장기 공연 중이며 2026년 9월 새 캐스트로 세대 교체, 2026년에는 오리지널 캐스트 공연 실황 영화도 개봉했습니다.",
      "signatureNumbers": [
        "Wait for Me",
        "Way Down Hadestown",
        "Epic III"
      ],
      "performance": {
        "status": "명작 아카이브",
        "statusTone": "idle",
        "period": "국내 2024.07.12 ~ 2024.10.06 (재연) · 웨스트엔드 장기 공연 중",
        "venue": "샤롯데씨어터 (국내 재연) · Lyric Theatre (런던)",
        "cast": "오르페우스 조형균·박강현·김민석 / 헤르메스 최정원·최재림·강홍석 / 에우리디케 김환희·김수하",
        "note": "2021년 한국 초연은 한국뮤지컬대상 작품상 수상 · 브로드웨이 초연 2019년 토니상 8관왕"
      },
      "sources": [
        {
          "name": "Wikipedia — Hadestown (musical)",
          "url": "https://en.wikipedia.org/wiki/Hadestown_(musical)"
        },
        {
          "name": "London Theatre 2026-09-14 — Get to know the new cast of 'Hadestown'",
          "url": "https://www.londontheatre.co.uk/theatre-news/news/get-to-know-the-new-cast-of-hadestown"
        }
      ]
    },
    {
      "id": "notre-dame-paris",
      "ep": "EP.07",
      "source": "rec",
      "sourceLabel": "추천 · 차기 시즌 예고",
      "category": "프랑스 뮤지컬 · 운명",
      "title": "노트르담 드 파리",
      "originalTitle": "Notre-Dame de Paris",
      "composer": "뤼크 플라몽동 · 알랭 부블릴 · 빅토르 위고 원작",
      "posterAccent": "#2C4C7C",
      "posterPalette": [
        "#0B0B0C",
        "#EDE9E1",
        "#2C4C7C"
      ],
      "posterTone": "흑백 대성당 실루엣 + 스테인드글라스 블루 포인트 1색",
      "firstFrameIdea": "대성당 장미창 빛과 종탑 그림자 — '운명에 맞선 열정' 질문 카피",
      "hook": "운명에 맞선 인간의 열정은 어디까지 아름다울 수 있는가.",
      "summary": "15세기 파리 노트르담 대성당을 배경으로 집시 에스메랄다와 콰지모도, 프롤로, 페뷔스의 운명을 그린 프랑스 뮤지컬. 'Belle'·'대성당들의 시대(Le Temps des cathédrales)'·'Danse mon Esmeralda'가 성대한 군무와 함께 운명의 무게를 노래합니다.",
      "whyNow": "2025년 9월 프렌치 오리지널 내한(세종문화회관) 이후, 2027년 3~5월 한국어 라이선스 일정이 블루스퀘어 우리은행홀에서 예고되어 있습니다(공연 일정 목록 기준 — 제작사·극장 공식 예매 공지는 확인 대기). 2027년은 한국어 버전 20주년입니다.",
      "signatureNumbers": [
        "Belle",
        "대성당들의 시대",
        "Danse mon Esmeralda"
      ],
      "performance": {
        "status": "차기 시즌 예고 · 2027",
        "statusTone": "wait",
        "period": "2027.03 ~ 2027.05 (예고 · 공식 발표 확인 대기)",
        "venue": "블루스퀘어 우리은행홀 (예정)",
        "cast": "미발표",
        "note": "2024.01~03 한국어 라이선스(세종문화회관) · 2025.09.03~28 프렌치 오리지널 내한(세종문화회관)"
      },
      "sources": [
        {
          "name": "KoShort 2026-12-07 — 뮤지컬 노트르담 드 파리 서울 다음 공연은 언제일까요?",
          "url": "https://koshort.com/44829"
        },
        {
          "name": "ITDb — NOTRE DAME DE PARIS, Blue Square 2027",
          "url": "https://internationaltheatredatabase.com/performances/3381"
        }
      ]
    }
  ],
  "customMusicals": [],
  "status": {
    "chicago": "done"
  },
  "selectedMusical": null,
  "episodes": [
    {
      "ep": "EP.01",
      "id": "chicago",
      "title": "시카고",
      "youtubeTitle": "30년째 빛나는 재즈와 진실 | 뮤지컬 시카고 2026",
      "status": "done",
      "approval": {
        "state": "approved",
        "label": "검수 승인",
        "by": "Mk",
        "quote": "딱좋네~",
        "at": "2026-12-20"
      },
      "finalVersion": "v4",
      "uploaded": false,
      "uploadNote": "meta_v4.json 기준 uploaded:false · 검수 승인 완료. 업로드 결과는 별도 확인.",
      "deliverables": {
        "video": "work/chicago_short/chicago_v4.mp4",
        "coverCheck": "work/chicago_short/cover_v4_check.png",
        "storyboard": "work/chicago_short/preview_storyboard_v4.png",
        "subtitlesEn": "work/chicago_short/chicago_v4_en.srt",
        "meta": "work/chicago_short/meta_v4.json",
        "buildScript": "work/chicago_short/build_chicago_v4.py"
      },
      "spec": {
        "durationSec": 31.7,
        "width": 1080,
        "height": 1920,
        "fps": 30,
        "videoCodec": "h264 High / yuv420p",
        "audioCodec": "aac 48000Hz 2ch",
        "narrationTempo": 1.2,
        "meanVolumeDb": -18.7,
        "maxVolumeDb": -3.1,
        "sizeBytes": 17322237,
        "sha256_16": "8d8b8505a6fa8759",
        "faststart": true
      },
      "hashtags": [
        "#뮤지컬시카고",
        "#시카고뮤지컬",
        "#AllThatJazz",
        "#RazzleDazzle",
        "#뮤지컬해설"
      ],
      "pinnedComment": "진실과 쇼 사이에서, 당신은 어느 쪽을 믿나요? ① 사실(Fact) ② 화려한 쇼(Show) ③ 쇼인 줄 알면서 본다",
      "checks": {
        "durationInRange27to32": true,
        "tempo": 1.2,
        "bannedWordsHits": 0,
        "monochromeNoirWithRedAccent": true,
        "posterNotReused": true,
        "englishSrt": true,
        "titleUnder35": true,
        "hashtagsCount": 5
      },
      "reviewHistory": [
        {
          "version": "v1",
          "at": "2026-12-20 17:40",
          "durationSec": 34.1,
          "summary": "첫 검수본 — 1924년 시카고 재판·금주법과 재즈 시대 → All That Jazz → Razzle Dazzle → 오늘날 여론에 대한 질문",
          "outcome": "보완",
          "feedback": "34.1초 → 30.6초로 다듬고 첫 썸네일 교체·시의성 재구성 → v2"
        },
        {
          "version": "v2",
          "at": "2026-12-20 17:50",
          "durationSec": 30.6,
          "summary": "첫 썸네일 교체(법정 vs 스마트폰 플래시) + 2026 LG아트센터 서울 시즌(12.22까지 조기예매 15%) 반영, 1924년 실화 무죄 판결 → All That Jazz → Razzle Dazzle → 오늘날 알고리즘·여론전",
          "outcome": "보완",
          "feedback": "첫 화면 카피·톤 보강 → v3"
        },
        {
          "version": "v3",
          "at": "2026-12-20 19:09",
          "durationSec": 30.6,
          "summary": "크림슨 레드+골드 스포트라이트 · '살인하고도 스타가 됐다?!' 카피 시도",
          "outcome": "폐기",
          "feedback": "자극적 카피·색 박스 → 포스터 톤 원칙에 맞게 v4에서 전면 폐기"
        },
        {
          "version": "v4",
          "at": "2026-12-20 19:24",
          "durationSec": 31.7,
          "summary": "흑백 누아르 + 시카고 레드 포스터 톤 · 자극적 문구 0건 · 1.2배속 · '한 가지' 표기 · 브로드웨이 리바이벌 30주년·2026 LG아트센터 서울",
          "outcome": "승인",
          "feedback": "Mk \"딱좋네~\" — 제작 표준 확정"
        }
      ]
    }
  ]
};

const LS = {
  custom: "km_custom_musicals",
  selected: "km_selected_musical",
  status: "km_status_",
  statusTs: "km_status_ts_"
};
const STATE_URL = "data/musical-state.json";

let currentFilter = "all";
let remoteState = null;
let remoteLoaded = false;

/* ---------- helpers ---------- */
function escapeHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[m]));
}
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const v = JSON.parse(raw);
    return v == null ? fallback : v;
  } catch (e) { return fallback; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}
function formatUpdated(s) {
  if (!s) return "";
  const d = new Date(s);
  if (isNaN(d.getTime())) return String(s);
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/* ---------- local (browser) state ---------- */
function getCustomMusicals() {
  const v = readJSON(LS.custom, []);
  return Array.isArray(v) ? v : [];
}
function saveCustomMusicals(arr) { writeJSON(LS.custom, arr); }

function getSelectedMusical() {
  const local = readJSON(LS.selected, null);
  if (local && local.id) return local;
  if (remoteState && remoteState.selectedMusical && remoteState.selectedMusical.id) return remoteState.selectedMusical;
  return null;
}
function setSelectedMusical(b) {
  writeJSON(LS.selected, {
    id: b.id, ep: b.ep, title: b.title, originalTitle: b.originalTitle || "",
    hook: b.hook || "", category: b.category || "", posterAccent: b.posterAccent || ""
  });
}
function getStatus(id) {
  try {
    const local = localStorage.getItem(LS.status + id);
    if (local) {
      const ts = Number(localStorage.getItem(LS.statusTs + id) || 0);
      const remoteTs = (remoteState && remoteState.updatedAt) ? Date.parse(remoteState.updatedAt) : 0;
      if (!remoteState || !remoteTs || (ts && ts > remoteTs)) return local;
    }
  } catch (e) {}
  if (remoteState && remoteState.status && remoteState.status[id]) return remoteState.status[id];
  return "queue"; // queue | priority | done
}
function setStatus(id, st) {
  try {
    localStorage.setItem(LS.status + id, st);
    localStorage.setItem(LS.statusTs + id, String(Date.now()));
  } catch (e) {}
  render();
}

/* ---------- remote state ---------- */
function normalizeStatusMap(st) {
  const out = {};
  if (Array.isArray(st)) {
    st.forEach(x => { if (x && x.id) out[x.id] = x.status || x.state || x.value || "queue"; });
  } else if (st && typeof st === "object") {
    Object.keys(st).forEach(k => {
      const v = st[k];
      if (typeof v === "string") out[k] = v;
      else if (v && typeof v.status === "string") out[k] = v.status;
    });
  }
  return out;
}
function normalizeState(j) {
  const base = DEFAULT_STATE || {};
  if (!j) return null;
  if (Array.isArray(j)) {
    return Object.assign({}, base, { musicals: j, customMusicals: [], status: {}, selectedMusical: null, updatedAt: null });
  }
  const state = {
    version: j.version || 1,
    updatedAt: j.updatedAt || j.updated_at || null,
    channel: j.channel || base.channel || null,
    mode: j.mode || base.mode || null,
    productionStandards: Array.isArray(j.productionStandards) ? j.productionStandards : (base.productionStandards || []),
    curationNote: j.curationNote || base.curationNote || "",
    musicals: Array.isArray(j.musicals) ? j.musicals : (Array.isArray(j.DEFAULT_MUSICALS) ? j.DEFAULT_MUSICALS : (base.musicals || [])),
    customMusicals: Array.isArray(j.customMusicals) ? j.customMusicals : [],
    status: normalizeStatusMap(j.status || j.statuses),
    selectedMusical: j.selectedMusical || null,
    episodes: Array.isArray(j.episodes) ? j.episodes : (base.episodes || [])
  };
  if (typeof state.selectedMusical === "string") {
    try { state.selectedMusical = JSON.parse(state.selectedMusical); } catch (e) { state.selectedMusical = null; }
  }
  return state;
}
async function fetchJSON(url) {
  const sep = url.indexOf("?") >= 0 ? "&" : "?";
  const r = await fetch(url + sep + "_=" + Date.now(), { cache: "no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}
async function loadRemoteState() {
  try {
    const j = await fetchJSON(STATE_URL);
    remoteState = normalizeState(j);
    if (remoteState) remoteState.loadedFrom = STATE_URL;
    return remoteState;
  } catch (e) { return null; }
}

/* ---------- derived data ---------- */
function normalizeMusical(b) {
  const palette = (Array.isArray(b.posterPalette) && b.posterPalette.length)
    ? b.posterPalette
    : ["#141213", "#F7F4EE", b.posterAccent || "#A31621"];
  const accent = b.posterAccent || palette[palette.length - 1] || "#A31621";
  return Object.assign({
    ep: "NEW",
    source: "custom",
    sourceLabel: "직접 추가",
    category: "뮤지컬",
    title: "(제목 없음)",
    originalTitle: "",
    composer: "",
    posterAccent: accent,
    posterPalette: palette,
    posterTone: "",
    firstFrameIdea: "",
    hook: "",
    summary: "",
    whyNow: "",
    signatureNumbers: [],
    performance: null,
    sources: []
  }, b, { posterAccent: accent, posterPalette: palette });
}
function baseMusicals() {
  if (remoteState && Array.isArray(remoteState.musicals) && remoteState.musicals.length) return remoteState.musicals;
  return (DEFAULT_STATE && DEFAULT_STATE.musicals) || [];
}
function allMusicals() {
  // 순서: 로컬 직접 추가 → 원격 직접 추가 → 기본 큐레이션(EP.01 시카고 + 추천 6편)
  const lists = [
    ...getCustomMusicals(),
    ...((remoteState && remoteState.customMusicals) || []),
    ...baseMusicals()
  ];
  const seen = new Set();
  const out = [];
  for (const raw of lists) {
    if (!raw || !raw.id || seen.has(raw.id)) continue;
    seen.add(raw.id);
    out.push(normalizeMusical(raw));
  }
  return out;
}
function getEpisodes() {
  if (remoteState && Array.isArray(remoteState.episodes) && remoteState.episodes.length) return remoteState.episodes;
  return (DEFAULT_STATE && DEFAULT_STATE.episodes) || [];
}
function getEpisodeFor(id) {
  return getEpisodes().find(e => e.id === id) || null;
}
function getStandards() {
  if (remoteState && Array.isArray(remoteState.productionStandards) && remoteState.productionStandards.length) return remoteState.productionStandards;
  return (DEFAULT_STATE && DEFAULT_STATE.productionStandards) || [];
}
function getMode() {
  if (remoteState && remoteState.mode) return remoteState.mode;
  return (DEFAULT_STATE && DEFAULT_STATE.mode) || {};
}
function getChannel() {
  if (remoteState && remoteState.channel) return remoteState.channel;
  return (DEFAULT_STATE && DEFAULT_STATE.channel) || { name: "김음악", handle: "@김음악7" };
}

/* ---------- header / summary ---------- */
function updateSyncNote() {
  const el = document.getElementById("sync-note");
  if (!el) return;
  if (remoteState) {
    const when = formatUpdated(remoteState.updatedAt);
    el.textContent = "GitHub 동기화 · " + (remoteState.loadedFrom || STATE_URL) + (when ? " · " + when : "");
  } else if (remoteLoaded) {
    el.textContent = "GitHub 데이터를 못 불러와 내장 기본 목록으로 표시 중 · 수정분은 이 브라우저 localStorage에 저장";
  }
}
function renderHeaderBits() {
  const ch = getChannel();
  const handle = document.getElementById("channel-handle");
  if (handle && ch && ch.handle) handle.textContent = ch.handle + (ch.name ? " · " + ch.name : "");
  const badge = document.getElementById("mode-badge");
  const mode = getMode();
  if (badge && mode) {
    badge.textContent = (mode.auto_upload ? "자동배포 모드" : "검수 후 배포 모드") + " · auto_upload: " + String(!!mode.auto_upload);
    if (mode.auto_upload) {
      badge.style.color = "var(--done-ink)";
      badge.style.background = "var(--done-bg)";
      badge.style.borderColor = "var(--done-ink)";
    }
  }
}
function renderPipeSummary() {
  const mode = getMode();
  const flowEl = document.getElementById("pipe-flow");
  if (flowEl) {
    const steps = Array.isArray(mode.flow) ? mode.flow : [];
    flowEl.innerHTML = steps.map((f, i) =>
      `${i ? '<span class="pipe-arrow">→</span>' : ""}<span class="pipe-step"><strong>${escapeHtml(f.time || "")}</strong> ${escapeHtml(f.icon || "")} ${escapeHtml(f.title || "")}</span>`
    ).join("");
  }
  const chipsEl = document.getElementById("pipe-chips");
  if (chipsEl) {
    const chips = [
      "🎨 포스터 톤 흑백/포인트 컬러",
      "🚫 자극적 단어 0건",
      "⚡ 1.2배속(atempo 1.20)",
      "✍️ \"한 가지\" 표기",
      mode.auto_upload ? "📤 자동배포" : "🔎 auto_upload: false — 오전 검수 후 배포"
    ];
    chipsEl.innerHTML = chips.map(c => `<span class="pipe-chip">${escapeHtml(c)}</span>`).join("");
  }
}

/* ---------- cards ---------- */
function renderEpisode(ep) {
  const approval = ep.approval || {};
  const spec = ep.spec || {};
  const checks = ep.checks || {};
  const history = Array.isArray(ep.reviewHistory) ? ep.reviewHistory : [];
  const histHtml = history.map(h => {
    const cls = h.outcome === "승인" ? "approved" : (h.outcome === "폐기" ? "dropped" : "");
    const outCls = h.outcome === "승인" ? "ok" : (h.outcome === "폐기" ? "no" : "");
    return `<li class="tl-item ${cls}">
      <div class="tl-top">
        <span class="tl-ver">${escapeHtml(h.version)}</span>
        <span class="tl-time">${escapeHtml(h.at)}</span>
        <span class="tl-out ${outCls}">${escapeHtml(h.outcome || "")}</span>
        ${h.durationSec != null ? `<span class="tl-time">${escapeHtml(h.durationSec)}초</span>` : ""}
      </div>
      <div class="tl-desc">${escapeHtml(h.summary || "")}</div>
      ${h.feedback ? `<div class="tl-fb">${escapeHtml(h.feedback)}</div>` : ""}
    </li>`;
  }).join("");

  const checkChips = [];
  if (checks.durationInRange27to32) checkChips.push(`길이 ${spec.durationSec != null ? spec.durationSec : "-"}초`);
  if (spec.narrationTempo || checks.tempo) checkChips.push(`${spec.narrationTempo || checks.tempo}배속`);
  if (checks.bannedWordsHits === 0) checkChips.push("자극적 단어 0건");
  if (checks.monochromeNoirWithRedAccent) checkChips.push("흑백+포인트 컬러");
  if (checks.posterNotReused) checkChips.push("포스터 도용·크롭 0");
  if (checks.englishSrt) checkChips.push("영문 자막 .srt");
  if (checks.titleUnder35) checkChips.push("제목 35자 이내");
  if (checks.hashtagsCount) checkChips.push(`해시태그 ${checks.hashtagsCount}개`);
  if (spec.width && spec.height && spec.fps) checkChips.push(`${spec.width}×${spec.height} · ${spec.fps}fps`);

  const files = ep.deliverables
    ? Object.keys(ep.deliverables).map(k => `<div>${escapeHtml(k)}: ${escapeHtml(ep.deliverables[k])}</div>`).join("")
    : "";

  return `<div class="episode-box">
    <div class="episode-head">
      <span class="ep-badge">${escapeHtml(ep.ep || "EP")} 검수 이력 · 최종 ${escapeHtml(ep.finalVersion || "-")}</span>
      <span class="status-pill live">${escapeHtml(approval.label || "검수 완료")}${approval.quote ? ` · “${escapeHtml(approval.quote)}”` : ""}</span>
    </div>
    <div class="ep-spec">${escapeHtml(spec.width || "-")}×${escapeHtml(spec.height || "-")} · ${escapeHtml(spec.fps || "-")}fps · ${escapeHtml(spec.durationSec != null ? spec.durationSec : "-")}초 · ${escapeHtml(spec.narrationTempo != null ? spec.narrationTempo : "-")}배속 · ${escapeHtml(spec.videoCodec || "")}</div>
    ${ep.youtubeTitle ? `<div class="ep-spec">제목: ${escapeHtml(ep.youtubeTitle)}</div>` : ""}
    <ol class="timeline">${histHtml}</ol>
    <div class="ep-meta">${checkChips.map(c => `<span class="ep-check">✓ ${escapeHtml(c)}</span>`).join("")}</div>
    ${ep.pinnedComment ? `<div class="cast-line"><strong>고정댓글</strong> ${escapeHtml(ep.pinnedComment)}</div>` : ""}
    ${ep.uploadNote ? `<div class="cast-line"><strong>업로드</strong> ${escapeHtml(ep.uploadNote)}</div>` : ""}
    ${files ? `<div class="ep-files">${files}</div>` : ""}
  </div>`;
}

function perfPillClass(perf) {
  if (!perf) return "";
  if (perf.statusTone) return perf.statusTone;
  const s = String(perf.status || "");
  if (s.indexOf("공연 중") >= 0) return "live";
  if (s.indexOf("예고") >= 0 || s.indexOf("임박") >= 0) return "wait";
  return "";
}

function sourcesHtml(b) {
  if (!Array.isArray(b.sources) || !b.sources.length) return "";
  const items = b.sources.map(s =>
    `<a href="${escapeHtml(s.url || "#")}" target="_blank" rel="noopener">${escapeHtml(s.name || s.url || "")}</a>`
  ).join("<br>");
  return `<details class="sources-details"><summary>출처 보기 (${b.sources.length})</summary><div class="sources-list">${items}</div></details>`;
}

function buildCard(b) {
  const st = getStatus(b.id);
  const sel = getSelectedMusical();
  const isSel = sel && sel.id === b.id;
  const ep = getEpisodeFor(b.id);
  const accent = b.posterAccent || "#A31621";
  const palette = Array.isArray(b.posterPalette) && b.posterPalette.length ? b.posterPalette : ["#141213", "#F7F4EE", accent];
  const perf = b.performance && typeof b.performance === "object" ? b.performance : null;

  const card = document.createElement("article");
  card.className = "card" + (st === "priority" ? " priority" : "") + (st === "done" ? " done" : "") + (ep ? " wide" : "");

  const nums = (Array.isArray(b.signatureNumbers) ? b.signatureNumbers : [])
    .map(n => `<span class="num-chip">${escapeHtml(n)}</span>`).join("");

  card.innerHTML = `
    <div class="palette-bar" aria-hidden="true">${palette.map(c => `<span style="background:${escapeHtml(c)}"></span>`).join("")}</div>
    <div class="card-top">
      <span class="ep-badge">${escapeHtml(b.ep || "NEW")} · ${escapeHtml(b.category || "뮤지컬")}</span>
      <span class="src-tag">${escapeHtml(b.sourceLabel || (b.source === "custom" ? "직접 추가" : "추천"))}</span>
    </div>
    <div class="musical-head">
      <div class="musical-title">${escapeHtml(b.title)}${b.originalTitle ? `<span class="orig-title">${escapeHtml(b.originalTitle)}</span>` : ""}${isSel ? ' <span class="sel-mark">선택됨</span>' : ""}</div>
      ${b.composer ? `<div class="musical-meta">${escapeHtml(b.composer)}</div>` : ""}
    </div>
    ${perf ? `<div class="perf-line">
      <span class="perf-pill ${escapeHtml(perfPillClass(perf))}">${escapeHtml(perf.status || "")}</span>
      ${perf.period ? `<span class="perf-period">${escapeHtml(perf.period)}</span>` : ""}
      ${perf.venue ? `<span class="perf-venue">· ${escapeHtml(perf.venue)}</span>` : ""}
    </div>` : ""}
    ${b.hook ? `<div class="hook-box" style="border-left-color:${escapeHtml(accent)}">"${escapeHtml(b.hook)}"</div>` : ""}
    ${b.summary ? `<p class="summary">${escapeHtml(b.summary)}</p>` : ""}
    ${b.whyNow ? `<div class="why-now"><strong>지금 볼 이유</strong> · ${escapeHtml(b.whyNow)}</div>` : ""}
    ${nums ? `<div class="num-chips" aria-label="대표 넘버">${nums}</div>` : ""}
    ${perf && perf.cast ? `<p class="cast-line"><strong>캐스팅</strong> ${escapeHtml(perf.cast)}</p>` : ""}
    ${perf && perf.note ? `<p class="cast-line"><strong>공연 메모</strong> ${escapeHtml(perf.note)}</p>` : ""}
    ${ep ? renderEpisode(ep) : ""}
    ${sourcesHtml(b)}
    <div class="card-actions">
      <div class="status-group">
        <button type="button" class="st-btn ${st === "queue" ? "active-queue" : ""}" data-st="queue">대기</button>
        <button type="button" class="st-btn ${st === "priority" ? "active-priority" : ""}" data-st="priority">오늘 우선</button>
        <button type="button" class="st-btn ${st === "done" ? "active-done" : ""}" data-st="done">제작 완료</button>
        ${b.source === "custom" ? `<button type="button" class="del-btn" data-del="${escapeHtml(b.id)}">삭제</button>` : ""}
      </div>
      <button type="button" class="send-link ${isSel ? "selected" : ""}" data-copy="${escapeHtml(b.id)}">제작 요청 문구 복사</button>
    </div>
  `;

  card.querySelectorAll(".st-btn").forEach(btn => {
    btn.addEventListener("click", () => setStatus(b.id, btn.dataset.st));
  });
  return card;
}

/* ---------- standards panel ---------- */
function renderStandardsPanel() {
  const panel = document.getElementById("standards-panel");
  if (!panel) return;
  const stds = getStandards();
  const mode = getMode();
  const flow = Array.isArray(mode.flow) ? mode.flow : [];

  const flowHtml = flow.map(f => `
    <div class="flow-step">
      <div class="flow-time">${escapeHtml(f.time || "")}</div>
      <div class="flow-icon">${escapeHtml(f.icon || "")}</div>
      <div class="flow-title">${escapeHtml(f.title || "")}</div>
      <div class="flow-desc">${escapeHtml(f.desc || "")}</div>
    </div>`).join('<div class="pipe-arrow" style="align-self:center">→</div>');

  const stdHtml = stds.map(s => `
    <article class="std-card">
      <div class="std-icon">${escapeHtml(s.icon || "")}</div>
      <div class="std-label">${escapeHtml(s.label || "")}</div>
      <div class="std-value">${escapeHtml(s.value || "")}</div>
      <p class="std-detail">${escapeHtml(s.detail || "")}</p>
    </article>`).join("");

  panel.innerHTML = `
    <div class="an-block">
      <h2 class="an-block-title">🎬 매일 04:20 제작 파이프라인 <span class="an-updated">${escapeHtml(mode.schedule || "")}</span></h2>
      <div class="flow">${flowHtml}</div>
      <div class="rnd-next"><strong>배포 모드:</strong> ${escapeHtml(mode.label || "")} · <code>auto_upload: ${escapeHtml(String(!!mode.auto_upload))}</code> — ${escapeHtml(mode.autoDeployNote || "")}</div>
    </div>
    <div class="an-block">
      <h2 class="an-block-title">🎨 제작 표준 <span class="an-updated">Mk 확정 2026-12-20 · 〈시카고〉 v4 기준</span></h2>
      <div class="std-grid">${stdHtml}</div>
    </div>
    <div class="an-block">
      <h2 class="an-block-title">🔄 GitHub <code>data/musical-state.json</code> 동기화 안내</h2>
      <ol class="guide-list">
        <li><strong>이 브라우저 임시 저장</strong>: 우선순위(대기·오늘 우선·제작 완료)와 직접 추가한 뮤지컬은 먼저 <code>localStorage</code>에 저장됩니다 (<code>km_status_&lt;id&gt;</code>, <code>km_custom_musicals</code>, <code>km_selected_musical</code>).</li>
        <li><strong>GitHub 영구 반영</strong>: 아래 <strong>내 변경분 JSON 복사</strong>를 눌러 럭키에게 붙여넣거나, <code>data/musical-state.json</code>의 <code>customMusicals</code>와 <code>status</code>에 같은 내용을 넣고 <code>git push</code>합니다. 페이지가 열릴 때 이 파일을 <code>fetch</code>하므로 모든 기기에서 동일하게 보입니다.</li>
        <li><strong>상태 값</strong>: <code>"queue"</code>(대기) · <code>"priority"</code>(오늘 우선 — 다음 04:20 제작에서 최우선 선정) · <code>"done"</code>(제작 완료).</li>
        <li><strong>직접 추가 필드</strong>: <code>{ id, ep, source:"custom", sourceLabel, category, title, originalTitle, composer, posterAccent, posterPalette, hook, summary, whyNow, performance:{status,period,venue}, signatureNumbers, sources }</code>.</li>
        <li><strong>제작 스케줄</strong>: 매일 04:20 KST <code>🎭 김음악 뮤지컬 매일 제작·검수</code> — 당분간 <code>auto_upload: false</code>(오전 검수 후 배포).</li>
      </ol>
      <button type="button" class="btn-ghost" id="btn-export-2">내 변경분 JSON 복사 (GitHub 동기화)</button>
    </div>
  `;
  const b2 = document.getElementById("btn-export-2");
  if (b2) b2.addEventListener("click", exportSyncPayloadToClipboard);
}

/* ---------- render ---------- */
function updateFooterNote() {
  const note = document.getElementById("footer-note");
  if (!note) return;
  const sel = getSelectedMusical();
  if (sel && sel.title) {
    const st = getStatus(sel.id);
    const label = st === "done" ? "제작 완료" : st === "priority" ? "오늘 우선" : "대기";
    note.innerHTML = `선택됨: <strong>${escapeHtml(sel.ep || "")} 《${escapeHtml(sel.title)}》</strong> · ${label} — 아래 버튼으로 제작 요청 문구를 복사하세요`;
  } else {
    note.innerHTML = `뮤지컬 카드의 <strong>제작 요청 문구 복사</strong>를 누르면 럭키에게 붙여넣을 요청 문구가 복사됩니다.`;
  }
}

function render() {
  renderHeaderBits();
  renderPipeSummary();
  updateSyncNote();

  const panel = document.getElementById("standards-panel");
  const grid = document.getElementById("musical-grid");
  const toggleAdd = document.getElementById("toggle-add");
  const addBox = document.getElementById("add-box");

  if (currentFilter === "standards") {
    if (panel) { panel.classList.add("open"); renderStandardsPanel(); }
    if (grid) grid.style.display = "none";
    if (toggleAdd) toggleAdd.style.display = "none";
    if (addBox) addBox.classList.remove("open");
    updateFooterNote();
    return;
  }
  if (panel) panel.classList.remove("open");
  if (grid) grid.style.display = "";
  if (toggleAdd) toggleAdd.style.display = "";

  const musicals = allMusicals();
  let queueCnt = 0, priorityCnt = 0, doneCnt = 0;
  musicals.forEach(b => {
    const st = getStatus(b.id);
    if (st === "done") doneCnt++;
    else if (st === "priority") priorityCnt++;
    else queueCnt++;
  });
  document.getElementById("cnt-total").textContent = musicals.length;
  document.getElementById("cnt-queue").textContent = queueCnt;
  document.getElementById("cnt-priority").textContent = priorityCnt;
  document.getElementById("cnt-done").textContent = doneCnt;
  updateFooterNote();

  const filtered = musicals.filter(b => {
    const st = getStatus(b.id);
    if (currentFilter === "rec") return b.source === "rec";
    if (currentFilter === "custom") return b.source === "custom";
    if (currentFilter === "priority") return st === "priority";
    if (currentFilter === "done") return st === "done";
    return true;
  });

  grid.innerHTML = "";
  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-note";
    empty.textContent = currentFilter === "priority"
      ? "아직 '오늘 우선'으로 지정한 뮤지컬이 없어요. 카드에서 [오늘 우선]을 눌러 보세요."
      : currentFilter === "custom"
        ? "직접 추가한 뮤지컬이 아직 없어요. 오른쪽 [+ 뮤지컬 직접 추가]로 좋아하는 작품을 넣어 보세요."
        : "표시할 뮤지컬이 없어요.";
    grid.appendChild(empty);
    return;
  }
  filtered.forEach(b => grid.appendChild(buildCard(b)));
}

/* ---------- copy helpers ---------- */
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}
function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.top = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
}
function copyText(text, toastMsg) {
  const msg = toastMsg || "복사됨! 럭키에게 붙여넣어 주세요";
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(
      () => showToast(msg),
      () => { fallbackCopy(text); showToast(msg); }
    );
  } else {
    fallbackCopy(text);
    showToast(msg);
  }
}

function productionRequest(b) {
  const perf = b.performance && typeof b.performance === "object" ? b.performance : null;
  const perfText = perf && perf.period
    ? ` 공연 정보: ${perf.period}${perf.venue ? " · " + perf.venue : ""}.`
    : "";
  return `김음악 채널(${getChannel().handle || "@김음악7"})에 《${b.title}》 뮤지컬 쇼츠 1편 만들어서 검수본 보여주세요. 한 줄 메시지: "${b.hook || ""}".${perfText} 포스터 톤: 흑백/포인트 컬러(${b.posterAccent || "대표색"}) · 자극적 단어 금지 · 1.2배속 · "한 가지" 표기 · auto_upload: false (오전 검수 후 배포).`;
}

function buildSyncPayload() {
  const localCustom = getCustomMusicals();
  const remoteCustom = (remoteState && remoteState.customMusicals) || [];
  const seen = new Set();
  const customMusicals = [];
  [...localCustom, ...remoteCustom].forEach(b => {
    if (!b || !b.id || seen.has(b.id)) return;
    seen.add(b.id);
    customMusicals.push(b);
  });
  const status = {};
  allMusicals().forEach(b => { status[b.id] = getStatus(b.id); });
  return {
    updatedAt: new Date().toISOString(),
    customMusicals,
    status
  };
}
function exportSyncPayloadToClipboard() {
  const payload = buildSyncPayload();
  copyText(JSON.stringify(payload, null, 2), "동기화 JSON 복사됨 — 럭키에게 붙여넣어 주세요");
}

/* ---------- events ---------- */
document.getElementById("tabs").addEventListener("click", e => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  render();
});

document.getElementById("toggle-add").addEventListener("click", () => {
  document.getElementById("add-box").classList.toggle("open");
});

document.getElementById("btn-export").addEventListener("click", exportSyncPayloadToClipboard);

document.getElementById("btn-add-save").addEventListener("click", () => {
  const title = document.getElementById("in-title").value.trim();
  if (!title) { showToast("뮤지컬 제목을 입력해 주세요"); return; }
  const composer = document.getElementById("in-composer").value.trim();
  const category = document.getElementById("in-category").value.trim() || "뮤지컬";
  const perfText = document.getElementById("in-performance").value.trim();
  const accent = document.getElementById("in-accent").value || "#A31621";
  const hook = document.getElementById("in-hook").value.trim() || `${title}에서 건진 오늘의 한 줄`;
  const summary = document.getElementById("in-summary").value.trim() || "쇼츠 제작 시 핵심 줄거리와 대표 넘버를 정리해 담습니다.";
  const custom = getCustomMusicals();
  const id = "custom-" + Date.now();
  custom.unshift({
    id,
    ep: "NEW",
    source: "custom",
    sourceLabel: "직접 추가",
    category,
    title,
    originalTitle: "",
    composer: composer || "직접 추가",
    posterAccent: accent,
    posterPalette: ["#141213", "#F7F4EE", accent],
    hook,
    summary,
    whyNow: perfText ? perfText : "",
    performance: perfText ? { status: "직접 메모", statusTone: "", period: perfText, venue: "", cast: "", note: "" } : null,
    signatureNumbers: [],
    sources: []
  });
  saveCustomMusicals(custom);
  try {
    localStorage.setItem(LS.status + id, "priority");
    localStorage.setItem(LS.statusTs + id, String(Date.now()));
  } catch (e) {}
  ["in-title", "in-composer", "in-category", "in-performance", "in-hook", "in-summary"].forEach(k => {
    document.getElementById(k).value = "";
  });
  document.getElementById("in-accent").value = "#A31621";
  document.getElementById("add-box").classList.remove("open");
  showToast("추가 완료 · 오늘 우선으로 지정했어요");
  render();
});

document.getElementById("musical-grid").addEventListener("click", e => {
  const del = e.target.closest("[data-del]");
  if (del) {
    const id = del.dataset.del;
    const b = allMusicals().find(x => x.id === id);
    if (b && window.confirm(`《${b.title}》을(를) 이 브라우저 목록에서 삭제할까요?`)) {
      saveCustomMusicals(getCustomMusicals().filter(x => x.id !== id));
      try {
        localStorage.removeItem(LS.status + id);
        localStorage.removeItem(LS.statusTs + id);
      } catch (err) {}
      render();
    }
    return;
  }
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;
  const b = allMusicals().find(x => x.id === btn.dataset.copy);
  if (!b) return;
  setSelectedMusical(b);
  copyText(productionRequest(b), "제작 요청 문구 복사됨! 럭키에게 붙여넣어 주세요");
  render();
});

document.getElementById("copy-next").addEventListener("click", () => {
  const musicals = allMusicals();
  const sel = getSelectedMusical();
  const pick = musicals.find(b => getStatus(b.id) === "priority")
    || (sel && musicals.find(b => b.id === sel.id && getStatus(b.id) !== "done"))
    || musicals.find(b => getStatus(b.id) !== "done");
  if (!pick) { showToast("대기 중인 뮤지컬이 없어요"); return; }
  setSelectedMusical(pick);
  copyText(productionRequest(pick), "다음 1편 제작 요청 문구 복사됨!");
  render();
});

/* ---------- init ---------- */
render();
loadRemoteState().then(() => {
  remoteLoaded = true;
  render();
});

/* pipeline summary hero → standards tab */
(function () {
  const perf = document.getElementById("pipe-summary");
  if (!perf) return;
  function openStandards() {
    currentFilter = "standards";
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.filter === "standards"));
    render();
    const panel = document.getElementById("standards-panel");
    if (panel && panel.scrollIntoView) panel.scrollIntoView({ block: "start", behavior: "smooth" });
  }
  perf.addEventListener("click", openStandards);
  perf.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStandards(); }
  });
})();
