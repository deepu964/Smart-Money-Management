import test from 'node:test';
import assert from 'node:assert/strict';
import {
  allocateCategoriesFromPercentages,
  calculateAdaptiveBudget,
  sumFixedExpenses,
  toPaise,
  validateBudgetPlan,
} from './budgetCalculator.js';

const sumPaise = (categories) =>
  categories.reduce((sum, c) => sum + toPaise(c.amount), 0);

const sumAmounts = (categories) =>
  Math.round(categories.reduce((sum, c) => sum + c.amount, 0) * 100) / 100;

test('1. Income ₹30,000 with normal fixed expenses (₹14,000)', () => {
  const plan = calculateAdaptiveBudget({
    monthlyIncome: 30000,
    fixedExpenses: [{ amount: 10000 }, { amount: 4000 }],
    financialPriority: 'balanced',
  });
  assert.equal(plan.isValid, true);
  assert.equal(plan.fixedTotal, 14000);
  assert.equal(plan.remainingAfterFixed, 16000);
  assert.equal(sumAmounts(plan.categories), 30000);
  const needs = plan.categories.find((c) => c.id === 'needs');
  assert.equal(needs.amount, 15000);
});

test('2. Income ₹30,000 with fixed expenses ₹18,000 increases needs and scales others', () => {
  const plan = calculateAdaptiveBudget({
    monthlyIncome: 30000,
    fixedExpenses: [{ amount: 18000 }],
    financialPriority: 'balanced',
  });
  assert.equal(plan.isValid, true);
  const needs = plan.categories.find((c) => c.id === 'needs');
  assert.equal(needs.amount, 18000);
  assert.equal(needs.pct, 60);
  assert.equal(sumAmounts(plan.categories), 30000);
});

test('3. Fixed expenses equal income', () => {
  const plan = calculateAdaptiveBudget({
    monthlyIncome: 30000,
    fixedExpenses: [{ amount: 30000 }],
  });
  assert.equal(plan.isValid, true);
  assert.equal(plan.remainingAfterFixed, 0);
  assert.equal(plan.shortfall, 0);
  assert.equal(plan.categories.find((c) => c.id === 'needs').amount, 30000);
  assert.equal(plan.categories.find((c) => c.id === 'savings').amount, 0);
});

test('4. Fixed expenses exceed income returns invalid with shortfall', () => {
  const plan = calculateAdaptiveBudget({
    monthlyIncome: 30000,
    fixedExpenses: [{ amount: 35000 }],
  });
  assert.equal(plan.isValid, false);
  assert.equal(plan.reason, 'expenses_exceed_income');
  assert.equal(plan.shortfall, 5000);
  assert.equal(plan.remainingAfterFixed, 0);
});

test('5. Zero fixed expenses', () => {
  const plan = calculateAdaptiveBudget({
    monthlyIncome: 30000,
    fixedExpenses: [],
    financialPriority: 'balanced',
  });
  assert.equal(plan.isValid, true);
  assert.equal(plan.fixedTotal, 0);
  assert.equal(plan.remainingAfterFixed, 30000);
  assert.equal(sumAmounts(plan.categories), 30000);
});

test('6. Zero, negative, or invalid income handled safely', () => {
  for (const bad of [0, -1000, Number.NaN, Number.POSITIVE_INFINITY, 'abc']) {
    const plan = calculateAdaptiveBudget({ monthlyIncome: bad, fixedExpenses: [] });
    assert.equal(plan.isValid, false);
    assert.equal(plan.reason, 'invalid_income');
    assert.equal(plan.categories.length, 0);
  }
});

test('7. Decimal amounts and rounding preserve exact integer paise total', () => {
  const plan = calculateAdaptiveBudget({
    monthlyIncome: 33333.33,
    fixedExpenses: [{ amount: 10000.11 }],
    financialPriority: 'emergency',
  });
  assert.equal(plan.isValid, true);
  assert.equal(sumPaise(plan.categories), toPaise(33333.33));
  assert.equal(sumFixedExpenses([{ amount: 100.1 }, { amount: 200.2 }]), 300.3);
});

test('8. Each financial priority produces distinct predictable allocations', () => {
  const emergency = calculateAdaptiveBudget({
    monthlyIncome: 30000,
    fixedExpenses: [{ amount: 10000 }],
    financialPriority: 'emergency',
  });
  const savings = calculateAdaptiveBudget({
    monthlyIncome: 30000,
    fixedExpenses: [{ amount: 10000 }],
    financialPriority: 'savings',
  });
  const debt = calculateAdaptiveBudget({
    monthlyIncome: 30000,
    fixedExpenses: [{ amount: 10000 }],
    financialPriority: 'debt',
  });

  assert.ok(
    emergency.categories.find((c) => c.id === 'emergency').amount >
      savings.categories.find((c) => c.id === 'emergency').amount,
  );
  assert.ok(
    savings.categories.find((c) => c.id === 'savings').amount >
      emergency.categories.find((c) => c.id === 'savings').amount,
  );
  assert.ok(
    debt.categories.find((c) => c.id === 'needs').amount >
      savings.categories.find((c) => c.id === 'needs').amount,
  );
});

test('9. Valid custom allocations pass validation', () => {
  const cats = allocateCategoriesFromPercentages(30000, [
    { id: 'needs', name: 'Needs', pct: 55 },
    { id: 'savings', name: 'Savings', pct: 25 },
    { id: 'wants', name: 'Wants', pct: 20 },
  ]);
  const res = validateBudgetPlan({ income: 30000, fixedTotal: 15000, categories: cats });
  assert.equal(res.isValid, true);
});

test('10. Over-allocated custom budget fails validation', () => {
  const cats = allocateCategoriesFromPercentages(30000, [
    { id: 'needs', name: 'Needs', pct: 60 },
    { id: 'savings', name: 'Savings', pct: 50 },
  ]);
  const res = validateBudgetPlan({ income: 30000, fixedTotal: 10000, categories: cats });
  assert.equal(res.isValid, false);
  assert.match(res.error, /exceeds/i);
});

test('11. Needs allocation below fixed expenses fails validation', () => {
  const cats = allocateCategoriesFromPercentages(30000, [
    { id: 'needs', name: 'Needs', pct: 40 },
    { id: 'savings', name: 'Savings', pct: 60 },
  ]);
  const res = validateBudgetPlan({ income: 30000, fixedTotal: 15000, categories: cats });
  assert.equal(res.isValid, false);
  assert.match(res.error, /less than your fixed expenses/i);
});

test('12. Custom category preservation in percentage allocation and validation', () => {
  const cats = allocateCategoriesFromPercentages(30000, [
    { id: 'needs', name: 'Needs', pct: 50 },
    { id: 'savings', name: 'Savings', pct: 20 },
    { id: 'custom-travel', name: 'Travel Fund', pct: 30 },
  ]);
  assert.equal(cats.find((c) => c.id === 'custom-travel').amount, 9000);
  const res = validateBudgetPlan({ income: 30000, fixedTotal: 12000, categories: cats });
  assert.equal(res.isValid, true);
});
