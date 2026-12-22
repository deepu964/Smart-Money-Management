import React from 'react';
import { AlertTriangle, BarChart3, Home, Settings, Sliders, TrendingUp, Wallet } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import { formatINR } from '../../utils/formatCurrency';
import { sumFixedExpenses } from '../../utils/budgetCalculator';
import './Dashboard.css';

const SEGMENT_CLASS = {
  needs: 'seg-needs',
  savings: 'seg-savings',
  wants: 'seg-wants',
  emergency: 'seg-emergency',
  flex: 'seg-flex',
};

export default function HomeDashboardScreen({
  user,
  onboardingData,
  savedPlan,
  onViewAnalysis,
  onAdjustPlan,
  onCreatePlan,
  onRecalculatePlan,
  onOpenSettings,
}) {
  const hasValidPlan = Boolean(savedPlan && savedPlan.income > 0 && savedPlan.categories?.length);

  if (!hasValidPlan) {
    return (
      <div className="dash-page">
        <PageHeader
          user={user}
          rightContent={
            <Button variant="ghost" size="sm" onClick={onOpenSettings} aria-label="Settings">
              <Settings size={18} />
            </Button>
          }
        />
        <main className="dash-main">
          <div className="dash-empty">
            <h1 className="dash-title">No saved budget plan yet</h1>
            <p className="dash-subtitle">
              Enter your monthly income and fixed expenses to create your budget.
            </p>
            <Button variant="primary" onClick={onCreatePlan}>
              Create my plan
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const income = savedPlan.income;
  const fixedTotal =
    typeof savedPlan.fixedTotal === 'number'
      ? savedPlan.fixedTotal
      : sumFixedExpenses(onboardingData?.fixedExpenses || []);
  const remainingAfterFixed = Math.max(0, income - fixedTotal);

  const wantsAmt = savedPlan.categories.find((c) => c.id === 'wants')?.amount || 0;
  const dailyWantsTarget = Math.round(wantsAmt / 30);

  return (
    <div className="dash-page">
      <PageHeader
        user={user}
        rightContent={
          <>
            <Button variant="secondary" size="sm" onClick={onAdjustPlan}>
              <Sliders size={15} aria-hidden="true" />
              <span>Edit plan</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={onOpenSettings} aria-label="Settings">
              <Settings size={18} />
            </Button>
          </>
        }
      />

      <main className="dash-main">
        <div className="dash-top-row">
          <div>
            <h1 className="dash-title">Budget overview</h1>
            <p className="dash-subtitle">
              {user?.name ? `${user.name} · ` : ''}Local browser budget ({savedPlan.ruleName})
            </p>
          </div>
          <div className="dash-top-actions">
            <Button id="btn-dash-view-analysis" variant="primary" onClick={onViewAnalysis}>
              <BarChart3 size={16} aria-hidden="true" />
              <span>View analysis</span>
            </Button>
          </div>
        </div>

        {savedPlan.isOutdated && (
          <div className="dash-banner" role="status">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertTriangle size={18} aria-hidden="true" />
              <span>
                Your income or fixed expenses changed since this plan was saved.
              </span>
            </div>
            <Button variant="secondary" size="sm" onClick={onRecalculatePlan}>
              Review updated plan
            </Button>
          </div>
        )}

        <div className="dash-metrics-grid">
          <div className="dash-metric-card">
            <span className="dash-metric-label">Monthly income</span>
            <span className="dash-metric-value">{formatINR(income)}</span>
            <span className="dash-metric-note">Planned monthly baseline</span>
          </div>

          <div className="dash-metric-card">
            <span className="dash-metric-label">Planned fixed expenses</span>
            <span className="dash-metric-value">{formatINR(fixedTotal)}</span>
            <span className="dash-metric-note">Committed in Needs</span>
          </div>

          <div className="dash-metric-card">
            <span className="dash-metric-label">Remaining after fixed</span>
            <span className="dash-metric-value">{formatINR(remainingAfterFixed)}</span>
            <span className="dash-metric-note">Available for goals &amp; wants</span>
          </div>

          <div className="dash-metric-card">
            <span className="dash-metric-label">Planned daily wants budget</span>
            <span className="dash-metric-value">{formatINR(dailyWantsTarget)}</span>
            <span className="dash-metric-note">Wants ÷ 30-day period</span>
          </div>
        </div>

        <section className="dash-plan-card" aria-labelledby="dash-plan-heading">
          <div className="dash-plan-header">
            <h2 id="dash-plan-heading" className="dash-plan-title">
              Saved allocations
            </h2>
            <span className="dash-plan-meta">{savedPlan.ruleName}</span>
          </div>

          <div className="dash-bar" aria-hidden="true">
            {savedPlan.categories.map((cat) => (
              <div
                key={cat.id}
                className={`dash-bar-seg ${SEGMENT_CLASS[cat.id] || 'seg-custom'}`}
                style={{ width: `${cat.pct}%` }}
              />
            ))}
          </div>

          <div className="dash-cat-list">
            {savedPlan.categories.map((cat) => (
              <div key={cat.id} className="dash-cat-row">
                <div className="dash-cat-left">
                  <span
                    className={`dash-cat-dot ${SEGMENT_CLASS[cat.id] || 'seg-custom'}`}
                    aria-hidden="true"
                  />
                  <span className="dash-cat-name">{cat.name}</span>
                </div>
                <div className="dash-cat-right">
                  <span className="dash-cat-pct">{cat.pct}%</span>
                  <span className="dash-cat-amt">{formatINR(cat.amount)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className="dash-bottom-nav" aria-label="Primary navigation">
        <button type="button" className="dash-nav-btn active">
          <Home size={18} />
          <span>Home</span>
        </button>
        <button type="button" className="dash-nav-btn" onClick={onViewAnalysis}>
          <TrendingUp size={18} />
          <span>Analysis</span>
        </button>
        <button type="button" className="dash-nav-btn" onClick={onAdjustPlan}>
          <Wallet size={18} />
          <span>Plan</span>
        </button>
        <button type="button" className="dash-nav-btn" onClick={onOpenSettings}>
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </nav>
    </div>
  );
}
