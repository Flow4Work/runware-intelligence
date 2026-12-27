type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "launch-shipping",
    "name": [
      "Launch shipping loop",
      "런치 실행 루프"
    ],
    "steps": [
      "Each week pull upcoming model launches from PMMs, pick the tier, then ship the email, landing page and newsletter entry on time.",
      "매주 PMM의 예정 런치를 받아 등급을 정하고 이메일·랜딩 페이지·뉴스레터를 제때 발송합니다."
    ],
    "measurement": [
      "Launch ship rate on time and launch email click rate",
      "런치 정시 발송률과 런치 이메일 클릭률"
    ],
    "channels": [
      "hubspot",
      "slack",
      "claude"
    ]
  },
  {
    "id": "lifecycle-nurture",
    "name": [
      "Fit-tiered nurture loop",
      "적합도별 너처 루프"
    ],
    "steps": [
      "Score each new signup and enquiry by company fit, then run tier-specific emails toward first API call, sales conversation, expansion or reactivation.",
      "새 가입과 문의를 적합도로 점수화하고, 등급별 이메일로 첫 API 호출·세일즈 상담·확장·재활성화를 이끕니다."
    ],
    "measurement": [
      "Signup to first API call rate, enquiry to conversation rate, expansion revenue",
      "가입에서 첫 API 호출률, 문의에서 상담률, 확장 매출"
    ],
    "channels": [
      "hubspot",
      "analytics",
      "slack"
    ]
  },
  {
    "id": "experiment-cadence",
    "name": [
      "Weekly experiment cadence",
      "주간 실험 리듬"
    ],
    "steps": [
      "Groom the growth backlog every week, launch one clean test, wait for a fair sample and record the readout in the experiment log.",
      "매주 그로스 백로그를 정리하고 실험 하나를 깔끔하게 시작해 표본을 채운 뒤 결과를 실험 로그에 남깁니다."
    ],
    "measurement": [
      "Tests shipped per month and win rate",
      "월 실험 수와 성공률"
    ],
    "channels": [
      "experiment",
      "analytics",
      "docs"
    ]
  },
  {
    "id": "ai-automation",
    "name": [
      "Claude automation loop",
      "Claude 자동화 루프"
    ],
    "steps": [
      "Feed PMM briefs, launch notes and usage data into Claude prompts and n8n or Zapier flows to draft copy, segments and reports faster.",
      "PMM 브리프, 런치 노트, 사용량 데이터를 Claude 프롬프트와 n8n·Zapier 흐름에 넣어 카피·세그먼트·리포트 초안을 빠르게 만듭니다."
    ],
    "measurement": [
      "Turnaround time from launch brief to shipped email",
      "런치 브리프부터 이메일 발송까지 걸리는 시간"
    ],
    "channels": [
      "claude",
      "hubspot",
      "docs"
    ]
  },
  {
    "id": "funnel-reporting",
    "name": [
      "Funnel measurement loop",
      "퍼널 측정 루프"
    ],
    "steps": [
      "Review PostHog and GA4 events weekly, attribute signups, activation and pipeline to channels and experiments, then brief the Head of Growth Marketing monthly.",
      "PostHog와 GA4 이벤트를 매주 보고 가입·활성화·파이프라인을 채널과 실험에 연결한 뒤 매달 그로스 마케팅 책임자에게 보고합니다."
    ],
    "measurement": [
      "Funnel conversion by channel and fit tier",
      "채널·적합도 등급별 퍼널 전환율"
    ],
    "channels": [
      "analytics",
      "docs"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "launch-shipping",
  "lifecycle-audit": "lifecycle-nurture",
  "launch-calendar": "launch-shipping",
  "posthog-events": "funnel-reporting",
  "baseline-funnel": "funnel-reporting",
  "launch-email-kit": "launch-shipping",
  "icp-fit-lists": "lifecycle-nurture",
  "launch-landing-pages": "launch-shipping",
  "weekly-newsletter": "launch-shipping",
  "ai-launch-workflow": "ai-automation",
  "nurture-signups": "lifecycle-nurture",
  "expansion-campaign": "lifecycle-nurture",
  "sales-enquiry-nurture": "lifecycle-nurture",
  "onboarding-ab-test": "experiment-cadence",
  "activation-test": "experiment-cadence",
  "dormant-reactivation": "lifecycle-nurture",
  "weekly-growth-backlog": "experiment-cadence",
  "experiment-review": "experiment-cadence",
  "funnel-monitor": "funnel-reporting",
  "attribution-report": "funnel-reporting",
  "launch-demo-videos": "launch-shipping"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
