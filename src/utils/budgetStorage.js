export const BUDGET_STORAGE_KEY = 'smm_v1_2_budget';
const STORAGE_VERSION = 1;

export const DEFAULT_ONBOARDING_DATA = {
  monthlyIncome: 30000,
  payFrequency: 'Monthly',
  fixedExpenses: [
    { id: 'rent', name: 'Rent & housing', amount: 10000 },
    { id: 'emi', name: 'EMI & loans', amount: 3000 },
    { id: 'utilities', name: 'Utilities', amount: 2000 },
    { id: 'subscriptions', name: 'Subscriptions', amount: 1000 },
    { id: 'family', name: 'Family support', amount: 0 },
  ],
  financialPriority: 'emergency',
};

function getDefaultStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

function sanitizeExpenses(expenses) {
  if (!Array.isArray(expenses)) return DEFAULT_ONBOARDING_DATA.fixedExpenses;
  return expenses
    .filter((item) => item && typeof item.id === 'string' && typeof item.name === 'string')
    .map((item) => {
      const amount = Number(item.amount);
      return {
        id: item.id,
        name: item.name,
        amount: Number.isFinite(amount) && amount >= 0 ? amount : 0,
      };
    });
}

function sanitizePlan(plan) {
  if (!plan || typeof plan !== 'object') return null;
  const income = Number(plan.income);
  if (!Number.isFinite(income) || income <= 0) return null;
  if (!Array.isArray(plan.categories) || plan.categories.length === 0) return null;

  const categories = plan.categories
    .filter((c) => c && typeof c.id === 'string' && typeof c.name === 'string')
    .map((c) => ({
      id: c.id,
      name: c.name,
      amount: Number.isFinite(Number(c.amount)) && Number(c.amount) >= 0 ? Number(c.amount) : 0,
      pct: Number.isFinite(Number(c.pct)) && Number(c.pct) >= 0 ? Number(c.pct) : 0,
    }));

  if (categories.length === 0) return null;

  const fixedTotal = Number(plan.fixedTotal);
  return {
    ruleName: typeof plan.ruleName === 'string' && plan.ruleName.trim() ? plan.ruleName : 'My Budget Plan',
    income,
    fixedTotal: Number.isFinite(fixedTotal) && fixedTotal >= 0 ? fixedTotal : 0,
    categories,
    totalPct: Number.isFinite(Number(plan.totalPct)) ? Number(plan.totalPct) : 100,
    isOutdated: Boolean(plan.isOutdated),
  };
}

export function loadBudgetState(storage = getDefaultStorage()) {
  if (!storage) return null;
  try {
    const raw = storage.getItem(BUDGET_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== STORAGE_VERSION) {
      return null;
    }

    const rawOnboarding = parsed.onboardingData;
    const monthlyIncome = Number(rawOnboarding?.monthlyIncome);
    const onboardingData = {
      monthlyIncome:
        Number.isFinite(monthlyIncome) && monthlyIncome > 0
          ? monthlyIncome
          : DEFAULT_ONBOARDING_DATA.monthlyIncome,
      payFrequency:
        typeof rawOnboarding?.payFrequency === 'string'
          ? rawOnboarding.payFrequency
          : DEFAULT_ONBOARDING_DATA.payFrequency,
      fixedExpenses: sanitizeExpenses(rawOnboarding?.fixedExpenses),
      financialPriority:
        typeof rawOnboarding?.financialPriority === 'string'
          ? rawOnboarding.financialPriority
          : DEFAULT_ONBOARDING_DATA.financialPriority,
    };

    return {
      ownerKey: typeof parsed.ownerKey === 'string' ? parsed.ownerKey : null,
      onboardingData,
      savedPlan: sanitizePlan(parsed.savedPlan),
    };
  } catch {
    return null;
  }
}

export function saveBudgetState(state, storage = getDefaultStorage()) {
  if (!storage) {
    return { ok: false, error: 'Browser storage is unavailable.' };
  }
  try {
    const payload = {
      version: STORAGE_VERSION,
      ownerKey: state.ownerKey || null,
      onboardingData: {
        monthlyIncome: Number(state.onboardingData?.monthlyIncome) || DEFAULT_ONBOARDING_DATA.monthlyIncome,
        payFrequency: state.onboardingData?.payFrequency || 'Monthly',
        fixedExpenses: sanitizeExpenses(state.onboardingData?.fixedExpenses),
        financialPriority: state.onboardingData?.financialPriority || 'balanced',
      },
      savedPlan: sanitizePlan(state.savedPlan),
    };
    storage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(payload));
    return { ok: true };
  } catch {
    return { ok: false, error: 'Unable to save budget data to browser storage.' };
  }
}

export function clearBudgetState(storage = getDefaultStorage()) {
  if (!storage) return;
  try {
    storage.removeItem(BUDGET_STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}
