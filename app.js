/* ============================================================
   배경윤 — 포트폴리오 2026
   프로젝트 상세 데이터 + 인터랙션
   (수치 출처: smilegate-지원/경력기술서_1차_보완본.md · build_real_portfolio.py ·
    노션 포트폴리오 4번 '청소년 사회 참여 활성화' 페이지 원문)
   ============================================================ */

const PROJECTS = {
  careeron: {
    tag: '기업 사회공헌 · 게임형 교구',
    title: '신한 커리어온 4기',
    meta: {
      org: '마이온컴퍼니 기업사업팀',
      role: '파트장 · 사업 기획·운영 총괄',
      period: '2024.01 — 2025.01'
    },
    images: [
      { src: 'assets/w1.webp', w: 886, h: 494, alt: '직업계고 학생들이 테이블에 둘러앉아 취업역량 교육 활동지를 작성하는 현장.', caption: '전국 직업계고 88개교 · 2,600명 대상 오프라인 취업역량 교육' },
      { src: 'assets/w1b.webp', w: 1200, h: 669, alt: '강점 기반 면접을 주제로 한 취업 교안 슬라이드.', caption: '컨설턴트용 취업 교안 — 강점 기반 면접' },
      { src: 'assets/w1c.webp', w: 1280, h: 720, alt: '온라인 기초교육 영상 화면. 조리 직무를 소개하는 구성.', caption: '온라인 기초교육 영상' }
    ],
    sections: [
      {
        en: 'Background', ko: '배경',
        body: '신한은행 사회공헌사업 ‘신한 커리어온’은 전국 직업계고 88개교, 학생 2,600명을 대상으로 1년 과정의 취업역량 교육을 운영하는 사업입니다. 발주처인 신한은행과 88개교, 컨설턴트, 외부 심사위원이 같은 일정과 평가 기준으로 움직여야 했습니다.'
      },
      {
        en: 'Problem', ko: '과제',
        body: '88개교의 학사일정이 제각각이라 회차를 맞추는 일이 가장 먼저 걸렸습니다. 또 강사와 컨설턴트가 바뀌어도 진행이 달라지지 않도록 표준 가이드가 필요했습니다.'
      },
      {
        en: 'My Role', ko: '역할',
        body: '마이온컴퍼니 기업사업팀 파트장으로 사업 기획과 운영을 총괄했습니다. 일정과 평가 기준 조율, 참여 교구 기획, 온라인 멘토링, 대회·시상식 운영까지 담당했습니다.'
      },
      {
        en: 'Approach', ko: '접근',
        list: [
          '발주처와 88개교, 컨설턴트, 외부 심사위원의 일정과 평가 기준을 한자리에서 조율했습니다',
          '88개교 학사일정에 맞춰 강사용 진행 가이드를 표준화했습니다',
          '‘통장 모양 워크시트’처럼 학생이 직접 손으로 하는 게임형 교구를 기획했습니다',
          '노션과 온라인 운영 플랫폼으로 참여 인원과 진행률을 실시간으로 관리했습니다',
          '온라인 1:1 멘토링 400명과 취업 포트폴리오 대회·시상식 300명 운영을 총괄했습니다'
        ]
      },
      {
        en: 'Result', ko: '결과',
        stats: [
          ['88개교', '전국 직업계고 참여'],
          ['2,600명', '오프라인 프로그램 · 만족도 4.7'],
          ['400명', '온라인 1:1 멘토링 · 만족도 4.9'],
          ['300명', '포트폴리오 대회·시상식 · 만족도 4.9']
        ],
        note: '만족도는 5.0 만점 기준입니다.'
      },
      {
        en: 'Learnings', ko: '배운 점',
        body: '이해관계자가 많을수록 일정과 평가 기준을 먼저 맞춰 두는 게 일의 절반이라는 걸 배웠습니다. 거기에 참여자가 직접 몰입하는 교구를 얹으니, 규모가 커져도 만족도(4.7~4.9점)는 지켜졌습니다.'
      }
    ],
    link: {
      label: 'FUNding · 파트너십',
      text: '기존 FUNding의 퀘스트·파트너십 구조에, 88개교와 컨설턴트·심사위원을 조율하며 쌓은 다자간 일정·기준 관리 역량을 보태겠습니다. 나아가 학교·지역기관 연계 확장과 파트너사(희망파트너)별 맞춤형 성과 리포트를 정교하게 다듬어 재참여로 잇겠습니다.'
    }
  },

  itsupporters: {
    tag: '디지털 격차 해소 · 운영 체계',
    title: 'KT 사회공헌 ‘IT서포터즈’ 전남·전북',
    meta: {
      org: 'kt cs 교육컨설팅사업팀',
      role: '대리 · 전남·전북 교육 운영 담당',
      period: '2025.05 — 현재 (재직 중)'
    },
    images: [
      { src: 'assets/w2a.webp', w: 1600, h: 900, alt: 'KT IT서포터즈 AI 활용·윤리 교육 현장. 학생이 직접 만든 AI 서비스를 발표하고 있다. 얼굴은 블러 처리되어 있다.', caption: '학생이 직접 만든 AI 서비스 발표 — AI 활용·윤리 교육' },
      { src: 'assets/w2b.webp', w: 1600, h: 900, alt: 'KT IT서포터즈 교육 현장. 강사가 화면 앞에서 수업하고 학생들이 손을 들고 참여하고 있다. 얼굴은 블러 처리되어 있다.', caption: '전남·전북 학교 현장 교육 — 손들고 참여하는 수업' }
    ],
    sections: [
      {
        en: 'Background', ko: '배경',
        body: 'KT 사회공헌 ‘IT서포터즈’는 전남·전북 지역 아동·청소년·시니어를 대상으로 디지털 격차 해소 교육을 운영하는 사업입니다. 2025년 기준 연간 교육 6,632회, 참여 144,867명 규모입니다.'
      },
      {
        en: 'Problem', ko: '과제',
        body: '교육청과 학교, 지역 기관의 일정과 수요를 맞춰 회차·강사·교구를 배정하는 일이 운영의 대부분이었습니다. 여기에 반복되는 행정과 보고가 붙었습니다.'
      },
      {
        en: 'My Role', ko: '역할',
        body: 'kt cs 교육컨설팅사업팀 대리로 전남·전북 교육 운영을 담당하고 있습니다.'
      },
      {
        en: 'Approach', ko: '접근',
        list: [
          '전남·전북 교육청과 학교, 지역 기관의 연락 창구를 한 곳으로 모았습니다',
          '지역 학사일정과 기관 수요에 맞춰 회차·강사·교구를 배정했습니다',
          '전문 강사를 모집–교육–시범강의–배정–피드백 5단계로 관리하는 기준을 세웠습니다',
          '스마트폰 활용, 보이스피싱 예방, AI 코딩 교안을 현장에 맞게 표준화했습니다',
          '스티비 대량 발송과 구글 시트로 명단·설문·진행률을 한 화면에서 관리했습니다'
        ]
      },
      {
        en: 'Result', ko: '결과',
        stats: [
          ['6,632회', '2025년 연간 교육'],
          ['144,867명', '2025년 연간 참여'],
          ['92%', '행정·보고 시간 단축'],
          ['5단계', '강사 모집–피드백 관리']
        ],
        note: '반복 행정·보고 소요 시간 6시간 → 30분(약 92% 단축). 2025년 기준 수치입니다.'
      },
      {
        en: 'Learnings', ko: '배운 점',
        body: '강사 역량도 중요하지만, 현장에서 소통이 끊기지 않고 교육 효과가 남으려면 탄탄한 운영 체계가 먼저라는 걸 배웠습니다. 없던 강사 매뉴얼을 만들고 스티비 메일 발송과 교구 체크 구글 시트를 갖춰 두니, 회차가 쌓여도 빠지는 일 없이 교육이 돌아갔습니다. 사회공헌은 사회적 책임을 지는 일이면서, 회사가 어떤 곳인지가 같이 보이는 일이기도 합니다. KT가 디지털 격차 해소에 코딩, 보이스피싱 예방, AI 수업을 붙여 통신사다운 색을 낸 것처럼, 회사의 결이 묻어나는 사업을 기획하는 게 중요하다는 걸 배웠습니다.'
      }
    ],
    link: {
      label: '운영 · 신규 제안',
      text: '강사 매뉴얼·스티비 메일·구글 시트 체크 체계를 구축해 6,632회 교육을 굴린 경험으로, 기존 캠페인·봉사단(호프 크리에이터 등)의 전국 단위 운영 품질을 뒷받침하겠습니다. 또한 KT 현장에서 검증한 AI 윤리·보이스피싱 예방 등 디지털 안전 교육 콘텐츠를 기존 창의 프로그램에 접목하는 방향도 제안하고 싶습니다.'
    }
  },

  dreamstart: {
    tag: '지역사회 · 자원 연계',
    title: '드림스타트 종결 아동 18개 기관 자원 연계',
    meta: {
      org: '구립서초유스센터 청소년사업팀',
      role: '사원 · 맞춤형 지원사업 기획·운영',
      period: '재직 2018.01 — 2023.02 · 사업 2019.01 — 2022.12'
    },
    images: [
      { src: 'assets/w3.webp', w: 1200, h: 675, alt: '청소년이 태블릿에 필기를 하며 활동에 참여하고 있다. 얼굴은 블러 처리되어 있다.', caption: '드림스타트 종결 아동 맞춤형 지원 프로그램 활동' },
      { src: 'assets/w3b.webp', w: 595, h: 842, top: true, alt: '도전! 진로 드림 챌린지 프로그램 참여 안내 포스터.', caption: '‘드림 챌린지’ 참여 안내' },
      { src: 'assets/w3c.webp', w: 1100, h: 610, alt: '청소년 진로 카이드북 표지와 구성 안내.', caption: '진로 카이드북' }
    ],
    sections: [
      {
        en: 'Background', ko: '배경',
        body: '서초구 아동청소년분과는 구청과 복지기관, 학교 실무자가 매달 모여 아동·청소년 사안을 논의하는 자리였습니다. 이 회의와 네트워킹에서 만 13세 드림스타트 종결 아동이 이후 서비스에서 빠지는 지점이 보였습니다.'
      },
      {
        en: 'Problem', ko: '과제',
        body: '드림스타트 지원이 끝난 뒤에 어디서 도움을 받을 수 있는지가 정해져 있지 않았습니다. 한 기관이 떠안을 일이 아니라 분과 유관기관이 함께 맡는 구조가 필요했습니다.'
      },
      {
        en: 'My Role', ko: '역할',
        body: '구립서초유스센터 청소년사업팀 사원으로 드림스타트 종결 아동 맞춤형 지원사업을 맡았습니다.'
      },
      {
        en: 'Approach', ko: '접근',
        list: [
          '분과 월례회의와 네트워킹에서 지원 공백을 확인했습니다',
          '구청과 복지기관, 학교 등 분과 유관기관과 함께 18개 기관·자원을 연결했습니다',
          '보호·치유·자립 단계에서 지원이 비는 지점을 먼저 짚었습니다',
          '기존 서비스로 채울 수 있는 부분과 추가 후원이 필요한 부분을 나눴습니다',
          '드림스타트 종결 이후에 필요한 맞춤형 프로그램을 기획하고 운영했습니다'
        ]
      },
      {
        en: 'Result', ko: '결과',
        stats: [
          ['18개', '분과 유관기관과 공동 연계한 기관·자원'],
          ['98%', '참여 아동 자립 역량·자신감 향상 응답'],
          ['만 13세', '드림스타트 종결 시점'],
          ['4년', '맞춤형 지원사업 담당 (2019—2022)']
        ],
        note: '18개 기관 연계는 서초구 아동청소년분과 회의와 네트워킹에서 분과 기관들과 함께한 것입니다.'
      },
      {
        en: 'Learnings', ko: '배운 점',
        body: '지원은 한 번 주고 끝나면 다음이 없습니다. 분과 실무자들과 매달 만나 아동별 현황을 다시 살피고, 18개 기관 자원이 끊기지 않게 이어 주는 구조가 있어야 한다는 걸 이 사업에서 배웠습니다.'
      }
    ],
    link: {
      label: 'FUNding · 신규 제안',
      text: '서초구 아동청소년분과 월례회의에서 18개 기관 자원을 엮어 본 감각으로, 기존 FUNding 협력기관과의 현장 조율을 챙기겠습니다. 특히 만 13세 드림스타트 종결 아동처럼 공적 제도의 나이 제한으로 지원이 끊기는 사각지대를 발굴해, 연령 전환기 맞춤 연계 FUNding 모델을 새로 제안해 보고 싶습니다.'
    }
  },

  history: {
    tag: '청소년 역사교육 · 게임형 콘텐츠',
    title: '청소년 역사인식 방탈출 ‘무궁화 꽃이 피었습니다’',
    meta: {
      org: '구립서초유스센터 청소년사업팀',
      role: '사원 · 프로그램 기획·운영',
      period: '사업 2021.07 — 2021.12 · 총 20회'
    },
    images: [
      { src: 'assets/w4.webp', w: 800, h: 800, top: true, alt: '청소년 역사인식 프로젝트 ‘무궁화 꽃이 피었습니다’ 참여 안내 포스터.', caption: '광복절 기념 온라인 방탈출 게임 이벤트 (2021.8.15 — 8.31)' },
      { src: 'assets/w4b.webp', w: 800, h: 800, top: true, alt: '방탈출 게임 입장 QR코드와 역사 활동 키트를 소개하는 참여 안내 카드뉴스.', caption: '참여 안내 — 게임 입장 QR과 활동 키트' },
      { src: 'assets/w4c.webp', w: 800, h: 800, top: true, alt: '게임 완료 화면 인증과 참여 경품을 안내하는 카드뉴스.', caption: '게임 완료 인증과 참여 경품 안내' }
    ],
    sections: [
      {
        en: 'Background', ko: '배경',
        body: '2021년 광복절을 앞두고 일제강점기 역사를 게임으로 풀어보는 온라인 방탈출 ‘무궁화 꽃이 피었습니다’를 만들었습니다. 방을 탈출하며 대한민국 임시정부를 지켜내는 이야기로, 서초역사인식교육지구와 함께 2021년 7월부터 12월까지 총 20회 운영했습니다.'
      },
      {
        en: 'Problem', ko: '과제',
        body: '2021년은 대면 행사로 청소년을 모으기 어려운 시기였습니다. 광복절에 맞춰 역사 프로그램을 해도 읽고 듣는 방식만으로는 끝까지 붙잡아 두기 어려웠습니다. 집에서 혼자서도 끝까지 해볼 수 있는 형식이 필요했고, 그래서 문제를 게임으로 만들고 활동 키트를 따로 보내는 쪽으로 방향을 잡았습니다.'
      },
      {
        en: 'My Role', ko: '역할',
        body: '청소년과 동아리를 연결하고 대학생 기획단을 운영했습니다. 방탈출 문제와 게임 구성, 활동 키트 제작, 참가자 모집과 홍보까지 맡았고, 코딩 교육 업체와 양초 공방 같은 외부 자원도 직접 조율했습니다.'
      },
      {
        en: 'Approach', ko: '접근',
        list: [
          '청소년·동아리와 대학생 기획단이 역사 추리 문제를 만들고, 코딩 교육 업체와 함께 게임으로 구현했습니다',
          '광복절을 소개하는 카드뉴스를 만들어 게임 힌트로 연결했습니다',
          'QR로 접속하는 온라인 방탈출 게임을 배포하고, 완료 화면 인증과 구글 폼으로 참여를 확인했습니다',
          '독립운동가 책갈피, 캔버스 조명, 태극기 클레이 양초로 역사 활동 키트 3종을 만들어 배포했습니다(양초는 공방과 연계)',
          '참가자 전원에게 아이스크림을, 추첨으로 뽑힌 5명에게는 치킨 기프티콘을 보냈습니다',
          '청소년 역사인식 인터뷰 영상 ‘역퀴즈 온더 블럭’을 만들어 유튜브에 올렸습니다'
        ]
      },
      {
        en: 'Result', ko: '결과',
        stats: [
          ['1,366명', '참여 (목표 728명)'],
          ['187%', '목표 대비 달성'],
          ['83.7%', '프로그램 만족도'],
          ['20회', '2021.07 — 12 운영']
        ],
        note: '만족도는 프로그램 설문에서 ‘전반적으로 만족했다’고 답한 비율입니다.'
      },
      {
        en: 'Learnings', ko: '배운 점',
        body: '청소년이 직접 문제를 만들고 게임으로 완성하니, 참여한 청소년들의 역사인식도 같이 올라갔습니다. 완성한 게임을 지역 주민들이 직접 해보는 자리까지 이어지면서 프로그램이 지역으로 넓어졌습니다. 게임을 같이 만드는 과정에서 역사 교육과 코딩 교육이 자연스럽게 붙는다는 것도 알았습니다.'
      }
    ],
    link: {
      label: 'HEALing · 신규 제안',
      text: '이미 운영 중인 팔레트와 HEALing 임직원 봉사의 창작 노하우를 현장 운영으로 꼼꼼히 뒷받침하겠습니다. 여기에 방탈출 게임과 오프라인 활동 키트를 결합해 1,366명이 참여한 경험처럼, 지역아동센터 내부 창작에 그치지 않고 QR·온라인 체험을 통해 일반 청소년과 유저가 직접 즐기고 기부까지 이어지는 확산형 캠페인도 시도해 보고 싶습니다.'
    }
  },

  aicoding: {
    tag: '디지털 창의교육 · 청년 참여',
    title: '무료 AI·코딩 & 청년 서포터즈',
    meta: {
      org: '구립서초유스센터 청소년사업팀',
      role: '사원 · 프로그램 기획·운영',
      period: '재직 2018.01 — 2023.02'
    },
    images: [
      { src: 'assets/w5.webp', w: 1000, h: 1000, top: true, alt: '2022 서초연신교육지구 청소년 A.I코딩 인재양성 프로젝트 포스터.', caption: '2022 서초연신교육지구 청소년 A.I코딩 인재양성 프로젝트' },
      { src: 'assets/w5b.webp', w: 1000, h: 1000, top: true, alt: '스마트 코딩교실 참가자 모집 안내 이미지.', caption: '스마트 코딩교실 — 참가자 모집' },
      { src: 'assets/w5c.webp', w: 1000, h: 1000, top: true, alt: '서초 코딩 겨울캠프 안내 포스터.', caption: '서초 코딩 겨울캠프' }
    ],
    sections: [
      {
        en: 'Background', ko: '배경',
        body: '2022년 여름, 서초구 청소년을 대상으로 AI·코딩 인재양성 프로젝트를 22회 운영했습니다. 초급은 앱 인벤터로 앱과 DIY 악기를 만들고, 중급은 마이크로비트로 우리 도시의 문제를 찾아 스마트시티를 구축했습니다. 고급은 파이썬과 인공지능 로봇팔을 다뤘습니다. 청년 서포터즈와 취업 특강도 함께 기획하고 운영했습니다.'
      },
      {
        en: 'Problem', ko: '과제',
        body: '서초스마트센터로 바뀌는 시기라 코딩 교육을 새로 짜야 했습니다. 참가자마다 실력 차이가 커서 수준을 나눌 기준이 필요했고, 수업을 맡길 만한 전문 업체를 찾아 커리큘럼을 계속 다듬어야 했습니다.'
      },
      {
        en: 'My Role', ko: '역할',
        body: '제안서를 쓰고 서초구청과 용역을 맺는 일부터, 코딩 교육 업체와 커리큘럼을 짜고 강사·보조인력을 관리하는 일까지 맡았습니다. 참가자 모집과 사전·사후 홍보도 직접 했습니다.'
      },
      {
        en: 'Approach', ko: '접근',
        list: [
          '초급·중급·고급으로 나눠 22회 수업을 운영했습니다 — 앱 인벤터, 마이크로비트, 파이썬·AI 로봇팔',
          '서초구청 용역과 코딩 교육 업체 협업으로 커리큘럼을 구성했습니다',
          '참가 청소년 모집과 홍보, 강사·보조인력 관리를 맡았습니다',
          '청년 서포터즈와 취업 특강을 기획하고 운영했습니다',
          '참여 청소년 만족도를 조사했습니다'
        ]
      },
      {
        en: 'Result', ko: '결과',
        stats: [
          ['22회', 'AI·코딩 프로젝트 수업'],
          ['528명', '참여 청소년 · 만족도 87%'],
          ['283명', '청년 서포터즈·취업 특강'],
          ['100%', '청년 서포터즈 만족도']
        ]
      },
      {
        en: 'Learnings', ko: '배운 점',
        body: '장비와 강사가 있어도 커리큘럼이 없으면 수업이 흔들린다는 걸 배웠습니다. 사전 실력 테스트로 초급·중급·고급을 나눠 두고 교육 업체와 매번 조율하니, 강사가 바뀌어도 같은 수업이 유지됐습니다. 무료 수업은 신청이 몰리기 때문에 모집과 안내를 미리 준비해 두는 일도 중요했습니다.'
      }
    ],
    link: {
      label: '팔레트 · 신규 제안',
      text: '희망스튜디오 팔레트에서도 AI 창작 워크숍을 운영 중인 만큼, 현장에서 사전 자기 실력 진단 설문으로 입문·심화 수준을 나누고 외부 전문 업체와 커리큘럼을 조율했던 경험을 보태 지역아동센터별 격차 없이 참여할 수 있는 수준별 트랙 기준을 제안하고 싶습니다.'
    }
  }
};

