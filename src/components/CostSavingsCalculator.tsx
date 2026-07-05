import { useState } from 'react';
import { HelpCircle, Sparkles, TrendingUp, DollarSign } from 'lucide-react';

export default function CostSavingsCalculator() {
  const [staffCount, setStaffCount] = useState<number>(2); // 2명
  const [annualSalary, setAnnualSalary] = useState<number>(40000000); // 연 4,000만 원
  const [contentCount, setContentCount] = useState<number>(45); // 월 45건
  const [reviewCost, setReviewCost] = useState<number>(250000); // 건당 25만 원
  const trustaCost = 2900000; // TRUSTA 운영비 월 290만 원 (고정)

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

  const formatKrwShort = (value: number) => {
    return `${Math.round(value / 10000).toLocaleString()}만`;
  };

  // 외국인 인건비 월 환산 = 외국인 인력 수 × 1인 연봉 ÷ 12
  const monthlySalaryCost = Math.round((staffCount * annualSalary) / 12);
  
  // 월간 검수비 = 월 콘텐츠 수 × 건당 검수비
  const monthlyReviewCost = contentCount * reviewCost;

  // 기존 월 부담 = 외국인 인건비 월 환산 + 월간 검수비
  const traditionalTotal = monthlySalaryCost + monthlyReviewCost;

  // 월간 절감 가능 비용 = 외국인 인건비 월 환산 + 월간 검수비 - TRUSTA 운영비
  const monthlySavings = traditionalTotal - trustaCost;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Copy texts and default presets */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-black tracking-widest text-[#0a58ff] uppercase bg-blue-50 border border-blue-100 rounded-full px-3 py-1 inline-block">
              운영비 절감 시뮬레이터
            </span>
            <p className="text-slate-500 text-sm leading-relaxed font-sans">
              외국어 직원을 뽑으면<br />
              매달 고정비가 생깁니다.
            </p>
          </div>

          <p className="text-slate-500 text-sm leading-relaxed font-sans">
            하지만 언어를 해결해도<br />
            마케팅 문구, 국가별 규정, 광고 심사,<br />
            상담 전환 구조는 여전히 남습니다.<br /><br />
            TRUSTA는 외국어 인건비와 검수비를 따로 늘리는 대신,<br />
            콘텐츠 검수·현지화·운영 흐름을 한 번에 관리합니다.
          </p>

          {/* Formulas */}
          <div className="bg-slate-50 border border-slate-100 p-4.5 rounded-2xl space-y-2 text-xs text-slate-700">
            <div>
              <p className="font-bold text-slate-400 uppercase tracking-wider mb-0.5">외국인 인건비 월 환산</p>
              <p className="font-semibold text-slate-800">외국인 인력 수 × 1인 연봉 ÷ 12</p>
            </div>
            <div className="pt-2 border-t border-slate-200/50">
              <p className="font-bold text-slate-400 uppercase tracking-wider mb-0.5">월간 검수비</p>
              <p className="font-semibold text-slate-800">월 콘텐츠 수 × 건당 검수비</p>
            </div>
            <div className="pt-2 border-t border-slate-200/50">
              <p className="font-bold text-[#0a58ff] uppercase tracking-wider mb-0.5">월간 절감 가능 비용</p>
              <p className="font-semibold text-[#0a58ff]">외국인 인건비 월 환산 + 월간 검수비 - TRUSTA 운영비</p>
            </div>
          </div>

          {/* Examples from Copy */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">예시 계산</p>
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>외국인 인건비 (2명 × 연 4,000만 원 ÷ 12):</span>
                <span className="font-bold text-slate-800">월 약 667만 원</span>
              </div>
              <div className="flex justify-between">
                <span>월간 검수비 (월 45건 × 건당 25만 원):</span>
                <span className="font-bold text-slate-800">월 1,125만 원</span>
              </div>
              <div className="flex justify-between border-t border-slate-200/50 pt-2 font-semibold">
                <span>기존 월 부담:</span>
                <span className="text-slate-900 font-bold">월 약 1,792만 원</span>
              </div>
              <div className="flex justify-between pt-1 text-emerald-600 font-bold">
                <span>TRUSTA 운영비를 제외한 금액:</span>
                <span>예상 절감 가능 비용</span>
              </div>
              <p className="text-[10px] text-slate-400 text-right pt-1 font-sans">계산값 출처 표기: 계산식 산출</p>
            </div>
          </div>
        </div>

        {/* Right: Interactive sliders and Savings display */}
        <div className="lg:col-span-6 bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col justify-between">
          <div className="space-y-5">
            <h4 className="text-sm font-black text-slate-900 tracking-tight">우리 브랜드의 월간 운영비 절감액을 계산해 보세요.</h4>

            {/* Slider 1: Staff count */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-500">외국인 인력 수</span>
                <span className="font-black text-slate-800 font-sans">{staffCount}명</span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                step={1}
                value={staffCount}
                onChange={(e) => setStaffCount(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0a58ff]"
              />
            </div>

            {/* Slider 2: Annual Salary */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-500">1인 평균 연봉</span>
                <span className="font-black text-slate-800 font-sans">{formatKrw(annualSalary)}</span>
              </div>
              <input
                type="range"
                min={20000000} // 2,000만 원
                max={80000000} // 8,000만 원
                step={2000000} // 200만 원 단위
                value={annualSalary}
                onChange={(e) => setAnnualSalary(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0a58ff]"
              />
            </div>

            {/* Slider 3: Monthly content count */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-500">월 콘텐츠 수</span>
                <span className="font-black text-slate-800 font-sans">{contentCount}건</span>
              </div>
              <input
                type="range"
                min={5}
                max={200}
                step={5}
                value={contentCount}
                onChange={(e) => setContentCount(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0a58ff]"
              />
            </div>

            {/* Slider 4: Single review cost */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-500">건당 수동 검수비</span>
                <span className="font-black text-slate-800 font-sans">{formatKrw(reviewCost)}</span>
              </div>
              <input
                type="range"
                min={50000} // 5만 원
                max={500000} // 50만 원
                step={10000} // 1만 원 단위
                value={reviewCost}
                onChange={(e) => setReviewCost(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0a58ff]"
              />
            </div>

            {/* Visual Bar Comparison Chart */}
            <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-3 text-xs">
              <span className="text-[10px] font-bold text-slate-400 block uppercase">월별 지출 비교 (기존 vs TRUSTA)</span>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[10px] text-slate-500 mb-0.5">
                    <span>기존 월 부담 (인건비 {formatKrwShort(monthlySalaryCost)} + 검수비 {formatKrwShort(monthlyReviewCost)})</span>
                    <span className="font-bold">{formatKrw(traditionalTotal)}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-rose-400 h-full rounded-full transition-all duration-300" style={{ width: '100%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-emerald-600 font-bold mb-0.5">
                    <span>TRUSTA 올인원 통합 운영비</span>
                    <span>{formatKrw(trustaCost)}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full transition-all duration-300" style={{ width: `${Math.max(10, (trustaCost / traditionalTotal) * 100)}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Savings Result */}
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-center space-y-1">
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest block">월별 예상 절감액</span>
              <div className="text-2xl md:text-3xl font-black text-emerald-600 tracking-tight font-sans">
                {monthlySavings > 0 ? `${formatKrw(monthlySavings)}` : '0원 (절감 없음)'}
              </div>
              <span className="text-[10px] text-slate-500 leading-normal block">
                TRUSTA 운영비 {formatKrw(trustaCost)}를 제외하고 매달 아낄 수 있는 고정비 지출 규모입니다.
              </span>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200/60 text-[10.5px] text-slate-400 leading-normal font-sans text-left">
            <p className="mb-1">※ 실제 절감액은 업무 범위, 콘텐츠 수, 국가 수, 내부 인력 구조에 따라 달라질 수 있습니다.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
