import { useState } from 'react';
import { 
  AlertTriangle, 
  ArrowRight, 
  Check, 
  X, 
  RefreshCw, 
  ShieldCheck, 
  MessageSquare, 
  Users, 
  TrendingUp, 
  Search,
  BookOpen,
  Settings,
  HelpCircle
} from 'lucide-react';

/* 1. Escalation Pipeline - Section 05 */
export function EscalationPipeline() {
  const steps = [
    { label: "광고 반려", desc: "시작은 광고 승인 보류" },
    { label: "콘텐츠 삭제", desc: "지속 위반 시 게시물 강제 삭제" },
    { label: "검색 노출 제한", desc: "알고리즘 필터에 의한 쉐도우밴" },
    { label: "계정 제한", desc: "공식 브랜드 프로필 비활성화" },
    { label: "문의 감소", desc: "소비자 유입 및 신뢰 획득 급감" },
    { label: "영업 정지", desc: "부당광고 적발 시 화장품 영업정지 및 행정처분" },
    { label: "브랜드 신뢰 하락", desc: "시장 퇴출 및 대외 이미지 회복 불가" }
  ];

  return (
    <div className="w-full bg-slate-50 border border-slate-200/60 p-6 md:p-8 rounded-3xl space-y-6">
      <div className="text-center md:text-left">
        <span className="text-[10px] font-black tracking-widest text-rose-600 bg-rose-50 border border-rose-100 rounded-full px-3 py-1 inline-block uppercase">
          단계별 리스크 전이 과정
        </span>
        <p className="text-slate-700 text-sm font-semibold mt-2 leading-relaxed">
          처음에는 광고 반려 하나로 시작되지만, 다음 단계로 번질 수 있습니다.
        </p>
      </div>

      {/* Horizontal visual line on desktop, vertical on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-3 relative pt-2">
        {steps.map((step, idx) => (
          <div key={idx} className="relative bg-white border border-slate-200 p-4 rounded-xl shadow-xs text-center flex flex-col justify-between hover:border-rose-300 transition group">
            {/* Number badge */}
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center font-sans">
              {idx + 1}
            </div>
            
            <div className="pt-2">
              <p className="text-xs font-black text-slate-800 break-keep">{step.label}</p>
              <p className="text-[10px] text-slate-400 mt-1 leading-tight font-sans break-keep">{step.desc}</p>
            </div>

            {idx < 6 && (
              <div className="hidden md:block absolute top-1/2 -translate-y-1/2 -right-2 z-10 text-rose-400 font-bold">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-rose-50 border border-rose-100/50 p-4 rounded-2xl flex items-start gap-3">
        <AlertTriangle className="w-4.5 h-4.5 text-rose-500 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 leading-relaxed font-sans">
          <p className="font-bold text-rose-700 mb-0.5">중국 주요 플랫폼에서는 허위·과장 표현이 반복될 경우 계정 자체의 운영이 막힐 수 있습니다.</p>
          문제는 벌금보다 운영 중단입니다. 계정이 막히면 팔로워, 리뷰, 콘텐츠 자산까지 한 번에 멈춥니다. 문구 하나가 가벼운 수정으로 끝나지 않을 수 있습니다.
        </div>
      </div>
    </div>
  );
}

/* 2. Timeline Comparison - Section 10 */
export function TimelineComparison() {
  return (
    <div className="w-full space-y-6">
      <div className="text-center">
        <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
          기존 방식 vs TRUSTA 방식
        </span>
        <h4 className="text-base md:text-lg font-bold text-slate-900 mt-2">핵심 차이는 가격이 아니라 순서입니다.</h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left: Traditional post-action */}
        <div className="bg-rose-50/40 border border-rose-100 p-5 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-rose-100 pb-3">
            <span className="bg-rose-500 text-white p-1 rounded-lg"><X className="w-4 h-4" /></span>
            <span className="text-sm font-black text-rose-800">기존 방식 (사후 대응)</span>
          </div>

          <div className="space-y-3 relative text-xs">
            <div className="p-3 bg-white border border-rose-100 rounded-xl">
              <span className="text-[10px] font-bold text-rose-400 block mb-0.5">STEP 1</span>
              <p className="text-slate-700 font-sans">외국어 번역 완료 후 점검 없이 마케팅 발행</p>
            </div>
            <div className="p-3 bg-white border border-rose-100 rounded-xl relative">
              <span className="text-[10px] font-bold text-rose-400 block mb-0.5">STEP 2</span>
              <p className="text-slate-700 font-sans font-bold text-rose-600">일본 PMD / 중국 위챗 등에서 광고 반려 및 경고 조치</p>
            </div>
            <div className="p-3 bg-white border border-rose-100 rounded-xl">
              <span className="text-[10px] font-bold text-rose-400 block mb-0.5">STEP 3</span>
              <p className="text-slate-700 font-sans">계정 정지 및 광고비 낭비 발생 후 원인 파악 시작</p>
            </div>
          </div>
          <p className="text-[10.5px] text-rose-700/80 leading-normal font-sans pt-1">
            * 문제가 생긴 뒤 움직입니다. 광고가 반려된 뒤 수정하고, 계정 제한이 걸린 뒤 원인을 찾고, 번역이 끝난 뒤 위험 표현을 다시 고칩니다.
          </p>
        </div>

        {/* Right: TRUSTA pre-action */}
        <div className="bg-emerald-50/40 border border-emerald-100 p-5 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-emerald-100 pb-3">
            <span className="bg-emerald-500 text-white p-1 rounded-lg"><Check className="w-4 h-4" /></span>
            <span className="text-sm font-black text-emerald-800">TRUSTA 방식 (사전 차단)</span>
          </div>

          <div className="space-y-3 relative text-xs">
            <div className="p-3 bg-white border border-emerald-100 rounded-xl">
              <span className="text-[10px] font-bold text-emerald-500 block mb-0.5">STEP 1</span>
              <p className="text-slate-700 font-sans font-bold text-emerald-600">발행 전 TRUSTA Logic OS로 위험 문구 선제 차단</p>
            </div>
            <div className="p-3 bg-white border border-emerald-100 rounded-xl">
              <span className="text-[10px] font-bold text-emerald-500 block mb-0.5">STEP 2</span>
              <p className="text-slate-700 font-sans">각 국가 및 타겟 플랫폼 정책에 적합한 대체 문구 승인</p>
            </div>
            <div className="p-3 bg-white border border-emerald-100 rounded-xl">
              <span className="text-[10px] font-bold text-emerald-500 block mb-0.5">STEP 3</span>
              <p className="text-slate-700 font-sans">승인된 깨끗하고 안전한 문구만 글로벌 채널에 운영 배치</p>
            </div>
          </div>
          <p className="text-[10.5px] text-emerald-700/80 leading-normal font-sans pt-1">
            * 발행 전에 먼저 봅니다. 위험한 문구가 나가기 전에 검수하고, 국가별 기준에 맞게 고치고, 플랫폼 정책에 걸릴 가능성을 줄이고, 승인된 문구만 운영 흐름에 올립니다.
          </p>
        </div>

      </div>

      <p className="text-center text-xs text-slate-500 font-bold leading-relaxed pt-2">
        문제가 터진 뒤 고치느냐. 나가기 전에 막느냐. 차이는 여기서 시작됩니다.
      </p>
    </div>
  );
}

/* 3. Logic OS - Section 12 */
export function LogicOSDiagram() {
  const [activeNode, setActiveNode] = useState<number>(0);

  const nodes = [
    { title: "브랜드 정보", desc: "브랜드 아이덴티티, 톤앤매너, 추구하는 핵심 가치 데이터", detail: "브랜드의 고유 매력을 훼손하지 않기 위해 브랜드 정체성 및 허용 소구 영역을 선제적으로 학습합니다." },
    { title: "제품 장점", desc: "성분명, 독점 기술, 임상 시험 결과 등 제품 고유 사실 정보", detail: "성분 효능과 인증서, 정량적 수치를 정리하여 감정이 아닌 과학적인 사실 중심의 소구 기반을 다집니다." },
    { title: "고객 고민", desc: "해외 타겟 유저들이 겪는 실제 피부 및 일상 고민 빅데이터", detail: "현지 유저가 검색하고 반응하는 피부 고민 키워드를 분석해 직관적이고 즉각적인 관심을 유도합니다." },
    { title: "국가별 표현 기준", desc: "일본 약기법, 중국 화장품 감독 조례, 미국 FDA 의약품 오인 소구", detail: "국가별로 저촉 규정이 다른 '피부재생', '염증완화' 등 규제 단어 데이터베이스를 상시 모니터링합니다." },
    { title: "플랫폼 정책", desc: "메타, 틱톡, 위챗 등 글로벌 광고 심사 및 검색 로봇 승인 가이드", detail: "자동 필터링에 검출되어 광고 계정이 차단되는 사태를 차단하기 위해 플랫폼 가이드 적합도를 점검합니다." },
    { title: "상담 전환 문구", desc: "관심을 실제 문의와 안심 구매로 잇는 이탈 방지 응대 표현", detail: "관심을 가진 유저가 단순 조회에 그치지 않고 최종 1:1 피부 상담 및 본품 구매를 완료할 수 있는 행동 유도 장치를 심습니다." }
  ];

  return (
    <div className="w-full bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl text-white space-y-8 text-left">
      <div className="text-center md:text-left">
        <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-950 border border-blue-900 rounded-full px-3 py-1 inline-block uppercase font-sans">
          TRUSTA Logic OS Engine
        </span>
        <h4 className="text-xl md:text-2xl font-bold text-white mt-2">
          발행 전 문구 리스크를 점검하는 검증형 콘텐츠 OS
        </h4>
        <p className="text-xs text-slate-400 mt-1 font-sans">
          TRUSTA는 감으로 문구를 만들지 않습니다. 주변 노드를 클릭해 분석 연동 흐름을 체험해 보세요.
        </p>
      </div>

      {/* Interactive Hub & Spoke Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
        {/* Hub-and-Spoke Visual */}
        <div className="lg:col-span-7 relative flex items-center justify-center min-h-[340px] bg-slate-950/60 rounded-2xl border border-slate-800/80 p-6 overflow-hidden">
          {/* Animated Tech Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
          
          {/* Central Hub Node */}
          <div className="z-10 bg-gradient-to-br from-blue-600 to-indigo-700 text-white w-32 h-32 rounded-full flex flex-col items-center justify-center text-center shadow-2xl border-2 border-blue-400 animate-pulse relative">
            <span className="text-[9px] font-bold uppercase tracking-wider text-blue-200">TRUSTA</span>
            <span className="text-xs font-black break-keep">검증형 콘텐츠<br />OS</span>
            <div className="absolute -inset-1 rounded-full border border-blue-400/50 animate-ping opacity-75"></div>
          </div>

          {/* Surrounding Spoke Nodes */}
          <div className="absolute inset-0 flex items-center justify-center">
            {nodes.map((node, idx) => {
              // Position them in a circle around the center
              const angle = (idx * 60 * Math.PI) / 180;
              const radius = 110; // offset in px
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              const isSelected = activeNode === idx;

              return (
                <div key={idx} className="absolute z-20">
                  {/* SVG Connector Line */}
                  <svg className="absolute top-1/2 left-1/2 w-[200px] h-[200px] pointer-events-none -translate-x-1/2 -translate-y-1/2" style={{ transform: `rotate(${idx * 60}deg)` }}>
                    <line 
                      x1="100" 
                      y1="100" 
                      x2="100" 
                      y2="40" 
                      stroke={isSelected ? "#38bdf8" : "#334155"} 
                      strokeWidth={isSelected ? "2" : "1"} 
                      strokeDasharray={isSelected ? "4,4" : "none"}
                    />
                  </svg>

                  <button
                    onClick={() => setActiveNode(idx)}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-2 rounded-xl text-[10px] font-bold border transition-all cursor-pointer whitespace-nowrap shadow-md ${
                      isSelected 
                        ? 'bg-sky-500 text-white border-sky-400 scale-105 z-30 ring-4 ring-sky-500/20' 
                        : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                    }`}
                    style={{ 
                      transform: `translate(${x}px, ${y}px)` 
                    }}
                  >
                    {node.title}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Spoke Detail Inspector Panel */}
        <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-5 md:p-6 flex flex-col justify-between h-full min-h-[300px]">
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-sky-400 bg-sky-950/60 border border-sky-900 rounded px-2 py-0.5">
                ANALYSIS NODE 0{activeNode + 1}
              </span>
              <span className="text-xs text-slate-400">실시간 연동 데이터</span>
            </div>

            <div className="space-y-2">
              <h5 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                {nodes[activeNode].title}
              </h5>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                {nodes[activeNode].desc}
              </p>
            </div>

            <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
              <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                {nodes[activeNode].detail}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 text-[10px] text-slate-500 font-sans">
            ※ 6개의 수집된 판단 가치가 중앙 코어를 거쳐 리스크가 해소된 다채널 메시지로 최적 설계됩니다.
          </div>
        </div>
      </div>

      {/* 3 Result Output Cards */}
      <div className="space-y-3 pt-4 border-t border-slate-800">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 font-mono block">TRUSTA Engine Output Results</span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5 hover:border-rose-900/50 transition">
            <span className="text-[10px] font-bold text-rose-400 bg-rose-950/40 border border-rose-900/50 rounded px-2 py-0.5 inline-block">RESULT 1</span>
            <h5 className="text-xs font-extrabold text-white">위험 문구 탐지</h5>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">각국 약기법 위반 소구, 플랫폼 자동 반려 필터, 의약품 오인 주장 표현 완벽 감지 및 차단</p>
          </div>
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5 hover:border-emerald-900/50 transition">
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-900/50 rounded px-2 py-0.5 inline-block">RESULT 2</span>
            <h5 className="text-xs font-extrabold text-white">안전 대체문구</h5>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">브랜드 고유 강점과 매력은 살리면서 현지 규제 승인을 무사 우회 통과하는 문안 제작</p>
          </div>
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5 hover:border-sky-900/50 transition">
            <span className="text-[10px] font-bold text-sky-400 bg-sky-950/40 border border-sky-900/50 rounded px-2 py-0.5 inline-block">RESULT 3</span>
            <h5 className="text-xs font-extrabold text-white">채널별 메시지 변환</h5>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">같은 핵심 기치라도 채널 성격(카드뉴스, 릴스, 검색 블로그)에 기민하게 정렬해 발행</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. Multi-Channel Logic Roadmap - Section 14 */
export function MultiChannelLogicRoadmap() {
  const [selectedChannel, setSelectedChannel] = useState<number>(0);

  const roadmapSteps = [
    { 
      channel: "인스타그램", 
      role: "관심 만들기", 
      desc: "저장형 카드뉴스와 인스타툰으로 시선 및 호기심 유치",
      copy: "“피부 고민이 깊어질 때, 하루 5분 안심 장벽 루틴을 확인하세요.”",
      analysis: "단순 주장이 아닌 보습 유지 등의 안심 원료 정보 중심의 이미지 가이드 구성"
    },
    { 
      channel: "릴스", 
      role: "발연 늘리기", 
      desc: "짧은 시간 안에 강렬한 자극과 후킹으로 자발적 바이럴 확산",
      copy: "“아직도 이 두 가지만 바르세요? 현지에서 소문난 레이어링 비법 대공개!”",
      analysis: "감각적인 영상 호흡에 맞춰 1초 돌파율을 올리는 안전 우회형 질문 연출"
    },
    { 
      channel: "블로그", 
      role: "신뢰 쌓기", 
      desc: "현지 검색 키워드에 대응하고 공신력 높은 증거로 신뢰 고착",
      copy: "“정밀 테스트 분석을 통해 규명된 피부 장벽 보습력 3종 검증 보고서 수록.”",
      analysis: "과장이나 임의 효능 소구를 피하고 인허가 데이터 및 객관적 지표 설명"
    },
    { 
      channel: "광고", 
      role: "클릭 만들기", 
      desc: "각국 규제 저촉을 피하는 카피와 높은 관심 자극으로 클릭 전환",
      copy: "“더 맑고 부드럽게 유지하는 홈케어 장벽 집중 앰플 최대 30% 한정 혜택.”",
      copyBefore: "“바르는 즉시 기적처럼 여드름이 싹 다 치료되는 보습 영양제” (불법 차단됨)",
      analysis: "치료나 완치를 연상케 하는 단어를 삭제하고, 보습/스킨케어 혜택 중심 소구 전환"
    },
    { 
      channel: "랜딩페이지", 
      role: "상담 신청 받기", 
      desc: "고객 고민 접수부터 실제 구매 문의로 넘어가는 이탈방지 동선",
      copy: "“무너지지 않는 본연의 건강한 상태를 위한 1:1 피부 진단 카운셀링을 신청하세요.”",
      analysis: "단정적 임상 약속 대신, 정밀 일대일 피부 결 분석 및 맞춤 혜택 제공 유도"
    },
    { 
      channel: "상담봇", 
      role: "구매로 연결", 
      desc: "화장품법 위반 답변 리스크가 배제된 안전 지식 기반의 자동 안내 및 안심 구매 연결",
      copy: "“문의 주신 안티에이징 라인은 피부 저자극 테스트 및 성분 적합 가이드에 맞춰 엄격하게 관리됩니다. 맞춤 샘플 신청을 안내해 드릴까요?”",
      analysis: "부작용을 숨기거나 효과를 보증하지 않고 안전한 사용법과 피부 적합 정보를 투명히 매핑"
    }
  ];

  return (
    <div className="w-full bg-slate-50 border border-slate-200/80 p-6 md:p-8 rounded-3xl text-slate-800 space-y-6 text-left">
      <div className="text-center md:text-left">
        <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase font-sans">
          TRUSTA Multi-Channel Flow
        </span>
        <h4 className="text-lg md:text-xl font-bold text-slate-900 mt-2">
          하나의 메시지가 전환 흐름으로 확장됩니다
        </h4>
        <p className="text-xs text-slate-500 font-sans">
          채널은 따로 운영되지 않고, 전환 흐름 안에서 유기적으로 역할을 분담해 최종 상담 신청을 받아냅니다. 각 채널을 선택해 보세요.
        </p>
      </div>

      {/* Horizontal Connected Timeline Grid */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-2 pt-2 relative">
        {roadmapSteps.map((step, idx) => {
          const isSelected = selectedChannel === idx;
          return (
            <button
              key={idx}
              onClick={() => setSelectedChannel(idx)}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-24 relative ${
                isSelected 
                  ? 'bg-slate-900 text-white border-transparent shadow-md scale-102 ring-4 ring-slate-900/10' 
                  : 'bg-white border-slate-200 hover:border-slate-350 text-slate-800'
              }`}
            >
              <div>
                <span className={`text-[9px] font-bold font-sans ${isSelected ? 'text-blue-400' : 'text-slate-400'}`}>
                  STEP 0{idx + 1}
                </span>
                <p className="text-xs font-black tracking-tight block leading-tight mt-0.5">{step.channel}</p>
              </div>
              
              <span className={`text-[10px] font-semibold font-sans ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                {step.role}
              </span>

              {/* Connecting Chevron on desktop */}
              {idx < 5 && (
                <div className="hidden md:block absolute top-1/2 -translate-y-1/2 -right-2 bg-white border border-slate-200 text-slate-400 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-mono shadow-2xs z-10">
                  ▶
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Dynamic Detail Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 space-y-3 border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-6">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded uppercase font-sans">
              ROLE & FUNCTION
            </span>
            <span className="text-xs font-bold text-slate-800">
              {roadmapSteps[selectedChannel].channel}
            </span>
          </div>

          <h5 className="text-sm font-black text-slate-900">
            {roadmapSteps[selectedChannel].role} 역할 최적화
          </h5>

          <p className="text-xs text-slate-500 leading-relaxed font-sans">
            {roadmapSteps[selectedChannel].desc}
          </p>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="space-y-1">
            <span className="text-[9px] text-slate-400 font-bold block uppercase">TRUSTA 최적화 문구 예시</span>
            <p className="text-xs md:text-sm font-black text-slate-800 font-sans leading-relaxed">
              {roadmapSteps[selectedChannel].copy}
            </p>
            {roadmapSteps[selectedChannel].copyBefore && (
              <p className="text-[10px] text-rose-500 line-through mt-0.5 font-sans leading-relaxed">
                {roadmapSteps[selectedChannel].copyBefore}
              </p>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <p className="text-[10.5px] text-slate-500 leading-normal font-sans">
              <strong>안심 검수 알고리즘:</strong> {roadmapSteps[selectedChannel].analysis}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-100 p-4 rounded-2xl text-xs text-slate-600 leading-relaxed font-sans text-center">
        “채널은 따로 운영되지 않고, 전환 흐름 안에서 명확한 역할을 나눕니다.”
      </div>
    </div>
  );
}


/* 4. Chatbot Flow - Section 21 */
export function ChatbotFlow() {
  const chatbotSteps = [
    { label: "1. 문의 발생", desc: "해외 타겟 유저 방문" },
    { label: "2. 국가·관심사 분류", desc: "소비자 니즈 자동 매칭" },
    { label: "3. 의도 파악", desc: "구매 주저 요소 확인" },
    { label: "4. 안전한 답변 제공", desc: "규제 저촉 없는 맞춤 소구" },
    { label: "5. 브랜드 장점 연결", desc: "검증된 원료 특장점 매칭" },
    { label: "6. 상담 신청", desc: "안심 소구로 리드 획득" },
    { label: "7. 안심 구매 연결", desc: "온라인 공식 스토어 결제" },
    { label: "8. 카운셀링 가이드 제공", desc: "상담원용 대화 스크립트 연결" }
  ];

  return (
    <div className="w-full bg-slate-50 border border-slate-200/60 p-6 md:p-8 rounded-3xl space-y-6 text-left">
      <div>
        <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
          AI 상담 인포그래픽
        </span>
        <h4 className="text-base font-bold text-slate-900 mt-2">문의가 유실 없이 최종 안심 구매로 이어지는 전환 챗봇 흐름</h4>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {chatbotSteps.map((step, idx) => (
          <div key={idx} className="bg-white border border-slate-200 p-3.5 rounded-xl text-center space-y-1 relative group hover:border-[#0a58ff] transition">
            <span className="text-[10px] font-bold text-slate-400 font-sans block">{step.label}</span>
            <p className="text-xs font-black text-slate-800 leading-tight">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#0a58ff]/5 border border-[#0a58ff]/10 p-4 rounded-2xl flex items-start gap-3">
        <ShieldCheck className="w-4.5 h-4.5 text-[#0a58ff] shrink-0 mt-0.5" />
        <p className="text-xs text-slate-600 leading-relaxed font-sans">
          <strong>대화량이 챗봇의 핵심이 아닙니다.</strong> TRUSTA 챗봇은 브랜드 장점, 성분 정보, 주의사항, 플랫폼 심사 규정을 완벽 지식화하여, 위험 표현은 지능적으로 피하고 고객 장벽은 허물어 상담 신청으로 이어지게 만듭니다.
        </p>
      </div>
    </div>
  );
}

/* 5. Infinite Loop Process - Section 25 */
export function InfiniteLoopProcess() {
  const steps = [
    { num: "1", title: "브랜드 진단", text: "현재 쓰는 문구, 제품 특징, 국가별 목표를 확인합니다." },
    { num: "2", title: "국가·소비자 분석", text: "진출 국가별 소비자 언어와 표현 기준을 봅니다." },
    { num: "3", title: "채널 전략", text: "핵심 채널과 보조 채널을 나누고, 채널별 역할을 정합니다." },
    { num: "4", title: "위험 문구 검수", text: "효능 보장, 의약품 오인, 최상급 표현, 플랫폼 리스크를 확인합니다." },
    { num: "5", title: "채널별 문구 보정", text: "단순 번역이 아니라 각 플랫폼에 맞게 다시 씁니다." },
    { num: "6", title: "콘텐츠 운영", text: "월간 캘린더에 맞춰 콘텐츠를 제작하고 검수합니다." },
    { num: "7", title: "문의·상담·구매 전환", text: "챗봇, 상담 문구, 안심 구매 흐름으로 연결합니다." },
    { num: "8", title: "리포트 개선", text: "성과와 리스크를 함께 보고 다음 달 문구와 채널 비중을 조정합니다." }
  ];

  return (
    <div className="w-full bg-slate-50 border border-slate-200/60 p-6 md:p-8 rounded-3xl space-y-6 text-left">
      <div className="text-center md:text-left">
        <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
          TRUSTA 올인원 통합 루프
        </span>
        <h4 className="text-base md:text-lg font-bold text-slate-900 mt-2">제작과 리스크 점검이 하나로 맞물려 굴러가는 무한 개선 순환계</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-white border border-slate-200/80 p-4.5 rounded-2xl space-y-1.5 shadow-xs hover:shadow-sm transition text-left">
            <span className="bg-[#0a58ff] text-white text-[10px] font-black px-2 py-0.5 rounded-md font-sans">
              단계 {step.num}
            </span>
            <p className="text-xs font-black text-slate-800 pt-1">{step.title}</p>
            <p className="text-[11px] text-slate-400 leading-normal font-sans">{step.text}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-100 p-4 rounded-2xl flex items-center justify-between text-xs text-slate-600 font-medium">
        <div className="flex items-center gap-2 font-sans">
          <RefreshCw className="w-4 h-4 text-[#0a58ff] animate-spin" />
          <span>만드는 단계보다 점검하는 단계를 앞에 뒀습니다. 발행으로 끝나지 않고, 리포트와 개선을 거쳐 다시 1단계 브랜드 진단으로 영구 선순환됩니다.</span>
        </div>
      </div>
    </div>
  );
}
