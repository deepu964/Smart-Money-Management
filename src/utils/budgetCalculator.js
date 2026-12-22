export const BASELINE_CATEGORIES = [
  { id: 'needs', name: 'Needs & Essentials' },
  { id: 'savings', name: 'Savings & Wealth' },
  { id: 'wants', name: 'Wants & Leisure' },
  { id: 'emergency', name: 'Emergency Fund' },
  { id: 'flex', name: 'Other & Buffer' },
];

export const PRIORITY_WEIGHTS = {
  balanced: { needs: 50, savings: 20, wants: 15, emergency: 10, flex: 5 },
  emergency: { needs: 50, savings: 15, wants: 12, emergency: 18, flex: 5 },
  savings: { needs: 50, savings: 28, wants: 10, emergency: 8, flex: 4 },
  debt: { needs: 55, savings: 15, wants: 10, emergency: 15, flex: 5 },
};

export function toPaise(rupees) {
  const num = Number(rupees);
  if (!Number.isFinite(num)) return Number.NaN;
  return Math.round(num * 100);
}

export function fromPaise(paise) {
  return paise / 100;
}

export function sumFixedExpenses(fixedExpenses = []) {
  if (!Array.isArray(fixedExpenses)) return 0;
  const totalPaise = fixedExpenses.reduce((sum, item) => {
    const p = toPaise(item?.amount ?? 0);
    return sum + (Number.isFinite(p) && p >= 0 ? p : 0);
  }, 0);
  return fromPaise(totalPaise);
}

function distributePaiseByWeights(totalPaise, weightEntries) {
  if (totalPaise <= 0 || weightEntries.length === 0) {
    return weightEntries.map(() => 0);
  }

  const weightSum = weightEntries.reduce((sum, w) => sum + w, 0);
  if (weightSum <= 0) {
    return weightEntries.map(() => 0);
  }

  const exactShares = weightEntries.map((w) => (totalPaise * w) / weightSum);
  const floored = exactShares.map((s) => Math.floor(s));
  let remainder = totalPaise - floored.reduce((sum, v) => sum + v, 0);

  const indicesByRemainder = exactShares
    .map((s, idx) => ({ idx, frac: s - floored[idx] }))
    .sort((a, b) => b.frac - a.frac);

  let cursor = 0;
  while (remainder > 0 && cursor < indicesByRemainder.length) {
    floored[indicesByRemainder[cursor].idx] += 1;
    remainder -= 1;
    cursor += 1;
  }

  return floored;
}

function computePct(amountPaise, incomePaise) {
  if (incomePaise <= 0) return 0;
  return Number(((amountPaise / incomePaise) * 100).toFixed(1));
}

/**
 * Deterministic, adaptive 50/30/20 budget calculator using integer paise.
 *
 * Rules:
 * 1. Validates positive monthly income and sums non-negative fixed expenses.
 * 2. If fixed expenses exceed income, returns an invalid plan with exact shortfall.
 * 3. Uses priority weights (balanced, emergency, savings, debt) as targets.
 * 4. Ensures Needs >= fixed expenses; scales remaining buckets proportionally.
 * 5. Uses largest-remainder paise distribution so sum(categories) === income.
 */
