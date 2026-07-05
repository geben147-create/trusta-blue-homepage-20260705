import { useState } from 'react';
import { 
  Clock, 
  UserX, 
  Coins, 
  AlertTriangle, 
  ShieldAlert, 
  TrendingDown, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Sparkles,
  Eye,
  TrendingUp,
  Scale
} from 'lucide-react';

interface BenefitItem {
  id: string;
  title: string;
  category: '시간' | '비용' | '품질';
  reduction: string;
  beforeText: string;
  afterText: string;
  desc: string;
}

export default function CustomerBenefits() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'reduce' | 'maintain' | 'role'>('all');

  const reduceRisks: BenefitItem[] = [
    {
      id: 'ceo-time',
      title: '대표님의 확인 시간',
      category: '시간',
      reduction: '-95% 단축',
      beforeText: '매 게시물 한자씩 직접 검토',
      afterText: '신뢰 기반 자동 승인 프로세스',
      desc: '의약법 위반 우려로 한 줄씩 직접 읽고 수정하던 피로감을 자동 검수 알고리즘이 완벽하게 해결합니다.'
    },
    {
      id: 'marketer-time',
      title: '마케터의 재작업 시간',
      category: '시간',
      reduction: '실시간 즉시 해결',
      beforeText: '번역-수정-심의 무한 반복',
      afterText: '작성과 동시에 안심 대체문구 적용',
      desc: '번역본 수정과 광고 승인 반려에 따른 반복적인 재창작 과정 없이 한 번에 통과 가능한 카피를 제안합니다.'
    },
    {
      id: 'hiring-cost',
      title: '외국어 직원 채용 부담',
      category: '비용',
      reduction: '고정비 즉시 절감',
      beforeText: '원어민 마케터 고액 연봉 부담',
      afterText: 'TRUSTA 전문 검수 엔진 도입',
      desc: '고정 인건비 없이도 다국어 현지 정서와 각국 인허가 규정에 완벽히 대응하는 전문 엔진을 운용하게 됩니다.'
    },
    {
      id: 'review-cost',
      title: '건별 검토 비용',
      category: '비용',
      reduction: '무제한 자동 검수',
      beforeText: '건당 외부 행정사/번역수수료 지출',
      afterText: '솔루션 정기 구독으로 해결',
      desc: '문구 하나 바꿀 때마다 들던 비정기적인 현지 자문료나 고액의 에이전시 비용을 완전 제로화합니다.'
    },
    {
      id: 'edit-cost',
      title: '광고 반려 후 수정 비용',
      category: '비용',
      reduction: '손실 리스크 예방',
      beforeText: '반려된 광고 세팅 및 기획력 낭비',
      afterText: '발행 전 사전 반려 요인 전면 제거',
      desc: '메타, 틱톡 등 플랫폼 정책 위반으로 세팅된 캠페인이 통째로 거절되어 낭비되는 광고 기획 비용을 방지합니다.'
    },
    {
      id: 'recovery-cost',
      title: '계정 제한 후 복구 비용',
      category: '비용',
      reduction: '계정 정지 Zero화',
      beforeText: '광고 계정 비활성화 및 매출 단절',
      afterText: '클린 소구 가이드 준수로 상시 가동',
      desc: '반복되는 반려로 브랜드 전체 마케팅 채널이 차단되어 발생하는 천문학적인 매출 손실과 복구 노력을 예방합니다.'
    },
    {
      id: 'quality-diff',
      title: '콘텐츠 품질 편차',
      category: '품질',
      reduction: '품질 상향 평준화',
      beforeText: '담당 직원 역량에 따른 극심한 편차',
      afterText: 'SaaS 데이터 기반 정밀 규격화',
      desc: '언제, 어떤 채널에 발행하더라도 브랜드 정체성과 현지 법률 기준이 정확히 매핑된 고품질 결과물을 유지합니다.'
    }
  ];

  const getIcon = (id: string) => {
    switch (id) {
      case 'ceo-time': return <Clock className="w-5 h-5 text-amber-500" />;
      case 'marketer-time': return <Zap className="w-5 h-5 text-indigo-500" />;
      case 'hiring-cost': return <UserX className="w-5 h-5 text-rose-500" />;
      case 'review-cost': return <Coins className="w-5 h-5 text-emerald-500" />;
      case 'edit-cost': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'recovery-cost': return <ShieldAlert className="w-5 h-5 text-red-600" />;
      case 'quality-diff': return <TrendingDown className="w-5 h-5 text-blue-500" />;
      default: return <CheckCircle2 className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <div className="w-full bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition text-left space-y-6">
      
      {/* SaaS Dashboard Top Bar */}
      <div className="bg-slate-50 border-b border-slate-100 p-5 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-[#0a58ff] animate-pulse"></span>
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] uppercase font-mono">
              Value Proposition Dashboard
            </span>
          </div>
          <h4 className="text-base md:text-lg font-bold text-slate-900 font-sans">
            TRUSTA가 제안하는 비즈니스 성과 보고
          </h4>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-xl">
          {[
            { id: 'all', label: '전체 보기' },
            { id: 'reduce', label: '7대 감소 리스크' },
            { id: 'maintain', label: '3대 보장 가치' },
            { id: 'role', label: '역할 분담 피드백' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id 
                  ? 'bg-white text-[#0a58ff] shadow-2xs font-extrabold' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 md:p-8 space-y-8">
        
        {/* Intro Highlight Panel */}
        {(activeTab === 'all' || activeTab === 'reduce') && (
          <div className="bg-blue-50/40 border border-blue-100/60 rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold text-[#0a58ff] bg-blue-100/60 rounded px-2 py-0.5 uppercase">
                Core Promise
              </span>
              <p className="text-sm md:text-base font-black text-slate-800 font-sans leading-tight">
                TRUSTA가 줄이는 것은 단순한 번역 시간이 아닙니다.
              </p>
            </div>
            <div className="text-xs text-slate-500 leading-relaxed font-sans max-w-md sm:text-right">
              대표님이 해외 캠페인 한 자, 한 자에 소비하는 물리적인 확인 시간부터 광고 정지 비용, 
              품질 편차까지의 모든 기회 손실을 투명하고 안전하게 낮추는 비즈니스 안전망을 만듭니다.
            </div>
          </div>
        )}

        {/* 1. Reduce Section (7 Risks) */}
        {(activeTab === 'all' || activeTab === 'reduce') && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black text-[#0a58ff] bg-blue-50 border border-blue-100 rounded px-2 py-0.5 uppercase">
                Risk Management
              </span>
              <h5 className="text-sm md:text-base font-black text-slate-900">
                TRUSTA가 극적으로 줄여드리는 7가지 고정 손실 및 리스크
              </h5>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reduceRisks.map((item) => {
                const isHovered = hoveredCard === item.id;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredCard(item.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between min-h-[190px] relative overflow-hidden ${
                      isHovered 
                        ? 'border-[#0a58ff]/40 bg-blue-50/10 shadow-md translate-y-[-2px]' 
                        : 'border-slate-150 bg-white shadow-2xs'
                    }`}
                  >
                    {/* Corner accent glow */}
                    {isHovered && (
                      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl pointer-events-none"></div>
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`p-1.5 rounded-lg ${isHovered ? 'bg-blue-50' : 'bg-slate-50'}`}>
                            {getIcon(item.id)}
                          </div>
                          <span className="text-xs font-black text-slate-800 font-sans">{item.title}</span>
                        </div>
                        <span className="text-[10px] font-black text-red-500 bg-red-50 border border-red-100/50 px-2 py-0.5 rounded-full">
                          {item.reduction}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-500 leading-normal font-sans">
                        {item.desc}
                      </p>
                    </div>

                    {/* Before vs After Slider Representation */}
                    <div className="pt-3 border-t border-slate-100 mt-2 space-y-1.5 text-[10px] font-sans">
                      <div className="flex justify-between items-center text-slate-400 line-through">
                        <span className="font-medium">기존 방식</span>
                        <span className="font-medium truncate max-w-[150px]">{item.beforeText}</span>
                      </div>
                      <div className="flex justify-between items-center text-[#0a58ff] font-bold">
                        <span className="flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> TRUSTA
                        </span>
                        <span className="truncate max-w-[150px]">{item.afterText}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. Maintain Section (3 Values) */}
        {(activeTab === 'all' || activeTab === 'maintain') && (
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-100 rounded px-2 py-0.5 uppercase">
                Content Security
              </span>
              <h5 className="text-sm md:text-base font-black text-slate-900">
                매달 수백 개의 해외 콘텐츠에서 흔들림 없이 유지하는 3가지 가치
              </h5>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: '콘텐츠 퀄리티 유지',
                  desc: '품질의 하향 없이 브랜드 고유의 프리미엄 톤과 현지 전문 마케팅 기조를 정교하게 유지합니다.',
                  barColor: 'bg-emerald-500',
                  percentage: '100%',
                  icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                },
                {
                  title: '표현 리스크 철저 배제',
                  desc: '국가별 인허가 기준(약기법, FDA 등)과 플랫폼 차단 위험 표현을 사전에 100% 감지하여 완벽 회피합니다.',
                  barColor: 'bg-indigo-500',
                  percentage: 'Zero Risk',
                  icon: <ShieldCheck className="w-5 h-5 text-indigo-500" />
                },
                {
                  title: '상담 전환 구조 강화',
                  desc: '단순한 예쁜 번역에 그치지 않고, 해외 가망 고객이 신뢰하여 실제 제품 문의 및 안심 구매로 이어지게 설득합니다.',
                  barColor: 'bg-blue-500',
                  percentage: 'Max Conversion',
                  icon: <Zap className="w-5 h-5 text-blue-500" />
                }
              ].map((val, idx) => (
                <div key={idx} className="bg-slate-50/50 border border-slate-150 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {val.icon}
                      <h6 className="text-xs font-black text-slate-900">{val.title}</h6>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                      {val.desc}
                    </p>
                  </div>

                  {/* Visual Gauge */}
                  <div className="space-y-1 pt-2 font-mono">
                    <div className="flex justify-between items-center text-[9px] text-slate-400 font-bold">
                      <span>TRUSTA ENGINE LEVEL</span>
                      <span className="text-slate-800">{val.percentage}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full ${val.barColor} rounded-full`} style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Role Split Section (고객 vs TRUSTA) */}
        {(activeTab === 'all' || activeTab === 'role') && (
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 rounded px-2 py-0.5 uppercase">
                Collaboration Flow
              </span>
              <h5 className="text-sm md:text-base font-black text-slate-900">
                효율 극대화를 위한 명확한 업무 및 포커스 분담 구조
              </h5>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Customer Column */}
              <div className="border border-indigo-100 bg-indigo-50/10 rounded-2xl p-5 md:p-6 space-y-4 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Sparkles className="w-24 h-24 text-indigo-600" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest block font-mono">CLIENT FOCUS</span>
                      <h6 className="text-sm font-black text-indigo-950">고객 브랜드는 오직 본연에 집중</h6>
                    </div>
                  </div>

                  <p className="text-xs text-indigo-900/80 leading-relaxed font-sans">
                    해외 현지 번역가 소통, 표현 법적 심사, 채널별 카피 조립 등의 <strong>운영 부하를 일체 내려놓습니다.</strong> 
                    대신, 핵심 성분 연구, 독자적 포뮬러 개발, 브랜드 고유의 감성적인 강점을 고도화하는 데 온전히 모든 리소스를 투입하세요.
                  </p>
                </div>

                <div className="bg-white/80 border border-indigo-100/50 p-3 rounded-xl mt-2">
                  <p className="text-[11px] text-indigo-950 font-bold leading-normal font-sans">
                    💡 <strong>비즈니스 집중 성과:</strong> 고정 리스크 우려 없이 월간 글로벌 신규 캠페인 전개 속도가 최대 300% 가속됩니다.
                  </p>
                </div>
              </div>

              {/* TRUSTA Column */}
              <div className="border border-blue-100 bg-blue-50/10 rounded-2xl p-5 md:p-6 space-y-4 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Eye className="w-24 h-24 text-[#0a58ff]" />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-blue-50 text-[#0a58ff] rounded-lg">
                      <Eye className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-[#0a58ff] uppercase tracking-widest block font-mono">TRUSTA MISSION</span>
                      <h6 className="text-sm font-black text-slate-950">TRUSTA의 선제적 리스크 관리</h6>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed font-sans">
                    우리는 브랜드에 맞는 <strong>해외 콘텐츠 로직과 사후 리스크 점검을 도맡습니다.</strong> 
                    약기법 점검, 메타/틱톡의 플랫폼 정책 매칭, 조회수와 문의 전환을 유기적으로 이끄는 안전한 대체문구 우회 설계를 24시간 실시간 유지합니다.
                  </p>
                </div>

                <div className="bg-white/80 border border-blue-100/50 p-3 rounded-xl mt-2">
                  <p className="text-[11px] text-slate-900 font-bold leading-normal font-sans">
                    🛡️ <strong>비즈니스 안전 성과:</strong> 해외 광고 반려 리스크 및 계정 정지율을 제로 수준으로 유지하여 지속 가능한 매출을 방어합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Dashboard Footer Banner */}
      <div className="bg-slate-950 text-white p-4.5 text-center text-xs font-bold leading-relaxed font-sans flex flex-col sm:flex-row justify-center items-center gap-2">
        <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-black tracking-wider font-mono">GOAL</span>
        <span>고객은 제품과 브랜드에 집중하고, TRUSTA는 문구와 운영 리스크를 먼저 해결해 드립니다.</span>
      </div>

    </div>
  );
}
