import { useState } from 'react';
import { CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';

interface ComparisonPair {
  before: string;
  after: string;
  category: string;
  reason: string;
}

export default function CopyComparison() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const examples: ComparisonPair[] = [
    {
      category: "과장 보장",
      before: "“100% 개선됩니다.”",
      after: "“건조함이 신경 쓰이는 날, 촉촉한 피부 컨디션을 채우는 데일리 케어.”",
      reason: "효과 보장을 지우고 사용 상황과 체감 이익을 앞세운 구매형 카피"
    },
    {
      category: "즉각 효과",
      before: "“즉시 효과를 볼 수 있습니다.”",
      after: "“바르는 순간 산뜻하게 밀착되고, 매일 부담 없이 이어가는 보습 루틴.”",
      reason: "즉시 결과 대신 즉각적인 사용감과 지속 가능한 루틴을 강조"
    },
    {
      category: "여드름 치료",
      before: "“여드름을 치료합니다.”",
      after: "“트러블로 예민해진 피부에 편안한 사용감과 보습을 더하는 케어.”",
      reason: "질환 치료 표현을 빼고 소비자의 실제 피부 고민과 사용 이익을 연결"
    },
    {
      category: "질환 완치",
      before: "“여드름을 완치합니다.”",
      after: "“번들거림과 건조함이 함께 고민되는 피부를 위한 균형 케어.”",
      reason: "완치 보장을 제거하고 고객이 공감할 복합 고민을 구매 이유로 전환"
    },
    {
      category: "최상급 주장",
      before: "“최고의 안티에이징 제품입니다.”",
      after: "“보습부터 탄력 케어까지, 매일 한 번에 챙기는 스킨케어 루틴.”",
      reason: "근거 없는 최상급 대신 구체적인 사용 가치와 편의성을 제시"
    },
    {
      category: "의약 오인",
      before: "“피부재생 효과가 있습니다.”",
      after: "“푸석해 보이는 피부에 윤기와 보습을 더하는 집중 케어.”",
      reason: "의약품 오인 가능 표현을 빼고 눈에 보이는 미용상 이익으로 전환"
    },
    {
      category: "염증 소구",
      before: "“염증을 완화합니다.”",
      after: "“외부 자극으로 민감해진 피부를 편안하게 가꾸는 데일리 케어.”",
      reason: "치료적 표현을 제거하고 사용 상황과 감각적 효익을 강조"
    }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition text-left">
      <div className="mb-6">
        <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
          실제 문구 교정 레퍼런스
        </span>
        <h4 className="display-font text-base md:text-lg font-bold text-slate-900 mt-2">대체 문구가 아니라, 구매 이유까지 다시 씁니다.</h4>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side Tabs */}
        <div className="lg:col-span-4 flex flex-col gap-2">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-sans">점검 카테고리별 예시</p>
          {examples.map((ex, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-3 rounded-xl text-xs font-bold text-left transition flex items-center justify-between cursor-pointer ${
                activeTab === idx 
                  ? 'bg-slate-900 text-white shadow-xs' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-transparent hover:border-slate-200'
              }`}
            >
              <span>{ex.category}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-md ${activeTab === idx ? 'bg-slate-800 text-emerald-400' : 'bg-slate-200 text-slate-500'}`}>
                사례 {idx + 1}
              </span>
            </button>
          ))}
        </div>

        {/* Right Side Visualized Slide */}
        <div className="lg:col-span-8 bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-6">
          <div className="space-y-4">
            
            {/* Before Box */}
            <div className="p-4 bg-rose-50 border border-rose-150 rounded-xl space-y-1.5 relative overflow-hidden">
              <span className="absolute right-3 top-3 text-rose-300 font-sans font-black text-xs">변경 전 · 위험 초안</span>
              <span className="text-[10px] font-black tracking-wider text-rose-600 uppercase bg-rose-100/60 px-2 py-0.5 rounded-md">
                위험 초안 표현
              </span>
              <p className="text-base font-black text-rose-800 leading-relaxed font-sans pt-1">
                {examples[activeTab].before}
              </p>
            </div>

            {/* Transition Indicator */}
            <div className="flex justify-center text-slate-400 my-1 items-center gap-2">
              <div className="h-px bg-slate-200 flex-1"></div>
              <div className="text-[10px] font-bold text-slate-400 font-sans uppercase flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200">
                <RefreshCw className="w-3 h-3 text-[#0a58ff]" /> TRUSTA 보정 알고리즘 매핑 적용
              </div>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>

            {/* After Box */}
            <div className="p-4 bg-emerald-50 border border-emerald-150 rounded-xl space-y-1.5 relative overflow-hidden">
              <span className="absolute right-3 top-3 text-emerald-400 font-sans font-black text-xs">APPROVED (안전 우회 소구)</span>
              <span className="text-[10px] font-black tracking-wider text-emerald-600 uppercase bg-emerald-100/60 px-2 py-0.5 rounded-md">
                검수 완료 · 구매형 카피
              </span>
              <p className="text-base font-black text-emerald-800 leading-relaxed font-sans pt-1">
                {examples[activeTab].after}
              </p>
              <p className="mt-3 flex items-start gap-2 text-xs font-bold leading-5 text-emerald-700">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {examples[activeTab].reason}
              </p>
            </div>

          </div>

          <div className="pt-4 border-t border-slate-200/50 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-slate-500 gap-2 font-sans">
            <p><strong>수치형 카피는 근거가 있을 때만 사용합니다.</strong> 실제 시험·조사 자료가 있을 때 적용합니다.</p>
            <span className="font-bold text-[#0a58ff] flex items-center gap-1 shrink-0 bg-blue-50/50 px-2.5 py-1 rounded-md border border-blue-100/50">
              <CheckCircle2 className="w-3.5 h-3.5" /> 리스크 해소 완료
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