export function calculateAdaptiveBudget({
  monthlyIncome,
  fixedExpenses = [],
  financialPriority = 'balanced',
}) {
  const incomePaise = toPaise(monthlyIncome);
  if (!Number.isFinite(incomePaise) || incomePaise <= 0) {
    return {
      isValid: false,
      reason: 'invalid_income',
      income: 0,
      fixedTotal: 0,
      remainingAfterFixed: 0,
      shortfall: 0,
      totalPct: 0,
      categories: [],
    };
  }

  const fixedTotalPaise = Array.isArray(fixedExpenses)
    ? fixedExpenses.reduce((sum, item) => {
        const p = toPaise(item?.amount ?? 0);
        return sum + (Number.isFinite(p) && p >= 0 ? p : 0);
      }, 0)
    : 0;

  if (fixedTotalPaise > incomePaise) {
    const shortfallPaise = fixedTotalPaise - incomePaise;
    return {
      isValid: false,
      reason: 'expenses_exceed_income',
      income: fromPaise(incomePaise),
      fixedTotal: fromPaise(fixedTotalPaise),
      remainingAfterFixed: 0,
      shortfall: fromPaise(shortfallPaise),
      totalPct: computePct(fixedTotalPaise, incomePaise),
      categories: BASELINE_CATEGORIES.map((cat) => ({
        ...cat,
        amount: cat.id === 'needs' ? fromPaise(fixedTotalPaise) : 0,
        pct: cat.id === 'needs' ? computePct(fixedTotalPaise, incomePaise) : 0,
      })),
    };
  }

  const weights = PRIORITY_WEIGHTS[financialPriority] || PRIORITY_WEIGHTS.balanced;
  const targetNeedsPaise = Math.round((incomePaise * weights.needs) / 100);
  const needsPaise = Math.max(targetNeedsPaise, fixedTotalPaise);
  const remainingForOtherPaise = incomePaise - needsPaise;

  const otherCats = BASELINE_CATEGORIES.filter((c) => c.id !== 'needs');
  const otherWeights = otherCats.map((c) => weights[c.id]);
  const otherPaiseList = distributePaiseByWeights(remainingForOtherPaise, otherWeights);

  const paiseById = { needs: needsPaise };
  otherCats.forEach((cat, idx) => {
    paiseById[cat.id] = otherPaiseList[idx];
  });

  const categories = BASELINE_CATEGORIES.map((cat) => {
    const amtPaise = paiseById[cat.id] ?? 0;
    return {
      id: cat.id,
      name: cat.name,
      amount: fromPaise(amtPaise),
      pct: computePct(amtPaise, incomePaise),
    };
  });

  return {
    isValid: true,
    reason: null,
    income: fromPaise(incomePaise),
    fixedTotal: fromPaise(fixedTotalPaise),
    remainingAfterFixed: fromPaise(incomePaise - fixedTotalPaise),
    shortfall: 0,
    totalPct: 100,
    categories,
  };
}

/**
 * Recompute category rupee amounts from percentages using integer-paise
 * largest-remainder rounding when total percentage is 100%.
 */
export function allocateCategoriesFromPercentages(income, categories) {
  const incomePaise = toPaise(income);
  if (!Number.isFinite(incomePaise) || incomePaise <= 0) {
    return categories.map((cat) => ({ ...cat, amount: 0 }));
  }

  const totalPct = categories.reduce((sum, c) => sum + (Number(c.pct) || 0), 0);
  if (Math.abs(totalPct - 100) < 0.001) {
    const weights = categories.map((c) => Math.max(0, Number(c.pct) || 0));
    const distributed = distributePaiseByWeights(incomePaise, weights);
    return categories.map((cat, idx) => ({
      ...cat,
      amount: fromPaise(distributed[idx]),
    }));
  }

  return categories.map((cat) => {
    const pct = Math.max(0, Number(cat.pct) || 0);
    const amtPaise = Math.round((incomePaise * pct) / 100);
    return { ...cat, amount: fromPaise(amtPaise) };
  });
}

/**
 * Validate a custom or saved budget plan against income and fixed expenses.
 */
export function validateBudgetPlan({ income, fixedTotal = 0, categories = [] }) {
  const incomePaise = toPaise(income);
  const fixedPaise = toPaise(fixedTotal);

  if (!Number.isFinite(incomePaise) || incomePaise <= 0) {
    return { isValid: false, error: 'Monthly income must be greater than ₹0.' };
  }
  if (!Number.isFinite(fixedPaise) || fixedPaise < 0) {
    return { isValid: false, error: 'Fixed expenses cannot be negative.' };
  }
  if (fixedPaise > incomePaise) {
    return {
      isValid: false,
      error: 'Fixed expenses exceed monthly income. Reduce expenses or update income first.',
    };
  }
  if (!Array.isArray(categories) || categories.length === 0) {
    return { isValid: false, error: 'At least one budget category is required.' };
  }

  let totalAllocatedPaise = 0;
  for (const cat of categories) {
    const amtPaise = toPaise(cat.amount);
    const pct = Number(cat.pct);
    if (!Number.isFinite(amtPaise) || amtPaise < 0 || !Number.isFinite(pct) || pct < 0) {
      return { isValid: false, error: `Category "${cat.name}" has an invalid amount.` };
    }
    if (cat.id === 'needs' && amtPaise < fixedPaise) {
      return {
        isValid: false,
        error: 'Needs allocation cannot be less than your fixed expenses.',
      };
    }
    totalAllocatedPaise += amtPaise;
  }

  if (totalAllocatedPaise > incomePaise) {
    return {
      isValid: false,
      error: 'Total allocation exceeds your monthly income.',
    };
  }
  if (totalAllocatedPaise < incomePaise) {
    return {
      isValid: false,
      error: 'Allocate 100% of your monthly income before saving.',
    };
  }

  return { isValid: true, error: null };
}