/* ------------------------------------------------------------ modal */
const modal = document.getElementById('modal');
const modalScroll = document.getElementById('modal-scroll');
const modalKicker = document.getElementById('modal-kicker');
const modalBarTitle = document.getElementById('modal-bar-title');
const closeBtn = modal.querySelector('.modal-close');
const ORDER = Object.keys(PROJECTS);
let lastFocus = null;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function blockHtml(b, i) {
  let inner = '';
  if (b.todo) {
    inner = '<p><span class="todo">[내용 추가 필요]</span></p>';
  } else if (b.list) {
    inner = '<ul>' + b.list.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>';
  } else if (b.stats) {
    inner = '<div class="m-stats">' + b.stats.map(([v, l]) =>
      '<div><b>' + esc(v) + '</b><span>' + esc(l) + '</span></div>').join('') + '</div>';
    if (b.note) inner += '<p class="m-note">' + esc(b.note) + '</p>';
  } else {
    inner = '<p>' + esc(b.body) + '</p>';
  }
  const no = String(i + 1).padStart(2, '0');
  return '<div class="m-block">' +
      '<div class="m-label"><i>' + no + '</i>' + esc(b.en) + '<span>' + esc(b.ko) + '</span></div>' +
      '<div class="m-body">' + inner + '</div>' +
    '</div>';
}

