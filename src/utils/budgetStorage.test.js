import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUDGET_STORAGE_KEY,
  clearBudgetState,
  DEFAULT_ONBOARDING_DATA,
  loadBudgetState,
  saveBudgetState,
} from './budgetStorage.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

test('13. Refresh with a saved plan restores onboarding and plan data', () => {
  const storage = createMemoryStorage();
  const res = saveBudgetState(
    {
      ownerKey: 'user@example.com',
      onboardingData: {
        monthlyIncome: 45000,
        payFrequency: 'Monthly',
        fixedExpenses: [{ id: 'rent', name: 'Rent & housing', amount: 15000 }],
        financialPriority: 'savings',
      },
      savedPlan: {
        ruleName: 'Savings Focus',
        income: 45000,
        fixedTotal: 15000,
        categories: [
          { id: 'needs', name: 'Needs & Essentials', amount: 22500, pct: 50 },
          { id: 'savings', name: 'Savings & Wealth', amount: 12600, pct: 28 },
          { id: 'custom-trip', name: 'Trip Fund', amount: 9900, pct: 22 },
        ],
        totalPct: 100,
      },
    },
    storage,
  );
  assert.equal(res.ok, true);

  const loaded = loadBudgetState(storage);
  assert.equal(loaded.ownerKey, 'user@example.com');
  assert.equal(loaded.onboardingData.monthlyIncome, 45000);
  assert.equal(loaded.savedPlan.income, 45000);
  assert.equal(loaded.savedPlan.categories.find((c) => c.id === 'custom-trip').amount, 9900);
});

test('14. Invalid localStorage data is handled safely without crashing', () => {
  const storage = createMemoryStorage();
  storage.setItem(BUDGET_STORAGE_KEY, '{not-valid-json');
  assert.equal(loadBudgetState(storage), null);

  storage.setItem(BUDGET_STORAGE_KEY, JSON.stringify({ version: 99, savedPlan: {} }));
  assert.equal(loadBudgetState(storage), null);

  assert.equal(loadBudgetState(null), null);
});

test('15. Saving, reopening, and clearing on account switch', () => {
  const storage = createMemoryStorage();
  saveBudgetState(
    {
      ownerKey: 'a@example.com',
      onboardingData: DEFAULT_ONBOARDING_DATA,
      savedPlan: {
        ruleName: 'Plan A',
        income: 30000,
        fixedTotal: 16000,
        categories: [{ id: 'needs', name: 'Needs & Essentials', amount: 30000, pct: 100 }],
        totalPct: 100,
      },
    },
    storage,
  );

  const reopened = loadBudgetState(storage);
  assert.equal(reopened.savedPlan.ruleName, 'Plan A');

  clearBudgetState(storage);
  assert.equal(loadBudgetState(storage), null);
});

test('16. Clearing budget state preserves unrelated keys like theme and handles write errors', () => {
  const storage = createMemoryStorage();
  storage.setItem('smm_theme', 'dark');
  saveBudgetState({ ownerKey: 'a@example.com', onboardingData: DEFAULT_ONBOARDING_DATA }, storage);

  clearBudgetState(storage);
  assert.equal(storage.getItem(BUDGET_STORAGE_KEY), null);
  assert.equal(storage.getItem('smm_theme'), 'dark');

  const failingStorage = {
    getItem: () => null,
    setItem: () => {
      throw new Error('QuotaExceededError');
    },
    removeItem: () => {},
  };
  const failed = saveBudgetState({ onboardingData: DEFAULT_ONBOARDING_DATA }, failingStorage);
  assert.equal(failed.ok, false);
});
