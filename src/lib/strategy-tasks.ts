export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview the Runware platform",
    "ko": "Runware 플랫폼 사전 점검",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Sign up, run the API and explore the model catalog.",
      "Note pricing, serverless and docs friction points."
    ],
    "stepsKo": [
      "가입하고 API와 모델 카탈로그를 직접 써 봅니다.",
      "가격·서버리스·문서의 불편한 점을 메모합니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "lifecycle-audit",
    "phase": 0,
    "start": 8,
    "end": 24,
    "kind": "documentation",
    "en": "Audit email and lifecycle setup",
    "ko": "이메일·라이프사이클 현황 점검",
    "channels": [
      "docs"
    ],
    "steps": [
      "Map every existing email, form and HubSpot workflow.",
      "List gaps in onboarding, nurture and win-back."
    ],
    "stepsKo": [
      "현재 이메일과 HubSpot 워크플로를 모두 정리합니다.",
      "온보딩·너처·재활성화의 빈틈을 적어 둡니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "launch-calendar",
    "phase": 0,
    "start": 3,
    "end": 24,
    "kind": "planning",
    "en": "Map the launch calendar",
    "ko": "런치 캘린더 정리",
    "channels": [
      "slack",
      "docs"
    ],
    "steps": [
      "List upcoming model launches and owners with PMMs.",
      "Agree which launches get email and a landing page."
    ],
    "stepsKo": [
      "PMM과 예정된 모델 런치와 담당자를 정리합니다.",
      "이메일과 랜딩 페이지를 만들 런치를 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ],
    "repeatEvery": 7
  },
  {
    "id": "posthog-events",
    "phase": 0,
    "start": 10,
    "end": 32,
    "kind": "building",
    "en": "Instrument signup and activation events",
    "ko": "가입·활성화 이벤트 계측",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Define and ship PostHog events for signup and first call.",
      "Track landing pages, experiments and lifecycle emails."
    ],
    "stepsKo": [
      "가입과 첫 API 호출 이벤트를 PostHog에 심습니다.",
      "랜딩 페이지·실험·이메일도 함께 태깅합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-funnel"
    ]
  },
  {
    "id": "baseline-funnel",
    "phase": 0,
    "start": 5,
    "end": 21,
    "kind": "analytics",
    "en": "Baseline the signup funnel",
    "ko": "가입 퍼널 기준선 측정",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Measure landing to signup to first API call in GA4.",
      "Record current conversion rates as the day-zero baseline."
    ],
    "stepsKo": [
      "GA4로 방문부터 첫 API 호출까지 측정합니다.",
      "현재 전환율을 기준선으로 기록합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "launch-email-kit",
    "phase": 1,
    "start": 14,
    "end": 34,
    "kind": "campaign",
    "en": "Build the launch email kit",
    "ko": "런치 이메일 키트 제작",
    "channels": [
      "claude"
    ],
    "steps": [
      "Create reusable HubSpot templates for launch emails.",
      "Write announcement, onboarding and model roundup formats."
    ],
    "stepsKo": [
      "런치 이메일에 쓸 HubSpot 템플릿을 만듭니다.",
      "공지·온보딩·모델 라운드업 양식을 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "lifecycle-audit",
      "launch-calendar"
    ]
  },
  {
    "id": "icp-fit-lists",
    "phase": 1,
    "start": 26,
    "end": 52,
    "kind": "research",
    "en": "Build fit-tiered account lists",
    "ko": "적합도별 계정 리스트 구축",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Score signups and enquiries by company fit in Clay.",
      "Define A, B and C tiers with Sales and RevOps."
    ],
    "stepsKo": [
      "Clay로 가입과 문의 기업의 적합도를 점수화합니다.",
      "세일즈와 A·B·C 등급 기준을 맞춥니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "lifecycle-audit",
      "baseline-funnel"
    ]
  },
  {
    "id": "launch-landing-pages",
    "phase": 1,
    "start": 17,
    "end": 48,
    "kind": "conversion",
    "en": "Ship launch and paid landing pages",
    "ko": "런치·유료 유입 랜딩 제작",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Build one reusable page template for launches and ads.",
      "Add model benchmarks, pricing and a free credit call to action."
    ],
    "stepsKo": [
      "런치와 광고에 쓸 랜딩 템플릿을 하나 만듭니다.",
      "벤치마크·가격·무료 크레딧 버튼을 넣습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-funnel"
    ]
  },
  {
    "id": "weekly-newsletter",
    "phase": 1,
    "start": 20,
    "end": 90,
    "kind": "campaign",
    "en": "Send the weekly model newsletter",
    "ko": "주간 모델 뉴스레터 발송",
    "channels": [
      "claude"
    ],
    "steps": [
      "Email one new model and one use case every week.",
      "Reuse the blog What's New roundup for the copy."
    ],
    "stepsKo": [
      "매주 새 모델 하나와 활용 사례 하나를 보냅니다.",
      "블로그 월간 업데이트를 초안으로 재활용합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "launch-email-kit"
    ],
    "repeatEvery": 7
  },
  {
    "id": "ai-launch-workflow",
    "phase": 1,
    "start": 15,
    "end": 40,
    "kind": "building",
    "en": "Automate launch copy with Claude",
    "ko": "Claude로 런치 카피 자동화",
    "channels": [
      "claude"
    ],
    "steps": [
      "Draft launch emails and page copy from a Claude prompt.",
      "Chain n8n or Zapier steps for specs, reviews and scheduling."
    ],
    "stepsKo": [
      "Claude 프롬프트로 런치 이메일과 페이지 초안을 씁니다.",
      "n8n으로 스펙 정리·검수·예약 발송을 연결합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "launch-calendar",
      "lifecycle-audit"
    ]
  },
  {
    "id": "nurture-signups",
    "phase": 2,
    "start": 20,
    "end": 46,
    "kind": "conversion",
    "en": "Build fit-tiered signup nurture",
    "ko": "적합도별 가입 너처 구축",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Route new signups by fit tier to their first API call.",
      "Send tier-specific onboarding emails and usage nudges."
    ],
    "stepsKo": [
      "가입을 적합도별로 나눠 첫 API 호출로 이끕니다.",
      "등급별 온보딩 메일과 사용 독려를 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "lifecycle-audit",
      "posthog-events"
    ]
  },
  {
    "id": "expansion-campaign",
    "phase": 2,
    "start": 54,
    "end": 88,
    "kind": "campaign",
    "en": "Drive expansion to compute",
    "ko": "컴퓨트 확장 캠페인",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Email API customers about serverless and GPU compute.",
      "Use usage data to pick the most likely expanders."
    ],
    "stepsKo": [
      "API 고객에게 서버리스를 알리는 캠페인을 보냅니다.",
      "사용량 데이터로 확장 가능성이 큰 고객을 고릅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-fit-lists",
      "nurture-signups"
    ]
  },
  {
    "id": "sales-enquiry-nurture",
    "phase": 2,
    "start": 33,
    "end": 56,
    "kind": "conversion",
    "en": "Nurture sales enquiries by tier",
    "ko": "문의 리드 적합도별 너처",
    "channels": [
      "slack"
    ],
    "steps": [
      "Send sales enquiries tiered emails before a first call.",
      "Hand high-fit accounts to Sales with context attached."
    ],
    "stepsKo": [
      "영업 문의를 등급별로 나눠 상담 전 메일을 보냅니다.",
      "적합도 높은 계정은 맥락과 함께 세일즈에 넘깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-fit-lists",
      "posthog-events"
    ]
  },
  {
    "id": "onboarding-ab-test",
    "phase": 2,
    "start": 30,
    "end": 60,
    "kind": "testing",
    "en": "Test the onboarding email sequence",
    "ko": "온보딩 이메일 실험",
    "channels": [],
    "steps": [
      "Test two onboarding emails that push a first API call.",
      "Split new signups evenly for two weeks and read results."
    ],
    "stepsKo": [
      "첫 API 호출을 이끄는 온보딩 메일 두 안을 비교합니다.",
      "신규 가입을 2주간 나눠 결과를 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "posthog-events",
      "nurture-signups"
    ]
  },
  {
    "id": "activation-test",
    "phase": 2,
    "start": 37,
    "end": 63,
    "kind": "experiment",
    "en": "Run an activation experiment",
    "ko": "활성화 실험 설계",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Test a new landing page offer against the current page.",
      "Swap the hero from model count to cost savings proof."
    ],
    "stepsKo": [
      "현재 페이지와 새 랜딩 제안을 비교 실험합니다.",
      "첫 화면을 모델 수에서 비용 절감 증거로 바꿉니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "posthog-events",
      "launch-landing-pages"
    ]
  },
  {
    "id": "dormant-reactivation",
    "phase": 2,
    "start": 56,
    "end": 84,
    "kind": "conversion",
    "en": "Win back dormant accounts",
    "ko": "휴면 계정 재활성화",
    "channels": [
      "slack"
    ],
    "steps": [
      "Email dormant accounts with one clear reason to return.",
      "Give Sales the accounts most likely to grow."
    ],
    "stepsKo": [
      "휴면 계정에 돌아올 이유 하나만 담아 메일을 보냅니다.",
      "성장 가능성이 큰 계정은 세일즈에 넘깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "icp-fit-lists",
      "nurture-signups"
    ]
  },
  {
    "id": "weekly-growth-backlog",
    "phase": 3,
    "start": 8,
    "end": 88,
    "kind": "planning",
    "en": "Run the weekly growth backlog",
    "ko": "주간 그로스 백로그 운영",
    "channels": [
      "slack",
      "docs"
    ],
    "steps": [
      "Pick the week's experiments and unconventional tactics.",
      "Score ideas by impact and effort, then assign owners."
    ],
    "stepsKo": [
      "이번 주 실험과 색다른 성장 아이디어를 고릅니다.",
      "효과와 노력으로 점수를 매기고 담당자를 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ],
    "repeatEvery": 7
  },
  {
    "id": "experiment-review",
    "phase": 3,
    "start": 30,
    "end": 86,
    "kind": "documentation",
    "en": "Update the experiment log",
    "ko": "실험 기록 문서 갱신",
    "channels": [
      "docs"
    ],
    "steps": [
      "Document every test, result and next action every fortnight.",
      "Scale winners and write down what failed."
    ],
    "stepsKo": [
      "매 테스트의 결과와 후속 조치를 2주마다 적습니다.",
      "이긴 실험은 확장하고 진 이유도 남깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "posthog-events",
      "weekly-growth-backlog"
    ],
    "repeatEvery": 14
  },
  {
    "id": "funnel-monitor",
    "phase": 3,
    "start": 10,
    "end": 90,
    "kind": "monitoring",
    "en": "Monitor the funnel every week",
    "ko": "주간 퍼널 지표 점검",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Watch signup, activation and conversion rates weekly.",
      "Flag drops in PostHog and GA4 before they compound."
    ],
    "stepsKo": [
      "가입·활성화·전환율을 매주 확인합니다.",
      "하락 신호를 PostHog와 GA4에서 바로 잡아냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-funnel"
    ],
    "repeatEvery": 7
  },
  {
    "id": "attribution-report",
    "phase": 3,
    "start": 56,
    "end": 88,
    "kind": "analytics",
    "en": "Build the monthly growth report",
    "ko": "월간 그로스 리포트 작성",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Report signups, activation and pipeline by channel monthly.",
      "Tie experiments to pipeline and expansion revenue."
    ],
    "stepsKo": [
      "채널별 가입·활성화·파이프라인을 매달 정리합니다.",
      "실험을 파이프라인과 확장 매출에 연결해 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "posthog-events",
      "funnel-monitor"
    ],
    "repeatEvery": 30
  },
  {
    "id": "launch-demo-videos",
    "phase": 1,
    "start": 12,
    "end": 90,
    "kind": "video",
    "en": "Publish launch demo videos",
    "ko": "런치 데모 영상 발행",
    "channels": [
      "youtube",
      "claude"
    ],
    "steps": [
      "Cut one short demo clip for every model launch.",
      "Post it with the launch email and landing page."
    ],
    "stepsKo": [
      "모델이 나올 때마다 짧은 데모 클립을 하나 만듭니다.",
      "런치 이메일·랜딩 페이지와 함께 올립니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "launch-calendar"
    ],
    "repeatEvery": 14
  }
];