function render(id) {
  const p = PROJECTS[id];
  if (!p) return;
  const idx = ORDER.indexOf(id) + 1;

  let gallery = '';
  if (p.images.length) {
    gallery = '<div class="m-gallery">' + p.images.map((im) =>
      '<figure><div class="media"><img src="' + im.src + '" width="' + im.w + '" height="' + im.h + '" class="' + (im.top ? 'top' : '') + '" alt="' + esc(im.alt) + '" loading="lazy"></div>' +
      '<figcaption>' + esc(im.caption) + '</figcaption></figure>').join('') + '</div>';
  }

  const link = p.link
    ? '<div class="m-link"><span class="m-link-k">' + esc(p.link.label) + ' 접점</span>' +
      '<span class="m-link-t">' + esc(p.link.text) + '</span></div>'
    : '';

  modalScroll.innerHTML =
    '<p class="m-tag">' + esc(p.tag) + '</p>' +
    '<h2 class="m-title" id="modal-title">' + esc(p.title) + '</h2>' +
    '<dl class="m-meta">' +
      '<div><dt>기관</dt><dd>' + esc(p.meta.org) + '</dd></div>' +
      '<div><dt>역할</dt><dd>' + esc(p.meta.role) + '</dd></div>' +
      '<div><dt>기간</dt><dd>' + esc(p.meta.period) + '</dd></div>' +
    '</dl>' +
    gallery +
    '<div class="m-sections">' + p.sections.map(blockHtml).join('') + '</div>' +
    link;

  modalKicker.textContent = 'Project ' + String(idx).padStart(2, '0') + ' / ' + String(ORDER.length).padStart(2, '0');
  modalBarTitle.textContent = p.title;
}

