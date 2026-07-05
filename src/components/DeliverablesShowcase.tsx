/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  CheckCircle2, 
  ShieldAlert, 
  Languages, 
  Calendar as CalendarIcon, 
  MessageSquare, 
  Layout, 
  RefreshCw, 
  ArrowRight, 
  AlertTriangle, 
  PhoneCall, 
  Check, 
  UserCheck, 
  Clock, 
  MessageCircle, 
  User
} from 'lucide-react';

interface Deliverable {
  id: string;
  title: string;
  badge: string;
}

export default function DeliverablesShowcase() {
  const [activeTab, setActiveTab] = useState<string>('multilang-landing');

  const deliverables: Deliverable[] = [
    { id: 'copy-compare', title: '수정 전/후 문구 비교', badge: '문구 리스크 우회' },
    { id: 'compliance-checklist', title: '의료광고 리스크 체크표', badge: '의료법 준수' },
    { id: 'multilang-landing', title: '다국어 랜딩페이지 샘플', badge: '현지화 최적화' },
    { id: 'sns-calendar', title: 'SNS 콘텐츠 월간 캘린더', badge: '정기 유입 채널' },
    { id: 'chatbot-interconnect', title: '문의폼·챗봇 연결 화면', badge: '이탈방지 동선' },
    { id: 'crm-status-board', title: 'CRM 상담 상태 보드', badge: '고객 여정 트래킹' },
  ];

  // TAB 1 Data: Before / After Text Compare
  const [customDraft, setCustomDraft] = useState<string>('부작용 없는 안전한 주름 보톡스로 100% 만족을 약속드립니다.');
  const [compliancyScore, setCompliancyScore] = useState<number>(35);
  const [detectedIssues, setDetectedIssues] = useState<string[]>([
    '"부작용 없는" — 의료법 제56조 부작용 미표기 금지 위반 우려',
    '"100% 만족" — 효과 보증 및 소비자 현혹 금지 조항 저촉 조항',
    '"약속드립니다" — 지나친 단정적 효과 약속 허위광고 예방'
  ]);
  const [afterCopy, setAfterCopy] = useState({
    ko: '풍부한 시술 경험을 갖춘 의료진과의 일대일 맞춤 상담을 거쳐 적절한 용량을 결정하며, 드물게 멍과 주입부 압통이 동반될 수 있음을 충분히 안내한 뒤 안전을 도모해 진행합니다.',
    ja: '「経験豊富な医師による1:1相談」を通じて適切な注入量を決定します。稀に内出血や微小な痛みを伴う場合がありますが、事前に注意事項を詳しくご説明した上で施術を行います。',
    zh: '由经验丰富的医生进行1对1深度咨询以确定合适的使用剂量。极少数情况下可能会伴有微小的瘀青或局部压痛，我们会在术前充分告知注意事项后，在安全首位的前提下进行施术。'
  });

  const handleCopyPresetSelect = (preset: 'preset1' | 'preset2' | 'preset3') => {
    if (preset === 'preset1') {
      setCustomDraft('부작용 없는 안전한 주름 보톡스로 100% 만족을 약속드립니다.');
      setCompliancyScore(35);
      setDetectedIssues([
        '"부작용 없는" — 의료법 제56조 부작용 미표기 금지 위반 우려',
        '"100% 만족" — 효과 보증 및 소비자 현혹 금지 조항 저촉 조항',
        '"약속드립니다" — 지나친 단정적 효과 약속 허위광고 예방'
      ]);
      setAfterCopy({
        ko: '풍부한 시술 경험을 갖춘 의료진과의 일대일 맞춤 상담을 거쳐 적절한 용량을 결정하며, 드물게 멍과 주입부 압통이 동반될 수 있음을 충분히 안내한 뒤 안전을 도모해 진행합니다.',
        ja: '「経験豊富な医師による1:1相談」を通じて適切な注入量を決定します。稀に内出血や微小な痛みを伴う場合がありますが、事前に注意事項を詳しくご説明した上で施術を行います。',
        zh: '由经验丰富的医生进行1对1深度咨询以确定合适的使用剂量。极少数情况下可能会伴有微小的瘀青或局部压痛，我们会在术前充分告知注意事项后，在安全首位的前提下进行施术。'
      });
    } else if (preset === 'preset2') {
      setCustomDraft('한 번의 시술로 확실한 화이트닝 미백 효과를 책임집니다.');
      setCompliancyScore(45);
      setDetectedIssues([
        '"한 번의 시술로" — 1회 효과에 대한 객관적 증명 미흡',
        '"확실한 효과" — 효과의 즉각성/유효성 단정 금지 조항 위반',
        '"책임집니다" — 치료비 보장 혹은 환자 유인을 연상시키는 위반 장벽'
      ]);
      setAfterCopy({
        ko: '스킨 부스터 성분을 고르게 침투시켜 맑고 투명한 피부 장벽 개선을 도우며, 환자 개개인의 피부 두께와 멜라닌 분포도에 맞게 에너조절 상담 후 진행합니다.',
        ja: 'スキンブースター成分を均一に浸透させ、透き通るような肌バリアの改善をサポートします。患者様個人の肌の厚みやメラニンの分布に合わせて相談を行い治療を設定します。',
        zh: '通过使水光赋活因子均匀渗透，辅助改善清透莹亮肌肤屏障。结合每位患者特有的皮肤厚度及黑色素分布情况，详细沟通后量身定制能量参数与诊疗方案。'
      });
    } else {
      setCustomDraft('단 일주일이면 연예인 이중턱이 뼈를 깎지 않고 드라마틱하게 사라집니다!');
      setCompliancyScore(20);
      setDetectedIssues([
        '"단 일주일" — 치료 효과 시기 및 속성을 지나치게 상징화 하거나 단정',
        '"연예인 이중턱" — 소비자 오인 자극성 유명 브랜드 허위 소구',
        '"드라마틱하게 사라집니다" — 치료 효과를 침소봉대하여 과대광고 유도'
      ]);
      setAfterCopy({
        ko: '전반적인 턱밑 주선과 불필요한 지방 세포층의 감소 유도를 위해 알맞은 고주파 레이저 상담을 진행하며, 약 2-4주간의 재생 간격을 통해 서서히 날렵한 유려함을 더합니다.',
        ja: 'あご下のラインと不要な脂肪細胞層の減少を促すため、適切な高周波レーザー相談を実施します。約2〜4週間のターンオーバー期間を経て、徐々にシャープな輪郭へと導きます。',
        zh: '针对下颌缘和多余脂肪层进行射频激光治疗，通过约2-4周的代谢周期，安全渐进地帮助您塑造流畅柔和的下巴轮廓线条。'
      });
    }
  };

  // TAB 2 Data: Risk Checklist
  const [checklist, setChecklist] = useState([
    { id: 'check1', text: '부작용이나 주의사항에 대한 명시를 누락했나요?', checked: true, penalty: 25 },
    { id: 'check2', text: '“효과보증”, “100% 완치” 성향의 문구를 포함했나요?', checked: true, penalty: 30 },
    { id: 'check3', text: '유명인 협찬, 연예인 추천을 활용한 치료 후기 글인가요?', checked: false, penalty: 15 },
    { id: 'check4', text: '시술 ‘전’과 ‘후’ 사진을 동일한 조도/각도 표기 없이 사용했나요?', checked: true, penalty: 20 },
    { id: 'check5', text: '의료기관 종류(의원/병원)를 법적 기준에 맞춰 기재하지 않았나요?', checked: false, penalty: 10 },
  ]);

  const toggleCheck = (id: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const getRiskDetails = () => {
    const activePenalty = checklist.filter(c => c.checked).reduce((sum, item) => sum + item.penalty, 0);
    const score = Math.max(0, 100 - activePenalty);
    
    let status = '안전';
    let color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
    let progressColor = 'bg-emerald-500';
    let textDesc = '국내 및 글로벌 의료광고법 가이드라인을 거의 잘 준수한 안전한 광고안입니다. 플랫폼 검색 승인 및 영구 제재 리스크가 현저히 낮습니다.';

    if (score < 40) {
      status = '위험 (경고)';
      color = 'text-red-600 bg-red-50 border-red-200';
      progressColor = 'bg-red-500';
      textDesc = '의료광고법 위반 가능성이 심각하게 높은 상태입니다. 페이스북, 인스타그램, 틱톡 등 SNS 광고 집행 시 계정이 즉시 차단되거나 보건당국의 행적 처벌 리스크가 존재합니다.';
    } else if (score < 80) {
      status = '주의 요함';
      color = 'text-amber-600 bg-amber-50 border-amber-200';
      progressColor = 'bg-amber-500';
      textDesc = '일부 조항이 가이드를 상충하고 있습니다. 타겟 플랫폼의 자동 심사 봇에 걸리거나 신고 대상이 될 수 있으니 순화 표현 사용을 제안합니다.';
    }

    return { score, status, color, progressColor, textDesc };
  };

  const riskResult = getRiskDetails();

  // TAB 3 Data: Landing Page Preview
  const [landingLang, setLandingLang] = useState<'ko' | 'ja' | 'en' | 'zh'>('ja');
  const landingMockData = {
    ko: {
      tag: '맞춤형 리프팅 페어',
      title: '자연스러운 나다움, 무너지지 않는 실루엣',
      desc: '하루의 시술로 확실함을 약속하는 대신, 정교한 초음파 디자인으로 불필요한 열 손상을 피하고 개인의 골격선에 긴장감을 불어넣습니다.',
      warning: '※ 울쎄라 시술 시 드물게 경미한 홍반, 가벼운 통증 및 멍이 발생할 수 있습니다.',
      cta: '라인으로 즉시 1:1 상담받기',
    },
    ja: {
      tag: 'カスタマイズリフティング',
      title: '自然な私らしさ、崩れないシルエットへ',
      desc: '1日での劇的な変化を確約する代わりに、精緻な超音波デザインで不要な熱損傷を避け、個人の骨格線に沿ってハリとしなやかさをもたらします。',
      warning: '※ウルセラ施術時、稀に軽微な赤み、軽い痛み、内出血が発生することがあります。',
      cta: 'LINEで今すぐ1:1相談する',
    },
    en: {
      tag: 'Customized Ultra-Lifting',
      title: 'Effortless Radiance, Enduring Contour',
      desc: 'Instead of committing to instant changes, we employ precise ultrasound mapping to avoid heat damage, restoring structured elasticity along your natural facial contours.',
      warning: '* Ultherapy can occasionally cause transient erythema, minor tenderness, or mild bruising.',
      cta: 'Request 1:1 Consultation via WhatsApp',
    },
    zh: {
      tag: '定制化超声抗衰提升',
      title: '唤醒原生之美，重塑充盈面部轮廓',
      desc: '我们不盲目承诺瞬间巨变，而是采用精准的可视化超声波对皮肤进行分层聚焦，避开多余的热损伤，在您的原生骨骼曲线上紧致重塑。',
      warning: '※ 超声提升过程中，极少数情况下可能会伴随轻微发红、短时微痛或偶发瘀青。',
      cta: '立即通过 微信 进行1v1诊疗咨询',
    }
  };

  // TAB 4 Data: SNS Calendar Month
  const [activeDay, setActiveDay] = useState<number>(1);
  const calendarDays = [
    { day: 1, title: '시술 직후 멍/부기 리스크 정돈', type: '인스타그램 피드', country: '일본 타겟' },
    { day: 5, title: '보건복지부 리스크 우회 QA', type: '블로그 리포터', country: '공통 영어 타겟' },
    { day: 10, title: '시술 전 주의사항 자가진단', type: '인스타그램 릴스', country: '동남아 영어 타겟' },
    { day: 15, title: '원내 청결도 & 안심 케어 보증', type: '카드가이드 슬라이드', country: '중국 타겟' },
  ];

  const getCalendarContent = (dayNum: number) => {
    switch (dayNum) {
      case 1:
        return {
          country: '🇯🇵 일본 (Japan)',
          channel: 'Instagram Feed Carousels',
          objective: '시술 직후의 일시적 증상(멍, 붓기)을 부작용으로 오인해 불안해하는 고객을 위해, 일본 환자 맞춤형 정돈된 어휘로 마사크 및 완화 팁 피드 발행',
          koreanSource: '붓기나 멍이 엄청 생기는데 연고 열심히 바르시면 이주일 내로 무조건 원래대로 복귀해요.',
          japaneseDest: '施術後の腫れや内出血は一時的な皮膚の保護反応です。お配りするハトムギケア配合バームを併用いただくことで、通常1～2週間のサイクルに沿って緩やかに落ち着きます。',
          hashtags: '#韓国美容皮膚科 #ダウンタイムケア #ウルセラダウンタイム #カンナム皮膚科'
        };
      case 5:
        return {
          country: '🌐 글로벌 영어권 (Global English)',
          channel: 'Blog Insight Series',
          objective: '국산 필러 제품군과 글로벌 오리지널 제제의 차이에 대해 효과 보정 문장 필터링 후, 투명하게 입증된 허가 요인 중심의 객관적 QA 기사 배포',
          koreanSource: '더 안전한 프리미엄 수입 제제니까 아예 처짐이나 면역 부작용 걱정 없이 더 오래가요.',
          japaneseDest: 'The selection of premium filler formulations focuses on documented biocompatibility profiles. This approach assists in matching with your natural bone structures while mitigating local localized reaction risks over a stable degradation cycle.',
          hashtags: '#KbeautyInquiry #KoreanAesthetics #FillerScience #SeoulDermaGuide'
        };
      case 10:
        return {
          country: '🇸🇬🇸🇬 동남아 영어권 (SEA English)',
          channel: 'Instagram Reels Video Outlines',
          objective: '환자별 리프팅 시술 주체 결정 가이드 및 시술 전 주의사항 체크 (임신 여부 및 아스피린 복용 차단 가이드)를 감각적인 리듬 릴스로 영상 연출',
          koreanSource: '꼭 검사부터 받아보셔야 나중에 얼굴 대칭 망가지는 걸 확실히 막을 수 있습니다.',
          japaneseDest: 'Taking time for a pre-procedural medical audit helps identify temporary vascular conditions. This precautionary checklist ensures symmetric muscle and structural relaxation vectors during thermal-lifting treatment.',
          hashtags: '#SeoulBeautyClinic #UltherapySingapore #PreCareProtocol'
        };
      case 15:
        return {
          country: '🇨🇳 중국 (China)',
          channel: 'WeChat Content Card Artworks',
          objective: '의료기관 내 상주 통역 인프라 및 전담 수면 실장의 안전 산소 및 환자 모니터링 시스템을 원화가 있는 일러스트 카드 가이드로 안심 전달',
          koreanSource: '외국어 전혀 필요 없고 완벽한 마취로 고통 하나도 없이 눈 뜨면 이뻐져 있을 거에요.',
          japaneseDest: '本院配备了1对1专属中文同声医务协助。在先进数字监护设备的全程心率与血氧监测保障下，资深麻醉学科医生协同保驾，让您在温馨静谧的独立诊疗环境中，体验无顾虑的舒适肌因抗衰旅程。',
          hashtags: '#韩国皮肤管理 #江南整形外科 #韩医专职中文服务 #微整形注意事项'
        };
      default:
        return {};
    }
  };

  const currentCal = getCalendarContent(activeDay);

  // TAB 5 Data: Chatbot Simulation
  const [chatStep, setChatStep] = useState<number>(0);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'user', text: 'こんにちは！ウルセラの予約を考えているのですが、施術後すぐにお化粧をして帰宅できますか？当日飛行機に乗る予定もあります。' },
    { sender: 'sys-trans', text: '(자동번역: 안녕하세요! 울쎄라 예약을 생각 중인데 시술 후 바로 화장하고 귀가할 수 있나요? 당일 비행기를 타는 일정도 있습니다.)', type: 'translation' },
    { sender: 'bot', text: 'お問い合わせありがとうございます！ウルセラは極超音波方式のため皮膚表面に傷を残さず、施術直後からお化粧をしてのご帰宅が可能です。ただし軽い赤みが出る場合がございますので、機内の乾燥対策に十分な保湿成分（セラミドや水分ベースの保護液）でケアしていただくことを推奨しております。ケア製品をお探しの場合は、本院でダウンタイム用に処方される低刺激バリアクリームも当日お求めいただけます。', type: 'response' }
  ]);

  const runChatSample = (scenario: number) => {
    setChatStep(scenario);
    if (scenario === 1) {
      setChatMessages([
        { sender: 'user', text: 'こんにちは！ウルセラの予約を考えているのですが、施術後すぐにお化粧をして帰宅できますか？当日飛行機に乗る予定もあります。' },
        { sender: 'sys-trans', text: '🔄 실시간 번역: 안녕하세요! 울쎄라 예약을 고려 중인데, 시술 후 바로 화장하고 귀가해도 될까요? 당일 비행기 탑승 일정도 잡혀 있습니다.', type: 'translation' },
        { sender: 'bot', text: '✨ TRUSTA AI 챗봇의 추천 문구 응답:\n\nお問合せありがとうございます！ウルセラは非侵襲性の超音波施術です。皮膚表面層を傷つけない仕組みであるため、基本的には施術直後にお化粧をしてご帰宅いただけます。当日フライトでの乾燥刺激を抑えるため、肌水分保護を高圧キープする水和アプローチと、低刺激サンスクリーンの丁寧な併用を本院スタッフがご案内いたします。ご帰港中も安心して美肌をご維持ください。', type: 'response' }
      ]);
    } else {
      setChatMessages([
        { sender: 'user', text: '请问做完微针注射（MTS）之后，脸上红肿得厉害，大概几天可以完全消退呢？我需要带什么护肤品过去？' },
        { sender: 'sys-trans', text: '🔄 실시간 번역: MTS(미세침 시술)를 마친 후에 얼굴이 많이 붉어지거나 붓는데 보통 며칠 정도 후에 가라앉나요? 어떤 기초화장품을 가져와야 하나요?', type: 'translation' },
        { sender: 'bot', text: '✨ TRUSTA AI 챗봇의 추천 문구 응답:\n\n您好！MTS微针导入属于一种温和疏通角质和刺激皮下胶原的微创疗法。根据个人角质屏障的薄硬程度，表层微红通常会在24至48小时内自然舒缓。建议您当天无需随身携带碱性或过多酒精成分的基础护肤品，我们会免费为您配制一支无额外香精添加的极简屏障舒缓水和物理防晒，贴心护驾您的敏感期。', type: 'response' }
      ]);
    }
  };

  // TAB 6 Data: CRM Leads Kanban Board
  const [leads, setLeads] = useState([
    { id: 'lead1', bg: 'border-l-4 border-l-blue-500', name: 'Sato Yuuka (일본)', funnel: '신규 문의 접수', notes: '라인 챗봇으로 울쎄라 400샷 통증 우려 사전 문의. 통증 경감 및 주사 마취 옵션 안내 대기 중.', date: '3분 전', status: 'ready' },
    { id: 'lead2', bg: 'border-l-4 border-l-amber-500', name: 'Zhang Xiaoming (중국)', funnel: '위험문구 필터링 & 안내 완료', notes: '상위 노출 포스트 중 "100% 모공 축소 원천 차단" 문구를 의료법 우회 표현 및 한글/중문 양식 번역 대입.', date: '12분 전', status: 'proofreading' },
    { id: 'lead3', bg: 'border-l-4 border-l-emerald-500', name: 'Alice Henderson (미국)', funnel: '동선 연결 & 예약 승인', notes: '왓츠앱 모바일 리프팅 시트에 의료 경고 필수 표기 제공. 6/24 오전 11:30 스킨리프팅 600샷 내원 확정.', date: '1시간 전', status: 'confirmed' },
  ]);

  const advanceLeadStatus = (id: string) => {
    setLeads(prev => prev.map(lead => {
      if (lead.id === id) {
        if (lead.status === 'ready') {
          return { ...lead, funnel: '위험문구 필터링 & 안내 완료', status: 'proofreading' };
        } else if (lead.status === 'proofreading') {
          return { ...lead, funnel: '동선 연결 & 예약 승인', status: 'confirmed' };
        } else {
          return { ...lead, funnel: '신규 문의 접수', status: 'ready' };
        }
      }
      return lead;
    }));
  };

  return (
    <div id="deliverableShowcase" className="w-full max-w-5xl mx-auto mt-6 bg-white border border-slate-200/80 rounded-3xl shadow-xl shadow-slate-100/40 overflow-hidden">
      {/* Dynamic Tab Row */}
      <div className="bg-slate-50/70 border-b border-slate-100 p-4 md:p-6 pb-2">
        <span className="text-xs font-black tracking-widest text-[#0f172a] uppercase px-3 py-1 bg-white border border-slate-200 rounded-full inline-block mb-3 shadow-xs">
          산출물 200% 상호작용
        </span>
        <h3 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          TRUSTA가 병원에 가져다 드리는 산출물을 직접 클릭해 보세요.
        </h3>
        <p className="text-sm text-slate-500 mb-4 max-w-3xl">
          해외환자 유치 마케팅 운영 및 번역, 의료법 컴플라이언스를 한 바퀴 누르는 것처럼 실시간 인터랙션 보드로 시연합니다.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {deliverables.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-full border transition-all cursor-pointer relative ${
                activeTab === tab.id
                  ? 'bg-[#0f172a] text-white border-transparent shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{tab.title}</span>
              {activeTab === tab.id && (
                <span className="absolute -top-1.5 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Contents Stage */}
      <div className="p-6 md:p-8">
        <AnimatePresence mode="wait">
          {/* TAB 1: Copy Before After Compare */}
          {activeTab === 'copy-compare' && (
            <motion.div
              key="copy-compare"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-500 mb-2">
                    <ShieldAlert className="w-3.5 h-3.5" /> 의료광고 자산 점검기
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 leading-tight mb-2">
                    자체 의료법 위험 필터링
                  </h4>
                  <p className="text-sm text-slate-500 mb-4">
                    일반적인 번역가나 마케터는 인지하지 못해 행정정지나 법적 제재를 당하는 위험 문근을 감지하고, 안전하면서도 고객의 신뢰를 극대화하는 컴플라이언스 톤으로 다국화합니다.
                  </p>
                </div>

                <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wide">문구 예방 필터 셋 테스트</p>
                  <div className="grid grid-cols-3 gap-2">
                    <button 
                      onClick={() => handleCopyPresetSelect('preset1')} 
                      className="px-2.5 py-1.5 text-xs font-bold font-sans bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-700 transition"
                    >
                      보톡스 보장
                    </button>
                    <button 
                      onClick={() => handleCopyPresetSelect('preset2')} 
                      className="px-2.5 py-1.5 text-xs font-bold font-sans bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-700 transition"
                    >
                      미백 확실함
                    </button>
                    <button 
                      onClick={() => handleCopyPresetSelect('preset3')} 
                      className="px-2.5 py-1.5 text-xs font-bold font-sans bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-700 transition"
                    >
                      이중턱 완전소멸
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {/* Before Box */}
                <div className="p-4 bg-orange-50/60 border border-orange-100 rounded-2xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-orange-700 bg-orange-100 px-2.5 py-0.5 rounded-full">수정 전 초안 (비보험/의료광고 저촉 위험)</span>
                    <span className="text-xs font-mono font-bold text-orange-600">위험률 {(100 - compliancyScore)}%</span>
                  </div>
                  <p className="text-sm text-slate-800 font-medium font-sans leading-relaxed">
                    {customDraft}
                  </p>
                  
                  <div className="mt-3 pt-3 border-t border-orange-100/50 space-y-1">
                    <p className="text-xs font-semibold text-orange-700">⚠️ 감지된 법적 이슈:</p>
                    {detectedIssues.map((issue, idx) => (
                      <p key={idx} className="text-xs text-slate-600 flex items-start gap-1">
                        <span className="text-orange-500">•</span> {issue}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Arrow Icon Indicator */}
                <div className="flex justify-center my-1 text-slate-300">
                  <ArrowRight className="w-6 h-6 rotate-90 lg:rotate-0" />
                </div>

                {/* After Box */}
                <div className="p-5 bg-emerald-50/60 border border-emerald-100 rounded-2xl relative overflow-hidden">
                  <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-24 h-24 bg-emerald-100/30 rounded-full blur-xl"></div>
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-emerald-600 fill-emerald-500" /> 세련된 신뢰적 문안 우회안
                    </span>
                    <span className="text-xs font-semibold text-emerald-600">컴플라이언스 준수 100%</span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-bold text-slate-500 block mb-0.5">🇰🇷 정돈된 국문 (Korean)</span>
                      <p className="text-sm text-slate-800 font-medium leading-relaxed">
                        {afterCopy.ko}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-emerald-100/50">
                      <span className="text-xs font-bold text-emerald-700 block mb-0.5 flex items-center gap-1">
                        🇯🇵 일본어 최적화 실무 표현 (Japanese) <span className="font-normal text-[10px] text-emerald-500">LINE/SNS 전송 적합</span>
                      </span>
                      <p className="text-sm text-slate-800 font-normal leading-relaxed italic">
                        {afterCopy.ja}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-emerald-100/50">
                      <span className="text-xs font-bold text-sky-700 block mb-0.5 flex items-center gap-1">
                        🇨🇳 중국 환자 안심 자연체 말투 (Chinese) <span className="font-normal text-[10px] text-sky-500">WeChat 공유 적합</span>
                      </span>
                      <p className="text-sm text-slate-800 font-normal leading-relaxed font-sans">
                        {afterCopy.zh}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: Compliance Checklist */}
          {activeTab === 'compliance-checklist' && (
            <motion.div
              key="compliance-checklist"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="mb-2">
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f172a] mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> 법무 실무용 정밀 평가지
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">
                    의료광고 리스크 실시간 모의 자가진단
                  </h4>
                  <p className="text-sm text-slate-500">
                    진단하고자 하는 마케팅 문구 조건에 해당되는 항목을 켜고 꺼보세요. 검출된 리스크와 위험 지표가 실시간 검수되어 반영됩니다.
                  </p>
                </div>

                <div className="space-y-3">
                  {checklist.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => toggleCheck(item.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                        item.checked
                          ? 'bg-slate-50/70 border-slate-300 shadow-xs'
                          : 'bg-white border-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
                        item.checked 
                          ? 'bg-slate-900 border-[#0f172a] text-white' 
                          : 'border-slate-300'
                      }`}>
                        {item.checked && <Check className="h-3 w-3" />}
                      </div>
                      <div className="text-xs md:text-sm">
                        <p className={`font-semibold ${item.checked ? 'text-slate-900' : 'text-slate-500'}`}>
                          {item.text}
                        </p>
                        {item.checked && (
                          <p className="text-[11px] text-red-500 font-medium mt-1">
                            ⚠️ 감점 요소 규정 위반 (-{item.penalty}점)
                          </p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-100/80 flex flex-col justify-between">
                <div>
                  <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                    실시간 의료광고 검증 엔진
                  </h5>

                  {/* Meter Circle / Progress Bar */}
                  <div className="text-center py-4">
                    <div className="inline-block relative">
                      <div className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                        {riskResult.score}점
                      </div>
                      <div className="text-xs text-slate-400 mt-1 font-medium font-mono">가이드 준수 상태</div>
                    </div>
                  </div>

                  {/* Status Tag */}
                  <div className={`w-full p-3 rounded-lg border text-sm font-bold text-center ${riskResult.color} mb-4`}>
                    안전 진단 결과: {riskResult.status}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {riskResult.textDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 text-center">
                  <p className="text-[11px] text-slate-400">
                    ※ TRUSTA는 매월 의료법과 다양한 플랫폼 정지 위반 단어 데이터베이스를 최신 상태로 유지 보증하고 있습니다.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: Multilingual Landing Page */}
          {activeTab === 'multilang-landing' && (
            <motion.div
              key="multilang-landing"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 mb-2">
                    <Languages className="w-3.5 h-3.5" /> 다국어 현지화 시뮬레이터
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 leading-tight mb-2">
                    번역기가 따라 할 수 없는 뉘앙스 차이
                  </h4>
                  <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                    의료 해외 고객들은 단순 기계 번역된 페이지에서 의구심을 품고 이탈합니다. 일본·중국·영미권 환자들이 익숙하게 생각하는 다정한 문체와 현지 UI 동선에 어우러지는 카피를 설계합니다.
                  </p>
                </div>

                {/* Controls */}
                <div className="space-y-2">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest block mb-1">
                    타겟 언어 변경하기
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setLandingLang('ja')}
                      className={`px-3 py-2 text-xs font-bold rounded-xl border flex items-center gap-2 cursor-pointer ${
                        landingLang === 'ja'
                          ? 'bg-[#0f172a] text-white border-transparent'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      🇯🇵 日本語 (Japanese)
                    </button>
                    <button
                      onClick={() => setLandingLang('zh')}
                      className={`px-3 py-2 text-xs font-bold rounded-xl border flex items-center gap-2 cursor-pointer ${
                        landingLang === 'zh'
                          ? 'bg-[#0f172a] text-white border-transparent'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      🇨🇳 简体中文 (Chinese)
                    </button>
                    <button
                      onClick={() => setLandingLang('en')}
                      className={`px-3 py-2 text-xs font-bold rounded-xl border flex items-center gap-2 cursor-pointer ${
                        landingLang === 'en'
                          ? 'bg-[#0f172a] text-white border-transparent'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      🇺🇸 English (Global)
                    </button>
                    <button
                      onClick={() => setLandingLang('ko')}
                      className={`px-3 py-2 text-xs font-bold rounded-xl border flex items-center gap-2 cursor-pointer ${
                        landingLang === 'ko'
                          ? 'bg-[#0f172a] text-white border-transparent'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      🇰🇷 한국어 원문 (Korean)
                    </button>
                  </div>
                </div>
              </div>

              {/* Smartphone Mock Preview */}
              <div className="lg:col-span-7 flex justify-center">
                <div className="w-full max-w-[340px] h-[524px] bg-slate-900 rounded-[40px] p-3 shadow-2xl relative border-4 border-slate-800">
                  {/* Speaker and Camera holes */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-10 flex items-center justify-center">
                    <div className="w-12 h-1 bg-slate-800 rounded-full mb-1"></div>
                  </div>

                  {/* Smartphone Frame Screen Container */}
                  <div className="w-full h-full bg-slate-50 rounded-[30px] overflow-hidden flex flex-col justify-between p-4 pt-8 relative text-slate-800 font-sans">
                    {/* Inner App Header */}
                    <div className="flex justify-between items-center pb-2 border-b border-slate-200/60 mb-2">
                      <span className="text-[10px] font-black tracking-widest text-slate-900">PRESTIGE SKIN</span>
                      <span className="text-[9px] text-slate-400 font-mono">SEOUL GANGNAM</span>
                    </div>

                    {/* App Hero Copy View */}
                    <div className="flex-1 flex flex-col justify-center text-center px-2 space-y-4">
                      <span className="inline-block mx-auto text-[9px] font-bold text-[#0f172a] bg-slate-200/60 px-2 py-0.5 rounded-full">
                        {landingMockData[landingLang].tag}
                      </span>
                      
                      <h4 className="text-base md:text-lg font-black tracking-tight text-slate-900 leading-tight">
                        {landingMockData[landingLang].title}
                      </h4>

                      <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                        {landingMockData[landingLang].desc}
                      </p>

                      <div className="p-2.5 bg-amber-50 border border-amber-100 rounded-xl text-left">
                        <p className="text-[9px] text-amber-700 leading-relaxed font-sans">
                          {landingMockData[landingLang].warning}
                        </p>
                      </div>
                    </div>

                    {/* App CTA Button Frame */}
                    <div>
                      <button className="w-full py-3 bg-slate-950 text-white rounded-2xl text-[11px] font-black flex items-center justify-center gap-1.5 shadow-sm">
                        <PhoneCall className="w-3 h-3 text-emerald-400 fill-emerald-500" />
                        {landingMockData[landingLang].cta}
                      </button>
                      <div className="text-center mt-1.5">
                        <span className="text-[8px] text-slate-400">Security checkout certified by TRUSTA CRM Core</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: SNS Content Calendar */}
          {activeTab === 'sns-calendar' && (
            <motion.div
              key="sns-calendar"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-4 space-y-2">
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f172a] mb-1">
                  <CalendarIcon className="w-3.5 h-3.5 text-indigo-500" /> 운영용 콘텐츠 기획 시트
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  매월 가득 채워지는 글로벌 정규 피드
                </h4>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                  일회성 광고에만 의존하지 않고, 다국어 환자들이 유입되어 지속적으로 안심하고 예약을 결심하도록 SNS(인스타그램, 소홍서, 라인 캘린더)에 정기발행될 원고들을 체계적으로 수립합니다.
                </p>

                {/* Simple Timeline Selector */}
                <div className="space-y-2">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">캘린더 일차별 선택</p>
                  {calendarDays.map((item) => (
                    <button
                      key={item.day}
                      onClick={() => setActiveDay(item.day)}
                      className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                        activeDay === item.day
                          ? 'bg-[#0f172a] text-white border-transparent'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${activeDay === item.day ? 'bg-slate-800 text-white' : 'bg-slate-100'}`}>
                          Day {item.day}
                        </span>
                        <span className="text-xs font-semibold truncate max-w-[130px]">{item.title}</span>
                      </div>
                      <span className="text-[10px] opacity-70 font-sans">{item.country}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Day Calendar Content Card */}
              <div className="lg:col-span-8 bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
                    <div>
                      <span className="text-xs font-bold text-sky-800 bg-sky-100 px-2.5 py-0.5 rounded-full mr-2">
                        {currentCal.country}
                      </span>
                      <span className="text-xs text-slate-400 font-medium font-sans">
                        채널: {currentCal.channel}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400">TRACK #{activeDay}</span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-bold text-slate-400 block mb-1">피드 기획 목적 / 타겟 고민 유발선</span>
                      <p className="text-xs md:text-sm text-slate-700 font-medium leading-relaxed font-sans">
                        {currentCal.objective}
                      </p>
                    </div>

                    <div className="p-3.5 bg-amber-50/60 border border-amber-100 rounded-xl">
                      <span className="text-xs font-bold text-amber-800 block mb-1">🇰🇷 병원 기초 한글 대안 초안</span>
                      <p className="text-xs text-slate-600 line-through">
                        {currentCal.koreanSource}
                      </p>
                    </div>

                    <div className="p-4 bg-white border border-slate-200/80 rounded-xl shadow-xs">
                      <span className="text-xs font-bold text-emerald-800 block mb-1">✨ 검수 후 기획 번역 텍스트 완성물</span>
                      <p className="text-xs md:text-sm text-slate-800 font-medium leading-relaxed">
                        {currentCal.japaneseDest}
                      </p>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 font-semibold block mb-1">추천 해시태그 풀 (SEO 최적화)</span>
                      <p className="text-xs text-indigo-600 font-mono">
                        {currentCal.hashtags}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  본 캘린더 데이터는 병원 브랜드와 로컬 정합에 대응하여 실무 매칭됩니다.
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 5: Chatbot Interconnect */}
          {activeTab === 'chatbot-interconnect' && (
            <motion.div
              key="chatbot-interconnect"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 mb-2">
                    <MessageSquare className="w-3.5 h-3.5" /> 대화 흐름 실시간 번역
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 leading-tight mb-2">
                    야간에도 상담 이탈을 제로로 통제
                  </h4>
                  <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                    시차가 있거나 한밤중에 연락 오는 해외 환자들. 자동 실시간 번역 챗봇을 연결해 어색한 문답을 막고 세련된 의료법 우회 정답 양식을 즉각 사후 발송합니다.
                  </p>
                </div>

                <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-400 font-bold tracking-wide uppercase">대화 시나리오 스위치 테스트</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => runChatSample(1)}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border cursor-pointer ${
                        chatStep !== 2
                          ? 'bg-[#0f172a] text-white border-transparent'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      일본어 케어 문의
                    </button>
                    <button
                      onClick={() => runChatSample(2)}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border cursor-pointer ${
                        chatStep === 2
                          ? 'bg-[#0f172a] text-white border-transparent'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      중국어 회복기 문의
                    </button>
                  </div>
                </div>
              </div>

              {/* Chat Dialog Simulator */}
              <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl shadow-xl p-4 flex flex-col justify-between h-[390px]">
                {/* Chat header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <span className="block h-2 w-2 rounded-full bg-emerald-500 absolute bottom-0 right-0 border border-white"></span>
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-xs select-none">
                        TR
                      </div>
                    </div>
                    <div>
                      <span className="text-xs font-black block">TRUSTA Global Messenger Core</span>
                      <span className="text-[9px] text-slate-400 flex items-center gap-1">🟢 실시간 해외 채널 동기화</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">ID: SEC-3904</span>
                </div>

                {/* Messages Panel */}
                <div className="flex-1 space-y-4 overflow-y-auto pr-1 text-xs">
                  {chatMessages.map((msg, index) => {
                    if (msg.sender === 'user') {
                      return (
                        <div key={index} className="flex gap-2.5 max-w-[85%]">
                          <div className="w-6 h-6 rounded-full bg-slate-100 shrink-0 flex items-center justify-center text-[10px] font-bold text-slate-400 uppercase">
                            PT
                          </div>
                          <div className="p-3 bg-slate-100 rounded-2xl rounded-tl-sm text-slate-700">
                            <p className="font-sans leading-relaxed">{msg.text}</p>
                          </div>
                        </div>
                      );
                    } else if (msg.type === 'translation') {
                      return (
                        <div key={index} className="px-8 text-[11px] text-indigo-600 font-semibold flex items-center gap-1.5 bg-indigo-50/50 py-1.5 rounded-lg border border-indigo-100/30">
                          <RefreshCw className="w-3 h-3 animate-spin duration-3000 shrink-0" />
                          <span>{msg.text}</span>
                        </div>
                      );
                    } else {
                      return (
                        <div key={index} className="flex flex-row-reverse gap-2.5 max-w-[90%] ml-auto">
                          <div className="w-6 h-6 rounded-full bg-[#0f172a] shrink-0 text-white flex items-center justify-center text-[10px] font-black uppercase">
                            TR
                          </div>
                          <div className="p-3 bg-[#0f172a] text-white rounded-2xl rounded-tr-sm">
                            <p className="font-sans leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                          </div>
                        </div>
                      );
                    }
                  })}
                </div>

                {/* Simulated Input Area */}
                <div className="pt-3 border-t border-slate-100 mt-2 flex gap-2">
                  <input
                    type="text"
                    disabled
                    placeholder="원내 코디네이터는 한글로 답변하면 자동 번역 발송됩니다."
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200/60 rounded-xl text-[11px] text-slate-400 outline-none"
                  />
                  <button className="px-3 bg-slate-100 text-slate-400 text-[11px] font-bold rounded-xl cursor-not-allowed">
                    전송
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 6: CRM Status Board */}
          {activeTab === 'crm-status-board' && (
            <motion.div
              key="crm-status-board"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              <div className="mb-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f172a] mb-1">
                  <Layout className="w-3.5 h-3.5 text-blue-500" /> 실무 트래킹 대시보드
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  문의부터 내원 동의 및 예약 수치까지 한 플랫폼으로 통제
                </h4>
                <p className="text-sm text-slate-500">
                  단순히 예산만 날리고 끝나는 해외 마케팅은 이제 그만하세요. 외국인 환자의 실시간 문의 단계, 리스크 교정 문안 발신 이력, 최종 동의 여부까지 한눈에 가시화됩니다.
                </p>
              </div>

              {/* Kanban Columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Col 1 */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/60">
                  <div className="flex items-center justify-between mb-3 pb-1 border-b border-slate-200/60">
                    <span className="text-xs font-bold text-slate-600">01 신규 유입 문의</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full">
                      {leads.filter(l => l.status === 'ready').length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {leads.filter(l => l.status === 'ready').map(lead => (
                      <div key={lead.id} className="p-3 bg-white border border-slate-200 rounded-xl shadow-xs space-y-2">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                            <User className="w-3 h-3 text-slate-400" /> {lead.name}
                          </h5>
                          <span className="text-[9px] font-mono font-medium text-slate-400">{lead.date}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-sans">{lead.notes}</p>
                        <button
                          onClick={() => advanceLeadStatus(lead.id)}
                          className="w-full py-1 bg-slate-100 hover:bg-slate-200/70 text-slate-700 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                        >
                          위험 필터링 진행 <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    {leads.filter(l => l.status === 'ready').length === 0 && (
                      <p className="text-center text-[11px] text-slate-400 py-6">대기인원 없음</p>
                    )}
                  </div>
                </div>

                {/* Col 2 */}
                <div className="p-4 bg-amber-50/20 rounded-2xl border border-amber-200/40">
                  <div className="flex items-center justify-between mb-3 pb-1 border-b border-amber-200/60">
                    <span className="text-xs font-bold text-amber-700">02 컴플라이언스 검수</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full">
                      {leads.filter(l => l.status === 'proofreading').length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {leads.filter(l => l.status === 'proofreading').map(lead => (
                      <div key={lead.id} className="p-3 bg-white border border-amber-200/60 rounded-xl shadow-xs space-y-2">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                            <UserCheck className="w-3 h-3 text-amber-500" /> {lead.name}
                          </h5>
                          <span className="text-[9px] font-mono font-medium text-slate-400">{lead.date}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-sans">{lead.notes}</p>
                        <button
                          onClick={() => advanceLeadStatus(lead.id)}
                          className="w-full py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                        >
                          랜딩 동선 & 최종 확정 <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    {leads.filter(l => l.status === 'proofreading').length === 0 && (
                      <p className="text-center text-[11px] text-slate-400 py-6">대기인원 없음</p>
                    )}
                  </div>
                </div>

                {/* Col 3 */}
                <div className="p-4 bg-emerald-50/20 rounded-2xl border border-emerald-200/40">
                  <div className="flex items-center justify-between mb-3 pb-1 border-b border-emerald-200/60">
                    <span className="text-xs font-bold text-emerald-700">03 동선 예약 성사</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">
                      {leads.filter(l => l.status === 'confirmed').length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {leads.filter(l => l.status === 'confirmed').map(lead => (
                      <div key={lead.id} className="p-3 bg-white border border-emerald-300 rounded-xl shadow-xs space-y-2 bg-gradient-to-br from-white to-emerald-50/20">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span> {lead.name}
                          </h5>
                          <span className="text-[9px] font-mono font-medium text-slate-400">{lead.date}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-sans">{lead.notes}</p>
                        <button
                          onClick={() => advanceLeadStatus(lead.id)}
                          className="w-full py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-[10px] font-medium flex items-center justify-center gap-1 transition cursor-pointer"
                        >
                          초기 상태로 초기화
                        </button>
                      </div>
                    ))}
                    {leads.filter(l => l.status === 'confirmed').length === 0 && (
                      <p className="text-center text-[11px] text-slate-400 py-6">대기인원 없음</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="text-center bg-slate-50 py-3 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-500 font-semibold">
                  💡 카드를 클릭하여 단계를 순차적으로 유기적으로 밀어붙여 보세요! 환자가 최종 예약까지 연결되는 여정이 즉각 진행됩니다.
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
