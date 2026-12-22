import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import { formatINR } from '../../utils/formatCurrency';
import './MoneyPlan.css';

export default function PlanSavedScreen({
  savedPlan,
  storageSaved = true,
  onGoToDashboard,
  onReviewRule,
}) {
  const ruleName = savedPlan?.ruleName || 'My Monthly Plan';
  const income = savedPlan?.income || 0;
  const categories = savedPlan?.categories || [];

  return (
    <div className="plan-page">
      <PageHeader />

      <main className="plan-main">
        <div className="plan-card">
          <div className="saved-badge" aria-hidden="true">
            <Check size={24} strokeWidth={2.5} />
          </div>

          <div className="plan-header">
            <h1 className="plan-title">Your plan is saved</h1>
            <p className="plan-subtitle">Your monthly budget is ready.</p>
          </div>

          {!storageSaved && (
            <div className="plan-alert warning" role="status">
              <span>
                Browser storage is unavailable. This plan is active for your current session, but
                may not persist after refreshing.
              </span>
            </div>
          )}

          <div className="plan-summary-grid">
            <div className="plan-stat">
              <span className="plan-stat-label">Plan name</span>
              <span className="plan-stat-value" style={{ fontSize: '17px' }}>
                {ruleName}
              </span>
            </div>
            <div className="plan-stat">
              <span className="plan-stat-label">Monthly income</span>
              <span className="plan-stat-value">{formatINR(income)}</span>
            </div>
            <div className="plan-stat">
              <span className="plan-stat-label">Categories</span>
              <span className="plan-stat-value">{categories.length}</span>
            </div>
          </div>

          <div className="plan-category-list">
            {categories.map((cat) => (
              <div key={cat.id} className="plan-category-row">
                <span className="plan-category-name">{cat.name}</span>
                <div className="plan-category-right">
                  <span className="plan-category-pct">{cat.pct}%</span>
                  <span className="plan-category-amount">{formatINR(cat.amount)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="plan-actions">
            <Button variant="secondary" onClick={onReviewRule}>
              Adjust plan
            </Button>
            <Button id="btn-go-to-dashboard" variant="primary" onClick={onGoToDashboard}>
              <span>Go to dashboard</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
