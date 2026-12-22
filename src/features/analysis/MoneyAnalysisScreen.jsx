import React from 'react';
import { AlertTriangle, Home, Settings, Sliders, TrendingUp, Wallet } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import { formatINR } from '../../utils/formatCurrency';
import { sumFixedExpenses } from '../../utils/budgetCalculator';
import './Analysis.css';

const SEGMENT_CLASS = {
  needs: 'seg-needs',
  savings: 'seg-savings',
  wants: 'seg-wants',
  emergency: 'seg-emergency',
  flex: 'seg-flex',
};

export default function MoneyAnalysisScreen({
  user,
  onboardingData,
  savedPlan,
  onAdjustPlan,
  onCreatePlan,
  onBackToDashboard,
  onOpenSettings,
}) {
  const hasValidPlan = Boolean(savedPlan && savedPlan.income > 0 && savedPlan.categories?.length);

  if (!hasValidPlan) {
    return (
      <div className="analysis-page">
        <PageHeader onBack={onBackToDashboard} backLabel="Back to dashboard" user={user} />
        <main className="analysis-main">
          <div className="analysis-card" style={{ alignItems: 'center', textAlign: 'center' }}>
            <h1 className="analysis-title">Budget analysis</h1>
            <p className="analysis-subtitle">
              Create and save a monthly budget plan to view your planned allocation breakdown.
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
  const fixedRatioPct = income > 0 ? Math.round((fixedTotal / income) * 100) : 0;

  const savingsAmt = savedPlan.categories.find((c) => c.id === 'savings')?.amount || 0;
  const emergencyAmt = savedPlan.categories.find((c) => c.id === 'emergency')?.amount || 0;
  const totalSavingsAndReserve = savingsAmt + emergencyAmt;
  const totalSavingsPct = income > 0 ? Math.round((totalSavingsAndReserve / income) * 100) : 0;

  const isHighFixedRatio = fixedRatioPct > 55;
  const hasShortfall = fixedTotal > income;

  return (
    <div className="analysis-page">
      <PageHeader
        onBack={onBackToDashboard}
        backLabel="Back to dashboard"
        user={user}
        rightContent={
          <Button variant="secondary" size="sm" onClick={onAdjustPlan}>
            <Sliders size={15} aria-hidden="true" />
            <span>Edit plan</span>
          </Button>
        }
      />

      <main className="analysis-main">
        <div className="analysis-header-row">
          <div>
            <h1 className="analysis-title">Budget analysis</h1>
            <p className="analysis-subtitle">
              Planned budget breakdown based on your saved monthly plan ({savedPlan.ruleName}).
            </p>
          </div>
        </div>

        {hasShortfall && (
          <div className="analysis-warning" role="alert">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>
              Your fixed expenses ({formatINR(fixedTotal)}) exceed your monthly income ({formatINR(income)}).
            </span>
          </div>
        )}

        {!hasShortfall && isHighFixedRatio && (
          <div className="analysis-warning" role="status">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>
              Fixed expenses take {fixedRatioPct}% of your monthly income, leaving less room for
              savings and discretionary spending.
            </span>
          </div>
        )}

        <div className="analysis-metrics">
          <div className="analysis-stat">
            <span className="analysis-stat-label">Monthly income</span>
            <span className="analysis-stat-value">{formatINR(income)}</span>
            <span className="analysis-stat-note">Planned baseline</span>
          </div>

          <div className="analysis-stat">
            <span className="analysis-stat-label">Fixed expense ratio</span>
            <span className="analysis-stat-value">{fixedRatioPct}%</span>
            <span className="analysis-stat-note">{formatINR(fixedTotal)} fixed commitments</span>
          </div>

          <div className="analysis-stat">
            <span className="analysis-stat-label">Planned savings &amp; reserve</span>
            <span className="analysis-stat-value">{formatINR(totalSavingsAndReserve)}</span>
            <span className="analysis-stat-note">{totalSavingsPct}% of monthly income</span>
          </div>
        </div>

        <section className="analysis-card" aria-labelledby="analysis-dist-heading">
          <h2 id="analysis-dist-heading" className="analysis-section-title">
            Planned budget distribution
          </h2>

          <div className="analysis-dist-list">
            {savedPlan.categories.map((cat) => (
              <div key={cat.id} className="analysis-dist-item">
                <div className="analysis-dist-top">
                  <span className="analysis-dist-name">{cat.name}</span>
                  <span className="analysis-dist-val">
                    <strong>{formatINR(cat.amount)}</strong> ({cat.pct}%)
                  </span>
                </div>
                <div className="analysis-track" aria-hidden="true">
                  <div
                    className={`analysis-fill ${SEGMENT_CLASS[cat.id] || 'seg-custom'}`}
                    style={{ width: `${Math.min(100, Math.max(0, cat.pct))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="analysis-actions">
          <Button variant="primary" onClick={onAdjustPlan}>
            Adjust plan
          </Button>
          <Button variant="secondary" onClick={onBackToDashboard}>
            Back to dashboard
          </Button>
        </div>
      </main>

      <nav className="dash-bottom-nav" aria-label="Primary navigation">
        <button type="button" className="dash-nav-btn" onClick={onBackToDashboard}>
          <Home size={18} />
          <span>Home</span>
        </button>
        <button type="button" className="dash-nav-btn active">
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
