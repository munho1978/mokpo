const TASKS = [
  {
    id: 'health-essential',
    category: 'health',
    categoryLabel: '보건·의료',
    title: '필수의료 강화 및 응급의료체계 운영',
    summary: '지역 완결적 필수의료 전달체계를 구축하고 중증·응급 환자의 골든타임을 확보합니다.',
    target: '전 국민',
    details: [
      '권역응급의료센터 및 지역응급의료기관 24시간 진료 지원',
      '소아·분만·중증외상 등 필수의료 분야 인력 및 인프라 확충',
      '국가건강검진(일반·암검진)을 통한 질병 조기 발견 및 예방'
    ]
  },
  {
    id: 'health-mental',
    category: 'health',
    categoryLabel: '보건·의료',
    title: '정신건강 증진 및 자살예방 지원',
    summary: '전 국민 마음건강 투자 지원사업과 24시간 위기상담(109)으로 마음의 어려움을 돕습니다.',
    target: '전 국민 (우울·불안 등 심리적 어려움 겪는 분)',
    details: [
      '전 국민 마음투자 지원사업: 전문 심리상담 바우처 제공',
      '자살예방 상담전화 109 및 정신건강복지센터 연계',
      '중독·트라우마 등 지역사회 정신건강 회복 지원'
    ]
  },
  {
    id: 'welfare-basic',
    category: 'welfare',
    categoryLabel: '사회복지·포용',
    title: '국민기초생활보장 및 생계·의료급여',
    summary: '생활이 어려운 가구에 생계·의료·주거·교육 급여를 지원하여 최저생활을 보장합니다.',
    target: '기준 중위소득 일정 비율 이하 가구',
    details: [
      '생계급여·의료급여·주거급여·교육급여 맞춤형 급여 체계 운영',
      '부양의무자 기준 단계적 완화로 복지 사각지대 해소',
      '읍·면·동 행정복지센터 또는 복지로 온라인 신청 가능'
    ]
  },
  {
    id: 'welfare-emergency',
    category: 'welfare',
    categoryLabel: '사회복지·포용',
    title: '긴급복지지원제도 (☎ 129)',
    summary: '실직, 중한 질병, 화재 등 갑작스러운 위기 상황에 처한 가구에 신속히 생계·의료비를 지원합니다.',
    target: '위기 사유가 발생한 저소득 가구',
    details: [
      '선지원 후심사 원칙으로 위기 가구 신속 보호',
      '생계지원, 의료지원, 주거지원, 연료비 등 긴급 지원',
      '보건복지상담센터(129) 및 시·군·구청 연중 24시간 상담'
    ]
  },
  {
    id: 'family-child',
    category: 'family',
    categoryLabel: '인구·아동·가족',
    title: '임신·출산 및 영유아 양육 지원',
    summary: '첫만남이용권, 부모급여, 아동수당 등 출산부터 양육까지 경제적 부담을 덜어드립니다.',
    target: '임산부 및 만 8세 미만 아동 가구',
    details: [
      '부모급여: 0세·1세 영아 가정에 월 현금 지원',
      '아동수당: 만 8세 미만 모든 아동에게 매월 지급',
      '어린이집 보육료 및 시간제 보육 서비스 지원'
    ]
  },
  {
    id: 'family-care',
    category: 'family',
    categoryLabel: '인구·아동·가족',
    title: '아동보호 및 취약계층 아동 지원',
    summary: '드림스타트, 아동학대 예방, 자립준비청년 지원으로 모든 아동의 건강한 성장을 돕습니다.',
    target: '취약계층 아동 및 보호대상아동',
    details: [
      '드림스타트: 만 12세 이하 취약계층 아동 맞춤형 통합서비스',
      '보호종료아동(자립준비청년) 자립수당 및 주거·취업 연계',
      '아동학대 전담공무원 배치 및 신속 대응 체계 운영'
    ]
  },
  {
    id: 'senior-pension',
    category: 'senior',
    categoryLabel: '노인·장애인',
    title: '기초연금 및 노인맞춤돌봄서비스',
    summary: '어르신의 안정적인 노후 소득을 보장하고, 독거·취약 어르신에게 맞춤형 돌봄을 제공합니다.',
    target: '만 65세 이상 어르신 (소득·재산 기준 충족 시)',
    details: [
      '기초연금: 소득 하위 70% 어르신께 매월 연금 지급',
      '노인맞춤돌봄서비스: 안전확인, 가사지원, 사회참여 프로그램',
      '노인일자리 및 사회활동 지원사업 운영'
    ]
  },
  {
    id: 'senior-disability',
    category: 'senior',
    categoryLabel: '노인·장애인',
    title: '장애인 활동지원 및 발달장애인 돌봄',
    summary: '장애인의 자립생활과 사회참여를 돕기 위해 활동지원서비스와 연금·수당을 제공합니다.',
    target: '등록 장애인 및 발달장애인 가구',
    details: [
      '장애인 활동지원: 신체·가사·사회활동 보조 서비스',
      '장애인연금 및 장애수당을 통한 소득 보전',
      '발달장애인 주간활동 및 방과후활동 서비스 지원'
    ]
  },
  {
    id: 'insurance-nhis',
    category: 'insurance',
    categoryLabel: '연금·건강보험',
    title: '국민건강보험 및 노인장기요양보험',
    summary: '질병·부상으로 인한 과도한 의료비 부담을 줄이고, 고령자의 요양 돌봄을 지원합니다.',
    target: '전 국민 및 장기요양등급 인정자',
    details: [
      '본인부담상한제 및 재난적 의료비 지원으로 가계 파탄 방지',
      '노인장기요양보험: 방문요양, 주야간보호, 요양시설 이용 지원',
      '건강보험료 경감 및 분할납부 등 취약계층 지원'
    ]
  }
];

