import React from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import { formatINR } from '../../utils/formatCurrency';
import './MoneyPlan.css';

const SEGMENT_CLASS = {
  needs: 'seg-needs',
  savings: 'seg-savings',
  wants: 'seg-wants',
  emergency: 'seg-emergency',
  flex: 'seg-flex',
};

export default function SuggestedPlanScreen({
  budgetPlan,
  onAcceptPlan,
  onCustomizePlan,
  onBack,
  onEditExpenses,
}) {
  const isValid = Boolean(budgetPlan?.isValid);
  const income = budgetPlan?.income || 0;
  const fixedTotal = budgetPlan?.fixedTotal || 0;
  const remainingAfterFixed = budgetPlan?.remainingAfterFixed || 0;
  const categories = budgetPlan?.categories || [];
  const totalAllocated = categories.reduce((sum, c) => sum + c.amount, 0);

  return (
    <div className="plan-page">
      <PageHeader onBack={onBack} backLabel="Back" />

      <main className="plan-main">
        <div className="plan-card">
          <div className="plan-header">
            <h1 className="plan-title">Your monthly plan</h1>
            <p className="plan-subtitle">Based on your income, expenses and priority.</p>
          </div>

          {!isValid ? (
            <div className="plan-alert error" role="alert">
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>
                Fixed expenses ({formatINR(fixedTotal)}) exceed your monthly income ({formatINR(income)}) by{' '}
                {formatINR(budgetPlan?.shortfall || 0)}. Update your expenses or income before saving.
              </span>
            </div>
          ) : (
            <>
              <div className="plan-summary-grid">
                <div className="plan-stat">
                  <span className="plan-stat-label">Monthly income</span>
                  <span className="plan-stat-value">{formatINR(income)}</span>
                </div>
                <div className="plan-stat">
                  <span className="plan-stat-label">Fixed expenses</span>
                  <span className="plan-stat-value">{formatINR(fixedTotal)}</span>
                  <span className="plan-stat-note">Included in Needs</span>
                </div>
                <div className="plan-stat">
                  <span className="plan-stat-label">Remaining after fixed</span>
                  <span className="plan-stat-value">{formatINR(remainingAfterFixed)}</span>
                </div>
              </div>

              <div className="plan-bar" aria-hidden="true">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className={`plan-bar-seg ${SEGMENT_CLASS[cat.id] || 'seg-custom'}`}
                    style={{ width: `${cat.pct}%` }}
                  />
                ))}
              </div>

              <div className="plan-category-list">
                {categories.map((cat) => {
                  const extraNeeds = cat.id === 'needs' ? Math.max(0, cat.amount - fixedTotal) : 0;
                  return (
                    <div key={cat.id} className="plan-category-row">
                      <div className="plan-category-left">
                        <span
                          className={`plan-dot ${SEGMENT_CLASS[cat.id] || 'seg-custom'}`}
                          aria-hidden="true"
                        />
                        <div>
                          <div className="plan-category-name">{cat.name}</div>
                          {cat.id === 'needs' && (
                            <div className="plan-category-sub">
                              {formatINR(fixedTotal)} fixed expenses + {formatINR(extraNeeds)} other essentials
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="plan-category-right">
                        <span className="plan-category-pct">{cat.pct}%</span>
                        <span className="plan-category-amount">{formatINR(cat.amount)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="plan-total-row">
                <span>Total allocation ({budgetPlan.totalPct}%)</span>
                <span>{formatINR(totalAllocated)}</span>
              </div>
            </>
          )}

          <div className="plan-actions">
            {isValid ? (
              <>
                <Button variant="secondary" onClick={onCustomizePlan}>
                  Customize
                </Button>
                <Button id="btn-accept-suggested-plan" variant="primary" onClick={onAcceptPlan}>
                  <span>Save plan</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </>
            ) : (
              <>
                <Button variant="secondary" onClick={onBack}>
                  Back
                </Button>
                <Button variant="primary" onClick={onEditExpenses}>
                  Edit fixed expenses
                </Button>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