const roadmapVersion = "20261226-runware-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'runware-growth-strategy-v1';
    const revisionKey = 'runware-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Sign up for Runware, run a first image request and review the pricing, serverless and GPU compute pages the way a new developer would.",
    "briefKo": "Runware에 가입해 첫 이미지 요청을 보내고, 새 개발자 눈으로 가격·서버리스·GPU 컴퓨트 페이지를 살펴봅니다.",
    "kpi": "Core product surfaces reviewed on day one",
    "kpiKo": "첫날 핵심 제품 화면 점검 완료",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "lifecycle-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Runware grew on product alone, so map every existing email, HubSpot form and lifecycle touch and list the gaps in onboarding, nurture and win-back.",
    "briefKo": "Runware는 제품만으로 성장했으므로 현재 이메일, HubSpot 폼, 라이프사이클 접점을 모두 정리하고 온보딩·너처·재활성화의 빈틈을 적습니다.",
    "kpi": "Inventory of live emails and workflows with owners",
    "kpiKo": "운영 중인 이메일과 워크플로 목록 및 담당자 정리",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "launch-calendar": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Sit with the Product Marketing Managers and turn the weekly model launches into a rolling calendar with owners, channels and ship dates.",
    "briefKo": "PMM들과 매주 쏟아지는 모델 런치를 담당자·채널·발송일이 있는 롤링 캘린더로 정리합니다.",
    "kpi": "Six weeks of launches mapped with owners",
    "kpiKo": "6주치 런치 일정과 담당자 매핑",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "posthog-events": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the event schema for landing page views, signups, first API key, first API call and first real usage, then ship it with product and web.",
    "briefKo": "랜딩 페이지 조회, 가입, 첫 API 키, 첫 API 호출, 첫 실제 사용까지 이벤트 스키마를 정의하고 제품·웹 팀과 함께 심습니다.",
    "kpi": "Events live for landing, signup, first API call and first usage",
    "kpiKo": "랜딩·가입·첫 API 호출·첫 사용 이벤트 수집 시작",
    "gate": "Event QA passed on staging before launch",
    "gateKo": "출시 전 스테이징에서 이벤트 검증 통과",
    "url": "/market-research/channels"
  },
  "baseline-funnel": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pull current landing page, signup and activation numbers from GA4 and HubSpot so every later experiment has a before number.",
    "briefKo": "GA4와 HubSpot에서 현재 랜딩·가입·활성화 수치를 뽑아 이후 모든 실험의 비교 기준을 만듭니다.",
    "kpi": "Baseline signup and first API call rates documented",
    "kpiKo": "가입·첫 API 호출 기준선 전환율 기록",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "launch-email-kit": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Design HubSpot templates and modular blocks that PMMs can drop launch details into, so a new model email ships the same week the model lands.",
    "briefKo": "PMM이 런치 정보만 넣으면 되는 HubSpot 템플릿과 모듈 블록을 만들어, 새 모델이 나온 주에 바로 이메일을 보낼 수 있게 합니다.",
    "kpi": "Three reusable templates shipped and used in a launch",
    "kpiKo": "재사용 템플릿 3종 제작 및 실제 런치에 사용",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "icp-fit-lists": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "With Sales and RevOps, define what an ideal-customer company looks like and enrich signup and enquiry accounts in Clay by fit tier.",
    "briefKo": "세일즈·RevOps와 이상적 고객사 기준을 정하고, Clay로 가입·문의 계정을 적합도 등급별로 보강합니다.",
    "kpi": "Fit scoring live for new signups and sales enquiries",
    "kpiKo": "신규 가입·영업 문의 적합도 점수화 운영",
    "gate": "Scoring rules signed off by Sales",
    "gateKo": "세일즈가 점수 기준 최종 승인",
    "url": "/market-research/search"
  },
  "launch-landing-pages": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "With design and web, ship a reusable landing page for model launches and paid traffic that leads with benchmarks, per-generation pricing and the business-email credit.",
    "briefKo": "디자인·웹 팀과 함께 벤치마크, 생성당 가격, 비즈니스 이메일 크레딧을 앞세운 런치·유료 유입용 랜딩 템플릿을 만듭니다.",
    "kpi": "Launch and paid pages live with CTA tracking",
    "kpiKo": "런치·광고 랜딩 공개 및 CTA 추적 확인",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "weekly-newsletter": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn Runware's weekly model arrivals into a short newsletter that gives developers one clear reason to come back and try the newest models.",
    "briefKo": "매주 새로 들어오는 모델을 짧은 뉴스레터로 정리해 개발자가 최신 모델을 써 보러 돌아올 이유를 만듭니다.",
    "kpi": "Weekly send live with open and click rates tracked",
    "kpiKo": "주간 발송 시작 및 오픈·클릭률 추적",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "ai-launch-workflow": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a Claude workflow that turns PMM launch briefs into first-draft emails, page sections and variant ideas, with n8n or Zapier moving data between tools.",
    "briefKo": "PMM 런치 브리프를 Claude로 이메일·페이지 섹션·변형 아이디어 초안으로 바꾸고, n8n이나 Zapier로 도구 사이 데이터를 옮깁니다.",
    "kpi": "Hours saved per launch documented on two launches",
    "kpiKo": "런치 2건에서 절감 시간 기록",
    "gate": "Human edit pass on every AI draft",
    "gateKo": "모든 AI 초안은 사람이 검수",
    "url": "/"
  },
  "nurture-signups": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Set up HubSpot nurture for new signups tiered by company fit, taking high-potential accounts from signup to their first API call and first real usage.",
    "briefKo": "신규 가입을 기업 적합도별로 나눈 HubSpot 너처를 세팅해, 잠재력 높은 계정을 가입에서 첫 API 호출과 실제 사용까지 이끕니다.",
    "kpi": "Signup to first API call rate by fit tier",
    "kpiKo": "적합도 등급별 가입에서 첫 API 호출 전환율",
    "gate": "Emails reviewed before send",
    "gateKo": "발송 전 이메일 검토 통과",
    "url": "/market-research/channels"
  },
  "expansion-campaign": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run lifecycle campaigns that move existing model API customers into serverless inference and reserved GPU capacity, using usage signals to choose the audience.",
    "briefKo": "사용량 신호로 대상을 골라, 기존 모델 API 고객을 서버리스 추론과 예약 GPU 용량으로 옮기는 라이프사이클 캠페인을 운영합니다.",
    "kpi": "Expansion revenue from targeted accounts",
    "kpiKo": "타깃 계정의 확장 매출",
    "gate": "Only contact accounts with active usage in last 90 days",
    "gateKo": "최근 90일 사용 계정만 발송",
    "url": "/market-research/opportunities"
  },
  "sales-enquiry-nurture": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build the enquiry track of the fit-tiered nurture so high-potential accounts get proof, benchmarks and a fast route to a sales conversation.",
    "briefKo": "적합도별 너처의 문의 트랙을 만들어 잠재력 높은 계정에 근거와 벤치마크를 주고 빠르게 상담으로 연결합니다.",
    "kpi": "Enquiry to sales conversation rate",
    "kpiKo": "문의에서 세일즈 상담 전환율",
    "gate": "Sales agrees handoff criteria",
    "gateKo": "세일즈와 인계 기준 합의",
    "url": "/market-research/opportunities"
  },
  "onboarding-ab-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A/B test subject lines and first-step calls to action in the onboarding email, with new signups split evenly for two weeks.",
    "briefKo": "온보딩 이메일의 제목과 첫 단계 버튼을 2주간 신규 가입자 절반씩 나눠 A/B 테스트합니다.",
    "kpi": "First API call rate lifts over control",
    "kpiKo": "첫 API 호출률이 대조군 대비 상승",
    "gate": "Call a winner only after two weeks or enough sends",
    "gateKo": "2주 또는 충분한 발송 후에만 승자 결정",
    "url": "/market-research/opportunities"
  },
  "activation-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Design a structured experiment on the signup to activation step, testing whether leading with measured cost savings lifts first API calls from new accounts.",
    "briefKo": "가입에서 활성화로 가는 단계에서 측정된 비용 절감을 앞세우면 첫 API 호출이 늘어나는지 검증합니다.",
    "kpi": "Signup to activation lift with an honest readout",
    "kpiKo": "가입에서 활성화 상승폭과 솔직한 결과 기록",
    "gate": "Minimum sample reached before calling it",
    "gateKo": "최소 표본 도달 전 결론 보류",
    "url": "/market-research/opportunities"
  },
  "dormant-reactivation": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Segment dormant API accounts by past usage and fit, send a short reactivation sequence and route the accounts most likely to grow to Sales.",
    "briefKo": "휴면 API 계정을 과거 사용량과 적합도로 나눠 짧은 재활성화 메시지를 보내고, 성장 가능성이 큰 계정은 세일즈에 넘깁니다.",
    "kpi": "Reactivated accounts and pipeline from routed accounts",
    "kpiKo": "재활성화 계정 수와 인계 계정의 파이프라인",
    "gate": "No more than one win-back send per month",
    "gateKo": "재활성화 메일은 월 1회 이하",
    "url": "/market-research/opportunities"
  },
  "weekly-growth-backlog": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Keep one prioritised growth backlog including unconventional tactics, review it every week and move the top item into build.",
    "briefKo": "색다른 성장 아이디어까지 포함한 우선순위 백로그를 하나 두고 매주 점검해 가장 위 항목을 실행으로 옮깁니다.",
    "kpi": "Weekly review held and one item moved forward per week",
    "kpiKo": "주간 점검 유지 및 매주 1개 항목 진행",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "experiment-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Keep a living experiment log so the growth team scales what worked and stops repeating what did not.",
    "briefKo": "실험 로그를 계속 갱신해 성공한 실험은 확장하고 실패한 실험은 반복하지 않게 합니다.",
    "kpi": "Every live test logged with a decision",
    "kpiKo": "모든 진행 실험에 결과와 결정 기록",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "funnel-monitor": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A weekly check of the funnel in PostHog and GA4 covering traffic by source, signups by fit tier, first API calls and sales conversations.",
    "briefKo": "PostHog와 GA4로 채널별 유입, 등급별 가입, 첫 API 호출, 세일즈 상담을 매주 점검합니다.",
    "kpi": "Weekly funnel snapshot shared with the growth team",
    "kpiKo": "주간 퍼널 스냅샷을 그로스 팀에 공유",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "attribution-report": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A monthly readout tying channel and experiment results to ideal-customer signups, activation, pipeline and expansion revenue.",
    "briefKo": "채널과 실험 결과를 이상적 고객 가입, 활성화, 파이프라인, 확장 매출에 연결한 월간 리포트를 만듭니다.",
    "kpi": "One-page monthly report for the Head of Growth Marketing",
    "kpiKo": "그로스 마케팅 책임자용 월간 1페이지 리포트",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "launch-demo-videos": {
    "priority": "P2",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn each weekly model drop into a short demo clip that PMMs can attach to the launch email, landing page and developer channels, so every launch has a story people can see in ten seconds.",
    "briefKo": "매주 나오는 모델을 PMM이 런치 이메일·랜딩 페이지·개발자 채널에 붙일 수 있는 짧은 데모 클립으로 만들어, 모든 런치에 열 초 안에 보이는 이야기가 생기게 합니다.",
    "kpi": "One demo clip per launch, published in the same week",
    "kpiKo": "런치마다 데모 클립 1개, 같은 주 발행",
    "gate": "",
    "gateKo": "",
    "url": "/"
  }
};