const LIFECYCLE_DATA = {
  infant: [
    { title: '첫만남이용권', desc: '출생 아동에게 바우처를 지급하여 초기 양육 비용 부담을 완화합니다.', target: '출생신고 완료 아동' },
    { title: '부모급여', desc: '0~1세 영아를 둔 가정에 매월 양육비를 현금으로 지원합니다.', target: '만 0~1세 영아 가구' },
    { title: '영유아 건강검진', desc: '생후 14일부터 71개월까지 성장·발달 단계별 무료 검진을 제공합니다.', target: '만 6세 미만 영유아' }
  ],
  youth: [
    { title: '아동수당', desc: '아동의 기본적 권리와 복지 증진을 위해 매월 수당을 지급합니다.', target: '만 8세 미만 아동' },
    { title: '드림스타트', desc: '취약계층 아동에게 건강·복지·보육 맞춤형 통합서비스를 제공합니다.', target: '만 12세 이하 취약계층 아동' },
    { title: '교육급여', desc: '저소득 가구 초·중·고 학생에게 교육활동지원비 등을 지원합니다.', target: '기준 중위소득 50% 이하 가구' }
  ],
  young: [
    { title: '청년내일저축계좌', desc: '일하는 저소득 청년이 매월 저축하면 정부가 근로소득장려금을 매칭 지원합니다.', target: '만 19~34세 근로·사업소득 청년' },
    { title: '자립준비청년 지원', desc: '아동복지시설 등에서 보호가 종료된 청년에게 자립수당과 주거를 지원합니다.', target: '보호종료 후 5년 이내 청년' },
    { title: '청년 마음건강 지원', desc: '심리적 어려움을 겪는 청년에게 전문 심리상담 서비스를 제공합니다.', target: '만 19~34세 청년' }
  ],
  middle: [
    { title: '국가건강검진·암검진', desc: '직장·지역가입자 대상 일반건강검진 및 6대 암검진을 지원합니다.', target: '만 20세 이상 건강보험 가입자' },
    { title: '긴급복지지원', desc: '실직·휴폐업·질병 등 위기 시 생계비와 의료비를 신속 지원합니다.', target: '위기 사유 발생 가구' },
    { title: '국민연금 가입 지원', desc: '노후 소득 보장을 위한 국민연금 및 두루누리 사회보험료를 지원합니다.', target: '만 18~60세 미만 국민' }
  ],
  senior: [
    { title: '기초연금', desc: '만 65세 이상 어르신 중 소득·재산 기준을 충족하는 분께 매월 연금을 지급합니다.', target: '만 65세 이상 소득 하위 70%' },
    { title: '노인장기요양보험', desc: '고령이나 노인성 질병으로 일상생활이 어려운 어르신께 요양급여를 제공합니다.', target: '65세 이상 또는 노인성 질병자' },
    { title: '노인일자리 지원', desc: '어르신의 활기찬 노후를 위해 공익활동·사회서비스형 일자리를 제공합니다.', target: '만 60~65세 이상 어르신' }
  ]
};

