import { useState } from 'react';
import { RefreshCw, ArrowRight, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';

interface ComparisonPair {
  before: string;
  after: string;
  category: string;
}

export default function CopyComparison() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const examples: ComparisonPair[] = [
    {
      category: "과장 보장",
      before: "“100% 개선됩니다.”",
      after: "“개인차가 있을 수 있습니다.”"
    },
    {
      category: "즉각 효과",
      before: "“즉시 효과를 볼 수 있습니다.”",
      after: "“사용 후 만족도 중심으로 안내합니다.”"
    },
    {
      category: "여드름 치료",
      before: "“여드름을 치료합니다.”",
      after: "“트러블 피부의 진정 사용감을 고려했습니다.”"
    },
    {
      category: "질환 완치",
      before: "“여드름을 완치합니다.”",
      after: "“피부 고민 완화에 도움을 줄 수 있습니다.”"
    },
    {
      category: "최상급 주장",
      before: "“최고의 안티에이징 제품.”",
      after: "“많은 고객이 선택한 보습 케어 제품.”"
    },
    {
      category: "의약 오인",
      before: "“피부재생 효과.”",
      after: "“건강한 피부 컨디션 관리를 돕는 케어.”"
    },
    {
      category: "염증 소구",
      before: "“염증 완화.”",
      after: "“민감해진 피부를 편안하게 관리하는 데 도움을 줄 수 있습니다.”"
    }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition text-left">
      <div className="mb-6">
        <span className="text-[10px] font-black tracking-widest text-[#0a58ff] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block uppercase">
          실제 문구 교정 레퍼런스
        </span>
        <h4 className="text-base md:text-lg font-bold text-slate-900 mt-2">위험 문구, 이렇게 바뀝니다</h4>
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
              <span className="absolute right-3 top-3 text-rose-300 font-sans font-black text-xs">WARNING (의약 위반 소구)</span>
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
                교정 및 안전 대체 안
              </span>
              <p className="text-base font-black text-emerald-800 leading-relaxed font-sans pt-1">
                {examples[activeTab].after}
              </p>
            </div>

          </div>

          <div className="pt-4 border-t border-slate-200/50 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-slate-500 gap-2 font-sans">
            <p>표현을 약하게 만드는 것이 아닙니다. 규정과 심사 기준에 맞는 표현으로 바꾸는 것입니다.</p>
            <span className="font-bold text-[#0a58ff] flex items-center gap-1 shrink-0 bg-blue-50/50 px-2.5 py-1 rounded-md border border-blue-100/50">
              <CheckCircle2 className="w-3.5 h-3.5" /> 리스크 해소 완료
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