function openModal(id, trigger) {
  render(id);
  lastFocus = trigger || document.activeElement;
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => {
    modal.classList.add('is-open');
    modalScroll.scrollTop = 0;
    modal.classList.remove('is-scrolled');
    closeBtn.focus({ preventScroll: true });
  });
}

function closeModal() {
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
  modal.setAttribute('aria-hidden', 'true');
  window.setTimeout(() => { modal.hidden = true; }, 280);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

document.querySelectorAll('[data-project]').forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.project, btn));
});

modal.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) closeModal();
});

modalScroll.addEventListener('scroll', () => {
  modal.classList.toggle('is-scrolled', modalScroll.scrollTop > 90);
}, { passive: true });

document.addEventListener('keydown', (e) => {
  if (modal.hidden) return;
  if (e.key === 'Escape') { closeModal(); return; }
  if (e.key === 'Tab') {
    const items = modal.querySelectorAll('button, a[href]');
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ------------------------------------------------------------ nav active */
const navLinks = [...document.querySelectorAll('.nav-links a')];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

function syncNav() {
  const line = window.scrollY + window.innerHeight * 0.45;
  let current = null;
  sections.forEach((s) => { if (s.offsetTop <= line) current = s.id; });
  navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', syncNav, { passive: true });
window.addEventListener('resize', syncNav);
window.addEventListener('load', syncNav);
syncNav();

/* ------------------------------------------------------------ reveal */
const revealTargets = [
  ...document.querySelectorAll('.sec-head, .about-grid, .skills li, .career-row, .edu-grid > div, .works li, .contact-list, .contact-note, .hero-figure, .hero-stats')
];
revealTargets.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
});

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        obs.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-in'));
}

/* ------------------------------------------------------------ copy email */
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
    } catch (err) {
      const tmp = document.createElement('textarea');
      tmp.value = value;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
    }
    const old = btn.textContent;
    btn.textContent = '복사됨';
    btn.classList.add('is-done');
    window.setTimeout(() => {
      btn.textContent = old;
      btn.classList.remove('is-done');
    }, 1600);
  });
});
