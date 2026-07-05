import { useState } from 'react';
import { ShieldAlert, Info, TrendingUp, AlertTriangle } from 'lucide-react';

export default function SurchargeCalculator() {
  const [revenue, setRevenue] = useState<number>(1000000000); // Default 10억
  const rate = 0.045; // 4.5%

  const formatKrw = (value: number) => {
    if (value >= 100000000) {
      const eok = Math.floor(value / 100000000);
      const namuji = Math.round((value % 100000000) / 10000);
      if (namuji > 0) {
        return `${eok}억 ${namuji.toLocaleString()}만 원`;
      }
      return `${eok}억 원`;
    }
    return `${Math.round(value / 10000).toLocaleString()}만 원`;
  };

  const surcharge = Math.round(revenue * rate);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Copy Description & Examples */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] uppercase bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block">
              과징금 리스크 시뮬레이터
            </span>
            <p className="text-slate-500 text-sm leading-relaxed font-sans">
              일본은 표현 하나가<br />
              매출 기준 과징금으로 이어질 수 있습니다.
            </p>
          </div>

          {/* Dangerous words tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {["“미백”", "“여드름 개선”", "“주름 제거”", "“피부재생”", "“염증완화”"].map((word, idx) => (
              <span key={idx} className="px-2.5 py-1 bg-rose-50 border border-rose-100 rounded-lg text-rose-600 text-xs font-semibold">
                {word}
              </span>
            ))}
          </div>

          <p className="text-slate-500 text-sm leading-relaxed font-sans">
            한국에서는 익숙한 표현도<br />
            일본에서는 화장품·의약부외품 기준에 따라<br />
            다르게 판단될 수 있습니다.
          </p>

          {/* Formula Card */}
          <div className="bg-slate-50 border border-slate-100 p-4.5 rounded-2xl space-y-3">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">해외 규제 과징금 계산식</p>
              <p className="text-sm font-black text-slate-800">위반 기간 매출 × 규제 비율</p>
            </div>
            <div className="pt-2 border-t border-slate-200/50">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 font-sans">일본 약기법 예시</p>
              <p className="text-sm font-black text-[#0a58ff]">위반 기간 매출 × 4.5%</p>
            </div>
          </div>

          {/* Preset examples as listed in the final copy */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">예시 계산</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs text-slate-600">
              <div 
                onClick={() => setRevenue(1000000000)}
                className={`p-3 border rounded-xl cursor-pointer transition text-left ${revenue === 1000000000 ? 'border-[#0a58ff] bg-blue-50/20' : 'border-slate-100 hover:border-slate-200 bg-slate-50/50'}`}
              >
                <p className="font-bold text-slate-500 mb-0.5">예시 1</p>
                <p className="font-sans leading-relaxed">위반 기간 매출 10억 원 × 4.5%<br /><strong className="text-slate-800 font-bold">= 4,500만 원</strong></p>
              </div>
              <div 
                onClick={() => setRevenue(3000000000)}
                className={`p-3 border rounded-xl cursor-pointer transition text-left ${revenue === 3000000000 ? 'border-[#0a58ff] bg-blue-50/20' : 'border-slate-100 hover:border-slate-200 bg-slate-50/50'}`}
              >
                <p className="font-bold text-slate-500 mb-0.5">예시 2</p>
                <p className="font-sans leading-relaxed">위반 기간 매출 30억 원 × 4.5%<br /><strong className="text-slate-800 font-bold">= 1억 3,500만 원</strong></p>
              </div>
              <div 
                onClick={() => setRevenue(10000000000)}
                className={`p-3 border rounded-xl cursor-pointer transition text-left ${revenue === 10000000000 ? 'border-[#0a58ff] bg-blue-50/20' : 'border-slate-100 hover:border-slate-200 bg-slate-50/50'}`}
              >
                <p className="font-bold text-slate-500 mb-0.5">예시 3</p>
                <p className="font-sans leading-relaxed">위반 기간 매출 100억 원 × 4.5%<br /><strong className="text-slate-800 font-bold">= 4억 5,000만 원</strong></p>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 pt-1 leading-normal font-sans">
              일본 PMD Act Article 66(1) 위반 광고에 대해 위반 기간 제품 매출의 4.5% 과징금 리스크가 설명됩니다. 출처 표기: ICLG Japan Pharmaceutical Advertising Laws and Regulations, 계산값
            </p>
          </div>
        </div>

        {/* Right Side: Interactive Sliders & Visual Chart */}
        <div className="lg:col-span-6 bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-slate-900 tracking-tight">우리 브랜드의 해외 규제 과징금을 계산해 보세요.</h4>
              <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
            </div>

            {/* Slider control */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-slate-500">위반 기간 매출</span>
                <span className="text-base font-black text-slate-900 font-sans">{formatKrw(revenue)}</span>
              </div>
              <input
                type="range"
                min={100000000} // 1억
                max={10000000000} // 100억
                step={100000000} // 1억 단위
                value={revenue}
                onChange={(e) => setRevenue(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0a58ff]"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                <span>1억 원</span>
                <span>50억 원</span>
                <span>100억 원</span>
              </div>
            </div>

            {/* Graphic Infographic illustrating comparison */}
            <div className="bg-white border border-slate-200/60 p-4 rounded-xl space-y-3">
              <span className="text-[10px] font-bold text-slate-400 block uppercase">시각적 손실 규모 비교</span>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                    <span>브랜드 매출 ({formatKrw(revenue)})</span>
                    <span className="font-bold">100%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-slate-400 h-full rounded-full transition-all duration-300" style={{ width: '100%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-rose-600 font-bold mb-1">
                    <span>과징금 리스크 ({formatKrw(surcharge)})</span>
                    <span>4.5%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-rose-500 h-full rounded-full transition-all duration-300 animate-pulse" style={{ width: '4.5%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Big Results Display */}
            <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-xl text-center space-y-1">
              <span className="text-[10px] font-bold text-rose-700 uppercase tracking-widest block">예상 과징금 총액</span>
              <div className="text-2xl md:text-3xl font-black text-rose-600 tracking-tight font-sans">
                {formatKrw(surcharge)}
              </div>
              <span className="text-[10px] text-slate-400 leading-normal block">
                매출 대비 4.5%의 과징금이 직격탄으로 매겨질 수 있습니다.
              </span>
            </div>
          </div>

          {/* Legal Note & Disclaimer - REQUIRED */}
          <div className="mt-6 pt-4 border-t border-slate-200/60 space-y-1.5 text-[10.5px] text-slate-400 leading-relaxed font-sans text-left">
            <p>※ 실제 과징금, 행정처분, 적용 비율은 국가·제품·표현·위반 기간·관할기관 판단에 따라 달라질 수 있습니다.</p>
            <p>TRUSTA는 법률 자문이 아니라 콘텐츠 리스크 점검과 대체 문구 제안 서비스입니다.</p>
          </div>

        </div>
      </div>
    </div>
  );
}
