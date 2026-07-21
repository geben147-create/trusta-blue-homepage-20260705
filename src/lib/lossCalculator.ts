export interface SuspensionLossInput {
  monthlyRevenue: number;
  suspensionMonths: number;
  campaignCost: number;
  recoveryCost: number;
}

export interface SuspensionLossResult {
  salesOpportunityLoss: number;
  totalPotentialLoss: number;
}

export function calculateSuspensionLoss(input: SuspensionLossInput): SuspensionLossResult {
  const salesOpportunityLoss = input.monthlyRevenue * input.suspensionMonths;

  return {
    salesOpportunityLoss,
    totalPotentialLoss: salesOpportunityLoss + input.campaignCost + input.recoveryCost,
  };
}

export function formatManwon(value: number): string {
  const eok = Math.floor(value / 10_000);
  const manwon = value % 10_000;

  if (eok > 0 && manwon > 0) {
    return `${eok.toLocaleString('ko-KR')}억 ${manwon.toLocaleString('ko-KR')}만원`;
  }

  if (eok > 0) {
    return `${eok.toLocaleString('ko-KR')}억원`;
  }

  return `${manwon.toLocaleString('ko-KR')}만원`;
}