const NOTICES = [
  { tag: '정책', title: '2026년 기준 중위소득 인상에 따른 기초생활보장 급여 확대 안내', date: '2026-12-01' },
  { tag: '공지', title: '동절기 복지 사각지대 집중 발굴 및 긴급복지지원(☎ 129) 강화', date: '2026-11-26' },
  { tag: '모집', title: '2027년 노인일자리 및 사회활동 지원사업 참여자 모집 안내', date: '2026-11-20' },
  { tag: '정책', title: '국가건강검진 연말 수검 집중 기간 안내 (12월 31일까지)', date: '2026-11-15' }
];

const FAQS = [
  {
    q: '내가 받을 수 있는 복지 혜택은 어디서 한 번에 확인할 수 있나요?',
    a: '복지로(bokjiro.go.kr)의 "복지서비스 모의계산" 및 "맞춤형 급여 안내(복지멤버십)"를 이용하시거나, 거주지 읍·면·동 행정복지센터 또는 보건복지상담센터(☎ 129)로 문의하시면 안내받으실 수 있습니다.'
  },
  {
    q: '갑작스러운 실직이나 질병으로 당장 생계가 막막할 때는 어떻게 하나요?',
    a: '보건복지상담센터(☎ 129) 또는 시·군·구청에 "긴급복지지원"을 신청하실 수 있습니다. 위기 상황이 확인되면 선지원 후심사 원칙에 따라 생계비·의료비 등을 신속하게 지원합니다.'
  },
  {
    q: '기초연금과 국민연금은 동시에 받을 수 있나요?',
    a: '네, 국민연금을 받고 계시더라도 만 65세 이상이며 가구의 소득인정액이 선정기준액 이하인 경우 기초연금을 함께 받으실 수 있습니다. 다만 국민연금 수령액에 따라 기초연금액이 일부 조정될 수 있습니다.'
  },
  {
    q: '국가건강검진 대상자인지 어떻게 확인하나요?',
    a: '국민건강보험공단 홈페이지(nhis.or.kr) 또는 모바일 앱(The건강보험), 고객센터(1577-1000)를 통해 본인의 검진 대상 여부와 가까운 검진기관을 확인하실 수 있습니다.'
  }
];

const tasksGrid = document.getElementById('tasks-grid');
const tasksEmpty = document.getElementById('tasks-empty');
const lifecyclePanel = document.getElementById('lifecycle-panel');
const noticeList = document.getElementById('notice-list');
const faqList = document.getElementById('faq-list');

let currentCategory = 'all';
let currentKeyword = '';

function renderTasks() {
  const filtered = TASKS.filter((item) => {
    const matchCategory = currentCategory === 'all' || item.category === currentCategory;
    const kw = currentKeyword.trim().toLowerCase();
    const matchKeyword =
      !kw ||
      item.title.toLowerCase().includes(kw) ||
      item.summary.toLowerCase().includes(kw) ||
      item.categoryLabel.toLowerCase().includes(kw) ||
      item.details.some((d) => d.toLowerCase().includes(kw));
    return matchCategory && matchKeyword;
  });

  tasksGrid.innerHTML = '';
  tasksEmpty.hidden = filtered.length > 0;

  filtered.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'task-card';
    card.innerHTML = `
      <span class="task-badge">${item.categoryLabel}</span>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="task-meta">
        <span>대상: ${item.target}</span>
        <button type="button" class="btn-link" data-id="${item.id}">자세히 보기 →</button>
      </div>
    `;
    tasksGrid.appendChild(card);
  });
}

function renderLifecycle(stage) {
  const items = LIFECYCLE_DATA[stage] || [];
  lifecyclePanel.innerHTML = items
    .map(
      (item) => `
      <article class="lifecycle-card">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <span class="lifecycle-target">지원대상: ${item.target}</span>
      </article>
    `
    )
    .join('');
}

function renderNotices(filter = 'all') {
  const items = filter === 'all' ? NOTICES : NOTICES.filter((n) => n.tag === filter);
  noticeList.innerHTML = items
    .map(
      (n) => `
      <div class="notice-item">
        <div class="notice-left">
          <span class="notice-tag">${n.tag}</span>
          <span class="notice-title">${n.title}</span>
        </div>
        <span class="notice-date">${n.date}</span>
      </div>
    `
    )
    .join('');
}

