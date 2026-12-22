import React, { useState } from 'react';
import { AlertTriangle, Plus, RotateCcw, Trash2 } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import FormField from '../../components/FormField';
import { formatINR } from '../../utils/formatCurrency';
import {
  allocateCategoriesFromPercentages,
  sumFixedExpenses,
  validateBudgetPlan,
} from '../../utils/budgetCalculator';
import './MoneyPlan.css';

const SEGMENT_CLASS = {
  needs: 'seg-needs',
  savings: 'seg-savings',
  wants: 'seg-wants',
  emergency: 'seg-emergency',
  flex: 'seg-flex',
};

function buildInitialCategories(savedPlan, suggestedPlan, income) {
  const source =
    savedPlan && savedPlan.income === income && savedPlan.categories?.length
      ? savedPlan.categories
      : suggestedPlan?.categories || [];

  return source.map((c) => ({
    id: c.id,
    name: c.name,
    pct: Number(c.pct) || 0,
    amount: Number(c.amount) || 0,
  }));
}

export default function CustomizeRuleScreen({
  onboardingData,
  savedPlan,
  suggestedPlan,
  onSaveRule,
  onBack,
}) {
  const income = onboardingData?.monthlyIncome || savedPlan?.income || 0;
  const fixedTotal = sumFixedExpenses(onboardingData?.fixedExpenses || []);

  const [ruleName, setRuleName] = useState(
    () => savedPlan?.ruleName || 'My Monthly Plan',
  );
  const [categories, setCategories] = useState(() =>
    allocateCategoriesFromPercentages(
      income,
      buildInitialCategories(savedPlan, suggestedPlan, income),
    ),
  );
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatPct, setNewCatPct] = useState('5');
  const [formError, setFormError] = useState('');

  const totalPct = Number(
    categories.reduce((sum, c) => sum + (Number(c.pct) || 0), 0).toFixed(1),
  );
  const totalAllocated = categories.reduce((sum, c) => sum + (Number(c.amount) || 0), 0);
  const unallocated = Math.round((income - totalAllocated) * 100) / 100;

  const validation = validateBudgetPlan({ income, fixedTotal, categories });

  const updateCategoriesWithAmounts = (nextCats) => {
    setCategories(allocateCategoriesFromPercentages(income, nextCats));
    if (formError) setFormError('');
  };

  const handlePctChange = (id, raw) => {
    const cleaned = String(raw).trim();
    if (cleaned === '') {
      updateCategoriesWithAmounts(
        categories.map((c) => (c.id === id ? { ...c, pct: 0 } : c)),
      );
      return;
    }
    const num = Number(cleaned);
    if (!Number.isFinite(num) || num < 0 || num > 100) return;
    updateCategoriesWithAmounts(
      categories.map((c) => (c.id === id ? { ...c, pct: num } : c)),
    );
  };

  const handleDeleteCategory = (id) => {
    if (categories.length <= 1) {
      setFormError('Keep at least one category in your budget.');
      return;
    }
    updateCategoriesWithAmounts(categories.filter((c) => c.id !== id));
  };

  const handleAddCategory = () => {
    if (!newCatName.trim()) {
      setFormError('Enter a name for the new category.');
      return;
    }
    const pctNum = Number(newCatPct);
    if (!Number.isFinite(pctNum) || pctNum <= 0 || pctNum > 100) {
      setFormError('Enter a percentage between 1 and 100.');
      return;
    }

    updateCategoriesWithAmounts([
      ...categories,
      {
        id: `custom-${Date.now()}`,
        name: newCatName.trim(),
        pct: pctNum,
        amount: 0,
      },
    ]);
    setNewCatName('');
    setNewCatPct('5');
    setShowAddForm(false);
    setFormError('');
  };

  const handleResetToSuggested = () => {
    const base = suggestedPlan?.categories || [];
    setCategories(
      allocateCategoriesFromPercentages(
        income,
        base.map((c) => ({ id: c.id, name: c.name, pct: c.pct, amount: c.amount })),
      ),
    );
    setFormError('');
  };

  const handleRebalance = () => {
    if (totalPct <= 0) {
      handleResetToSuggested();
      return;
    }
    const factor = 100 / totalPct;
    let running = 0;
    const scaled = categories.map((c, idx) => {
      if (idx === categories.length - 1) {
        return { ...c, pct: Number(Math.max(0, 100 - running).toFixed(1)) };
      }
      const nextPct = Number((c.pct * factor).toFixed(1));
      running += nextPct;
      return { ...c, pct: nextPct };
    });
    updateCategoriesWithAmounts(scaled);
  };

  const handleSave = () => {
    if (!validation.isValid) {
      setFormError(validation.error);
      return;
    }
    onSaveRule({
      ruleName: ruleName.trim() || 'My Monthly Plan',
      income,
      fixedTotal,
      categories,
      totalPct,
    });
  };

  return (
    <div className="plan-page">
      <PageHeader onBack={onBack} backLabel="Cancel" />

      <main className="plan-main">
        <div className="plan-card">
          <div className="plan-header">
            <h1 className="plan-title">Customize your plan</h1>
            <p className="plan-subtitle">
              Adjust category percentages for your {formatINR(income)} monthly income.
            </p>
          </div>

          <FormField
            id="plan-rule-name"
            label="Plan name"
            value={ruleName}
            onChange={(e) => setRuleName(e.target.value)}
            placeholder="My Monthly Plan"
          />

          <div className="plan-summary-grid">
            <div className="plan-stat">
              <span className="plan-stat-label">Allocated ({totalPct}%)</span>
              <span className="plan-stat-value">{formatINR(totalAllocated)}</span>
            </div>
            <div className="plan-stat">
              <span className="plan-stat-label">
                {unallocated < 0 ? 'Over-allocated' : 'Unallocated'}
              </span>
              <span className="plan-stat-value">{formatINR(Math.abs(unallocated))}</span>
            </div>
            <div className="plan-stat">
              <span className="plan-stat-label">Minimum Needs (fixed)</span>
              <span className="plan-stat-value">{formatINR(fixedTotal)}</span>
            </div>
          </div>

          <div className="customize-toolbar">
            <div className="customize-tools">
              <Button variant="secondary" size="sm" onClick={handleResetToSuggested}>
                <RotateCcw size={14} aria-hidden="true" />
                <span>Reset to suggested</span>
              </Button>
              {totalPct !== 100 && (
                <Button variant="secondary" size="sm" onClick={handleRebalance}>
                  Rebalance to 100%
                </Button>
              )}
            </div>
          </div>

          {(formError || !validation.isValid) && (
            <div className="plan-alert error" role="alert">
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{formError || validation.error}</span>
            </div>
          )}

          <div className="plan-category-list">
            {categories.map((cat) => (
              <div key={cat.id} className="customize-row">
                <div className="customize-row-top">
                  <div className="plan-category-left">
                    <span
                      className={`plan-dot ${SEGMENT_CLASS[cat.id] || 'seg-custom'}`}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="plan-category-name">{cat.name}</div>
                      {cat.id === 'needs' && fixedTotal > 0 && (
                        <div className="plan-category-sub">
                          Must cover at least {formatINR(fixedTotal)} in fixed expenses
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="plan-category-right">
                    <span className="plan-category-amount">{formatINR(cat.amount)}</span>
                    <button
                      type="button"
                      className="customize-icon-btn danger"
                      onClick={() => handleDeleteCategory(cat.id)}
                      aria-label={`Remove ${cat.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="customize-controls">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    className="customize-slider"
                    aria-label={`${cat.name} percentage slider`}
                    value={cat.pct}
                    onChange={(e) => handlePctChange(cat.id, e.target.value)}
                  />
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    className="customize-pct-input"
                    aria-label={`${cat.name} percentage`}
                    value={cat.pct}
                    onChange={(e) => handlePctChange(cat.id, e.target.value)}
                  />
                  <span className="plan-category-pct">%</span>
                </div>
              </div>
            ))}
          </div>

          {showAddForm ? (
            <div className="customize-add-panel">
              <FormField
                id="custom-cat-name"
                label="Category name"
                placeholder="e.g. Travel Fund"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
              />
              <FormField
                id="custom-cat-pct"
                label="Percentage (%)"
                type="number"
                min="1"
                max="100"
                value={newCatPct}
                onChange={(e) => setNewCatPct(e.target.value)}
              />
              <div className="add-expense-actions">
                <Button variant="secondary" size="sm" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" onClick={handleAddCategory}>
                  Add category
                </Button>
              </div>
            </div>
          ) : (
            <Button variant="secondary" onClick={() => setShowAddForm(true)}>
              <Plus size={16} aria-hidden="true" />
              <span>Add category</span>
            </Button>
          )}

          <div className="plan-actions">
            <Button variant="secondary" onClick={onBack}>
              Cancel
            </Button>
            <Button
              id="btn-save-custom-rule"
              variant="primary"
              disabled={!validation.isValid}
              onClick={handleSave}
            >
              Save changes
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
