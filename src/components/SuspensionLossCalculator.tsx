import { useState } from 'react';
import { AlertCircle, TrendingDown, Coins, HelpCircle } from 'lucide-react';

export default function SuspensionLossCalculator() {
  const [dailyRevenue, setDailyRevenue] = useState<number>(3000000); // 300만 원
  const [stopDays, setStopDays] = useState<number>(60); // 60일
  const [adSpend, setAdSpend] = useState<number>(10000000); // 1000만 원
  const [wasteRate, setWasteRate] = useState<number>(30); // 30%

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

  // 계산식: 일평균 광고 기여 매출 × 정지 일수 + 광고비 × 낭비 비율
  const revenueLoss = dailyRevenue * stopDays;
  const wastedAdCost = adSpend * (wasteRate / 100);
  const totalLoss = revenueLoss + wastedAdCost;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Section text and preset examples */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] uppercase bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block">
              영업정지 손실 시뮬레이터
            </span>
            <p className="text-slate-500 text-sm leading-relaxed font-sans">
              광고가 멈추면,<br />
              매출도 함께 멈춥니다.
            </p>
          </div>

          <p className="text-slate-500 text-sm leading-relaxed font-sans">
            위험 문구 하나가<br />
            광고 반려, 계정 제한, 영업정지로 이어지면<br />
            매출 기회와 광고비가 동시에 사라질 수 있습니다.
          </p>

          {/* Formula View */}
          <div className="bg-slate-50 border border-slate-100 p-4.5 rounded-2xl">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">계산식</p>
            <p className="text-sm font-black text-slate-800 leading-relaxed">
              일평균 광고 기여 매출 × 정지 일수 + 광고비 × 낭비 비율
            </p>
          </div>

          {/* Preset Example from Copy */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">예시 계산</p>
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>하루 광고 기여 매출 300만 원 × 60일:</span>
                <span className="font-bold text-slate-800 font-sans">1억 8,000만 원</span>
              </div>
              <div className="flex justify-between">
                <span>이미 집행한 광고비 1,000만 원 × 30%:</span>
                <span className="font-bold text-slate-800 font-sans">300만 원</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200/50 text-rose-600 font-bold">
                <span>총 손실 가능성:</span>
                <span className="font-sans text-sm font-black text-rose-600">1억 8,300만 원</span>
              </div>
              <p className="text-[10px] text-slate-400 text-right pt-1 font-sans">계산값 출처 표기: 계산식 산출</p>
            </div>
          </div>
        </div>

        {/* Right: Sliders & Visualized loss breakdown */}
        <div className="lg:col-span-6 bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col justify-between">
          <div className="space-y-5">
            <h4 className="text-sm font-black text-slate-900 tracking-tight">우리 브랜드의 정지 손실을 계산해 보세요.</h4>

            {/* Daily revenue slide */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-500">일평균 광고 기여 매출</span>
                <span className="font-black text-slate-800 font-sans">{formatKrw(dailyRevenue)}</span>
              </div>
              <input
                type="range"
                min={100000} // 10만
                max={10000000} // 1000만
                step={100000}
                value={dailyRevenue}
                onChange={(e) => setDailyRevenue(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0a58ff]"
              />
            </div>

            {/* Stop Days slide */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-500">정지 일수</span>
                <span className="font-black text-slate-800 font-sans">{stopDays}일</span>
              </div>
              <input
                type="range"
                min={1}
                max={120}
                step={1}
                value={stopDays}
                onChange={(e) => setStopDays(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0a58ff]"
              />
            </div>

            {/* Spent Ad Spend slide */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-500">이미 집행한 광고비</span>
                <span className="font-black text-slate-800 font-sans">{formatKrw(adSpend)}</span>
              </div>
              <input
                type="range"
                min={1000000} // 100만
                max={50000000} // 5000만
                step={1000000}
                value={adSpend}
                onChange={(e) => setAdSpend(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0a58ff]"
              />
            </div>

            {/* Waste Rate slide */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-500">광고비 낭비 비율</span>
                <span className="font-black text-slate-800 font-sans">{wasteRate}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={wasteRate}
                onChange={(e) => setWasteRate(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0a58ff]"
              />
            </div>

            {/* Loss Stack Graphic Chart */}
            <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-3 text-xs">
              <span className="text-[10px] font-bold text-slate-400 block uppercase">정지 손실 구조 분해</span>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[10px] text-slate-500 mb-0.5">
                    <span>1. 매출 기회 손실 (일 {formatKrw(dailyRevenue)} × {stopDays}일)</span>
                    <span className="font-bold">{formatKrw(revenueLoss)}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-rose-400 h-full rounded-full transition-all duration-300" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-slate-500 mb-0.5">
                    <span>2. 공중분해된 광고비 ({formatKrw(adSpend)} × {wasteRate}%)</span>
                    <span className="font-bold">{formatKrw(wastedAdCost)}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full rounded-full transition-all duration-300" style={{ width: '15%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Big Results */}
            <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-xl text-center space-y-1">
              <span className="text-[10px] font-bold text-rose-700 uppercase tracking-widest block">총 가상 손실액</span>
              <div className="text-2xl md:text-3xl font-black text-rose-600 tracking-tight font-sans">
                {formatKrw(totalLoss)}
              </div>
              <span className="text-[10px] text-slate-400 leading-normal block">
                문구 하나에 의해 브랜드의 고정비와 매출이 일시에 멈추는 리스크입니다.
              </span>
            </div>
          </div>

          <div className="mt-5 pt-3.5 border-t border-slate-200/60 text-[10px] text-slate-400 leading-normal font-sans text-left">
            ※ 리스크 이해를 위한 가정 시뮬레이션이며, 실제 손실과 다를 수 있습니다.
          </div>
        </div>

      </div>
    </div>
  );
}