function renderFaqs() {
  faqList.innerHTML = FAQS.map(
    (item, idx) => `
    <div class="faq-item">
      <button type="button" class="faq-question" aria-expanded="false" aria-controls="faq-ans-${idx}">
        <span>Q. ${item.q}</span>
        <span aria-hidden="true">+</span>
      </button>
      <div class="faq-answer" id="faq-ans-${idx}" hidden>
        ${item.a}
      </div>
    </div>
  `
  ).join('');
}

// 탭 전환
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    currentCategory = btn.dataset.category;
    renderTasks();
  });
});

// 히어로 바로가기 카드 연동
document.querySelectorAll('.quick-card').forEach((card) => {
  card.addEventListener('click', () => {
    const filter = card.dataset.filter;
    const targetTab = document.querySelector(`.tab-btn[data-category="${filter}"]`);
    if (targetTab) targetTab.click();
  });
});

// 검색 폼 & 추천 검색어
const searchForm = document.getElementById('portal-search-form');
const searchInput = document.getElementById('portal-search-input');

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  currentKeyword = searchInput.value;
  currentCategory = 'all';
  document.querySelectorAll('.tab-btn').forEach((b) => {
    const isAll = b.dataset.category === 'all';
    b.classList.toggle('active', isAll);
    b.setAttribute('aria-selected', String(isAll));
  });
  renderTasks();
  document.getElementById('core-tasks').scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('.keyword-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    searchInput.value = chip.dataset.keyword;
    searchForm.dispatchEvent(new Event('submit'));
  });
});

// 생애주기 탭
document.querySelectorAll('.pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderLifecycle(btn.dataset.stage);
  });
});

// 공지 필터
document.querySelectorAll('.filter-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderNotices(btn.dataset.notice);
  });
});

// FAQ 아코디언
faqList.addEventListener('click', (e) => {
  const btn = e.target.closest('.faq-question');
  if (!btn) return;
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  const answer = document.getElementById(btn.getAttribute('aria-controls'));
  btn.setAttribute('aria-expanded', String(!expanded));
  btn.querySelector('span:last-child').textContent = expanded ? '+' : '−';
  answer.hidden = expanded;
});

// 상세 모달
const modal = document.getElementById('detail-modal');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalSummary = document.getElementById('modal-summary');
const modalBody = document.getElementById('modal-body');

function closeModal() {
  modal.hidden = true;
}

tasksGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-link');
  if (!btn) return;
  const item = TASKS.find((t) => t.id === btn.dataset.id);
  if (!item) return;

  modalCategory.textContent = item.categoryLabel;
  modalTitle.textContent = item.title;
  modalSummary.textContent = item.summary;
  modalBody.innerHTML = `
    <strong>주요 지원 내용</strong>
    <ul>
      ${item.details.map((d) => `<li>${d}</li>`).join('')}
    </ul>
  `;
  modal.hidden = false;
});

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-close-btn').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

// 접근성: 글자 크기 및 고대비
let fontScale = 1;
const applyFontScale = () => {
  document.documentElement.style.setProperty('--font-scale', fontScale.toFixed(2));
};

document.getElementById('font-increase').addEventListener('click', () => {
  fontScale = Math.min(1.25, fontScale + 0.08);
  applyFontScale();
});

document.getElementById('font-decrease').addEventListener('click', () => {
  fontScale = Math.max(0.88, fontScale - 0.08);
  applyFontScale();
});

document.getElementById('font-reset').addEventListener('click', () => {
  fontScale = 1;
  applyFontScale();
});

const contrastBtn = document.getElementById('contrast-toggle');
contrastBtn.addEventListener('click', () => {
  const isHigh = document.body.classList.toggle('high-contrast');
  contrastBtn.setAttribute('aria-pressed', String(isHigh));
});

// 모바일 메뉴
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
mobileBtn.addEventListener('click', () => {
  const open = mobileNav.hidden;
  mobileNav.hidden = !open;
  mobileBtn.setAttribute('aria-expanded', String(open));
});

// 초기 렌더링
renderTasks();
renderLifecycle('infant');
renderNotices('all');
renderFaqs();
