import assert from 'node:assert/strict';
import test from 'node:test';

import { calculateSuspensionLoss, formatManwon } from './lossCalculator.ts';

test('기본 예시값의 매출 기회 손실과 총 잠재 손실을 계산한다', () => {
  const result = calculateSuspensionLoss({
    monthlyRevenue: 9_000,
    suspensionMonths: 3,
    campaignCost: 500,
    recoveryCost: 300,
  });

  assert.deepEqual(result, {
    salesOpportunityLoss: 27_000,
    totalPotentialLoss: 27_800,
  });
});

test('사용자가 변경한 네 입력값을 그대로 합산한다', () => {
  const result = calculateSuspensionLoss({
    monthlyRevenue: 12_000,
    suspensionMonths: 2,
    campaignCost: 1_200,
    recoveryCost: 800,
  });

  assert.equal(result.salesOpportunityLoss, 24_000);
  assert.equal(result.totalPotentialLoss, 26_000);
});

test('만원 단위 금액을 한국어 억·만원 형식으로 표시한다', () => {
  assert.equal(formatManwon(27_000), '2억 7,000만원');
  assert.equal(formatManwon(27_800), '2억 7,800만원');
  assert.equal(formatManwon(500), '500만원');
});
