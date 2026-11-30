/* ============================================================
   배경윤 — 포트폴리오 2026
   프로젝트 상세 데이터 + 인터랙션
   (수치는 smilegate-지원/경력기술서_1차_보완본.md · build_real_portfolio.py 기준)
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
        body: '신한은행 사회공헌사업 ‘신한 커리어온’은 전국 직업계고 88개교 학생 2,600명을 대상으로 1년 과정의 취업역량 교육을 운영하는 사업입니다. 발주처인 신한은행, 전국 88개교, 컨설턴트, 외부 심사위원이 하나의 일정과 평가 기준 안에서 움직여야 했습니다.'
      },
      {
        en: 'Problem', ko: '과제',
        body: '88개교의 학사일정이 서로 달라 회차와 일정을 맞추는 일이 먼저 필요했고, 강사와 컨설턴트마다 진행 방식이 달라지지 않도록 표준화된 진행 가이드가 필요했습니다.'
      },
      {
        en: 'My Role', ko: '역할',
        body: '마이온컴퍼니 기업사업팀 파트장으로 사업 기획·운영을 총괄했습니다. 일정·평가 기준 조율, 참여 교구 기획, 온라인 멘토링과 대회·시상식 운영까지 담당했습니다.'
      },
      {
        en: 'Approach', ko: '접근',
        list: [
          '발주처–88개교–컨설턴트–외부 심사위원 간 일정과 평가 기준을 조율',
          '88개교 학사일정에 맞춰 강사 진행 가이드를 표준화',
          '‘통장 모양 워크시트’ 등 게임형 참여 교구를 직접 기획',
          '노션·온라인 운영 플랫폼으로 실시간 참여·진행률 관리',
          '온라인 1:1 멘토링 400명, 취업 포트폴리오 대회·시상식 300명 운영 총괄'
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
        body: '청소년이 직접 해볼 일과 어른이 곁에서 도울 일을 기획 단계에서 구체화하는 법을 배웠습니다. 참여 과정을 단계별 미션과 워크시트로 나누면 규모가 커져도 참여자가 길을 잃지 않는다는 것도 확인했습니다.'
      }
    ],
    link: {
      label: 'FUNding',
      text: '참여 과정을 단계별 미션·워크시트로 구성해 몰입도를 높인 방식은 FUNding의 퀘스트·레벨 구조에도 그대로 적용할 수 있습니다.'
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
    images: [],
    sections: [
      {
        en: 'Background', ko: '배경',
        body: 'KT 사회공헌 ‘IT서포터즈’는 전남·전북 지역 아동·청소년·시니어를 대상으로 디지털 격차 해소 교육을 운영하는 사업입니다. 2025년 기준 연간 교육 6,632회, 참여 144,867명 규모였습니다.'
      },
      {
        en: 'Problem', ko: '과제',
        body: '지역 교육청·학교·지역 기관과 일정과 수요를 맞추는 일, 회차·강사·교구를 배정하는 일, 반복되는 행정과 보고가 운영의 큰 부분을 차지했습니다.'
      },
      {
        en: 'My Role', ko: '역할',
        body: 'kt cs 교육컨설팅사업팀 대리로 전남·전북 교육 운영을 담당하고 있습니다.'
      },
      {
        en: 'Approach', ko: '접근',
        list: [
          '전남·전북 교육청·학교·지역 기관과의 창구를 일원화',
          '지역 학사일정과 기관 수요에 맞춰 회차·강사·교구 배정',
          '전문 강사 5단계(모집–교육–시범강의–배정–피드백) 관리 체계 정립',
          '스마트폰 활용·보이스피싱 예방·AI 코딩 교안을 현장 맞춤형으로 표준화',
          '스티비 대량 발송과 구글시트 기반 명단·설문·진행률 통합 대시보드 구축'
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
        note: '반복 행정·보고 소요 시간 6시간 → 30분(약 92% 단축). 2025년 기준 수치입니다. 현장 사진은 보유하고 있지 않아 지표로 대신합니다.'
      },
      {
        en: 'Learnings', ko: '배운 점',
        todo: true
      }
    ],
    link: {
      label: '운영',
      text: '지역·기관이 늘어나도 같은 품질을 유지하는 방식입니다. 희망스튜디오 캠페인이 확대될 때 봉사자·협력기관용 운영 매뉴얼과 단계별 체크리스트로 같은 방식을 적용할 수 있습니다.'
    }
  },

  dreamstart: {
    tag: '지역사회 · 자원 연계',
    title: '드림스타트 종결 아동 18개 기관 자원연계',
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
        body: '서초구 아동청소년분과는 구청·복지기관·학교 실무자가 매달 모여 아동·청소년 사안을 논의하는 자리였습니다. 이 회의와 네트워킹에서 만 13세 드림스타트 종결 아동이 지원에서 빠지는 지점이 보였습니다.'
      },
      {
        en: 'Problem', ko: '과제',
        body: '드림스타트 지원이 끝난 아동이 이후 어디에서 도움을 받을 수 있는지가 정해져 있지 않았습니다. 한 기관이 아니라 분과 유관기관이 함께 맡는 구조가 필요했습니다.'
      },
      {
        en: 'My Role', ko: '역할',
        body: '구립서초유스센터 청소년사업팀 사원으로 맞춤형 지원사업을 담당했습니다. 사업 기간은 2019.01 — 2022.12입니다.'
      },
      {
        en: 'Approach', ko: '접근',
        list: [
          '분과 월례회의·네트워킹에서 지원 공백을 확인',
          '구청·복지기관·학교 등 분과 유관기관과 공동으로 18개 기관·자원 연계',
          '보호·치유·자립 단계에서 지원이 비는 지점을 먼저 확인',
          '기존 서비스와 추가 후원이 필요한 부분을 구분',
          '드림스타트 종결 이후 맞춤형 프로그램 기획·운영'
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
        note: '18개 기관 연계는 서초구 아동청소년분과 회의·네트워킹 기반 분과 유관기관 공동 연계입니다.'
      },
      {
        en: 'Learnings', ko: '배운 점',
        body: '지원은 한 번 연결하고 끝나는 일이 아니라는 것을 배웠습니다. 캠페인이 끝난 뒤에도 협력기관과 지원 결과, 다음 과제를 확인하는 일이 필요합니다.'
      }
    ],
    link: {
      label: 'FUNding',
      text: '보호·치유·자립 단계에서 지원이 비는 지점을 먼저 확인하고, 기존 서비스와 추가 후원이 필요한 부분을 구분해 모금 목표의 근거로 삼는 방식입니다.'
    }
  },

  history: {
    tag: '청소년 문화 · 사회 참여',
    title: '역사인식 방탈출 & 창작음원 ‘나르샤’',
    meta: {
      org: '구립서초유스센터 청소년사업팀',
      role: '사원 · 프로그램 기획·운영',
      period: '재직 2018.01 — 2023.02'
    },
    images: [
      { src: 'assets/w4.webp', w: 800, h: 800, top: true, alt: '청소년 역사인식 프로젝트 ‘무궁화 꽃이 피었습니다’ 참여 안내 포스터.', caption: '청소년 역사인식 프로젝트 ‘무궁화 꽃이 피었습니다’' },
      { src: 'assets/w4b.webp', w: 1280, h: 720, alt: '무대에서 노래하는 참가자. 온라인 노래경연 본선 무대.', caption: '온라인 노래경연 ‘나르샤’ 본선 무대' },
      { src: 'assets/w4c.webp', w: 1200, h: 910, alt: '녹음실에서 노래를 녹음하는 참가자와 스태프. 얼굴은 블러 처리되어 있다.', caption: '수상자 창작음원 녹음' }
    ],
    sections: [
      {
        en: 'Background', ko: '배경',
        body: '청소년이 직접 만들고 다른 청소년이 체험하는 역사인식 프로그램과, 온라인 노래경연 ‘나르샤’를 운영했습니다. 방탈출 게임과 활동키트는 청소년들과 함께 만들었습니다.'
      },
      {
        en: 'Problem', ko: '과제',
        todo: true
      },
      {
        en: 'My Role', ko: '역할',
        body: '구립서초유스센터 청소년사업팀에서 기획·운영을 담당했습니다. 본선 무대 녹화와 수상자 창작음원 제작·발매까지 진행했습니다.'
      },
      {
        en: 'Approach', ko: '접근',
        list: [
          '청소년들과 역사 방탈출 게임을 만들고, 다른 청소년도 체험할 수 있도록 활동키트를 제작·배포',
          '온라인 노래경연 ‘나르샤’ 기획, 본선 무대 녹화 진행',
          '수상자 창작음원 제작·발매',
          '참여 방법은 짧고 분명하게 안내하고, 결과는 참여자 인터뷰·영상으로 기록'
        ]
      },
      {
        en: 'Result', ko: '결과',
        stats: [
          ['1,366명', '역사인식 방탈출·활동키트 참여'],
          ['1,386명', '나르샤 노래경연 참여'],
          ['187%', '방탈출 목표(728명) 대비'],
          ['462%', '나르샤 목표(300명) 대비']
        ]
      },
      {
        en: 'Learnings', ko: '배운 점',
        body: '청소년이 직접 해볼 일과 어른이 곁에서 도울 일을 기획 단계에서 구체화하는 법을 배웠습니다. 참여 방법을 짧고 분명하게 안내할수록 결과물이 참여자에게 남는다는 것도 확인했습니다.'
      }
    ],
    link: {
      label: 'HEALing',
      text: '청소년이 주제와 규칙을 정하고 임직원이 기획·그림·개발로 구현을 돕는 창작 봉사로 이어갈 수 있습니다. 완성한 게임을 또래가 직접 해보고 의견을 나누는 자리까지 연결하는 방식입니다.'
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
        body: '서초구 청소년을 대상으로 무료 AI·코딩 프로젝트 수업을 운영하고, 청년 서포터즈와 취업 특강을 기획·운영했습니다.'
      },
      {
        en: 'Problem', ko: '과제',
        todo: true
      },
      {
        en: 'My Role', ko: '역할',
        body: '구립서초유스센터 청소년사업팀 사원으로 두 프로그램의 기획·운영을 담당했습니다.'
      },
      {
        en: 'Approach', ko: '접근',
        list: [
          '무료 AI·코딩 프로젝트 수업 22회 기획·운영',
          '청년 서포터즈·취업 특강 기획·운영',
          '참여 청소년 만족도 조사'
        ]
      },
      {
        en: 'Result', ko: '결과',
        stats: [
          ['22회', 'AI·코딩 프로젝트 수업'],
          ['528명', '참여 청소년 · 만족도 87'],
          ['283명', '청년 서포터즈·취업 특강'],
          ['100%', '청년 서포터즈 만족도']
        ]
      },
      {
        en: 'Learnings', ko: '배운 점',
        todo: true
      }
    ],
    link: null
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
