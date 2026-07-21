import { useMemo, useState } from 'react';

import { calculateSuspensionLoss, formatManwon } from '../lib/lossCalculator';

export default function SuspensionLossCalculator() {
  const [monthlyRevenue, setMonthlyRevenue] = useState(9_000);
  const [suspensionMonths, setSuspensionMonths] = useState(3);
  const [campaignCost, setCampaignCost] = useState(500);
  const [recoveryCost, setRecoveryCost] = useState(300);

  const result = useMemo(
    () => calculateSuspensionLoss({ monthlyRevenue, suspensionMonths, campaignCost, recoveryCost }),
    [monthlyRevenue, suspensionMonths, campaignCost, recoveryCost],
  );

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="mb-7">
          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[10px] font-black tracking-widest text-[#0a58ff]">
            예시 기본값
          </span>
          <h4 className="mt-3 text-base font-black tracking-tight text-slate-900 md:text-lg">
            우리 회사의 영업정지 손실을 계산해 보세요.
          </h4>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            월평균 매출 9,000만원은 계산을 돕기 위한 예시값이며 공식 화장품 기업 평균이 아닙니다.
          </p>
        </div>

        <div className="space-y-6">
          <RangeField
            id="monthly-revenue"
            label="월평균 매출"
            valueLabel={formatManwon(monthlyRevenue)}
            min={1_000}
            max={50_000}
            step={500}
            value={monthlyRevenue}
            onChange={setMonthlyRevenue}
          />
          <RangeField
            id="suspension-months"
            label="영업정지 개월 수"
            valueLabel={`${suspensionMonths}개월`}
            min={1}
            max={12}
            step={1}
            value={suspensionMonths}
            onChange={setSuspensionMonths}
          />
          <RangeField
            id="campaign-cost"
            label="이미 집행한 광고·제작비"
            valueLabel={formatManwon(campaignCost)}
            min={0}
            max={10_000}
            step={100}
            value={campaignCost}
            onChange={setCampaignCost}
          />
          <RangeField
            id="recovery-cost"
            label="재작업·복구 비용"
            valueLabel={formatManwon(recoveryCost)}
            min={0}
            max={5_000}
            step={50}
            value={recoveryCost}
            onChange={setRecoveryCost}
          />
        </div>
      </div>

      <div className="flex flex-col rounded-3xl border border-rose-100 bg-rose-50 p-6 shadow-sm md:p-8">
        <span className="text-[10px] font-black tracking-widest text-rose-700">사업상 잠재 손실 · 벌금/과징금 아님</span>

        <div className="mt-5 rounded-2xl border border-white/80 bg-white/80 p-5">
          <span className="text-[10px] font-black tracking-wider text-slate-500">매출 기회 손실</span>
          <p className="display-font mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
            {formatManwon(result.salesOpportunityLoss)}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {formatManwon(monthlyRevenue)} × {suspensionMonths}개월
          </p>
        </div>

        <div className="mt-4 rounded-2xl bg-rose-600 p-5 text-white shadow-lg shadow-rose-200">
          <span className="text-[10px] font-black tracking-wider text-rose-100">총 잠재 손실</span>
          <p className="display-font mt-2 text-3xl font-black tracking-tight md:text-4xl">
            {formatManwon(result.totalPotentialLoss)}
          </p>
        </div>

        <div className="mt-5 space-y-3 text-xs text-slate-600">
          <ResultRow label="매출 기회 손실" value={formatManwon(result.salesOpportunityLoss)} />
          <ResultRow label="이미 집행한 광고·제작비" value={formatManwon(campaignCost)} />
          <ResultRow label="재작업·복구 비용" value={formatManwon(recoveryCost)} />
        </div>

        <p className="mt-auto pt-6 text-[11px] leading-5 text-slate-500">
          ※ 이 금액은 벌금이나 과징금이 아닙니다. 사용자가 입력한 매출과 정지 기간을 기준으로 계산한 가정상 사업 손실이며, 실제 손실액을 확정하지 않습니다.
        </p>
      </div>
    </div>
  );
}

interface RangeFieldProps {
  id: string;
  label: string;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}

function RangeField({ id, label, valueLabel, min, max, step, value, onChange }: RangeFieldProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-xs font-black text-slate-600">{label}</label>
        <span className="text-sm font-black text-[#0a58ff]">{valueLabel}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer accent-[#0a58ff]"
      />
    </div>
  );
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-rose-200 pb-2 last:border-0">
      <span>{label}</span>
      <strong className="text-slate-900">{value}</strong>
    </div>
  );
}
