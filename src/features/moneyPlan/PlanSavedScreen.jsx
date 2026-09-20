import React from 'react';
import './MoneyPlan.css';
import { 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  Home, 
  TrendingUp, 
  Shield, 
  ShoppingBag, 
  Calendar, 
  Sliders,
  Sparkles,
  Lock
} from 'lucide-react';

export default function PlanSavedScreen({ 
  savedPlan, 
  onGoToDashboard, 
  onReviewRule 
}) {
  const ruleName = savedPlan?.ruleName || 'My Balanced Rule';
  const income = savedPlan?.income || 30000;
  const categories = savedPlan?.categories || [];

  const formatNumber = (num) => new Intl.NumberFormat('en-IN').format(num);

  // Extract bucket metrics
  const needsCat = categories.find((c) => c.id === 'needs') || { amount: Math.round(income * 0.5), pct: 50 };
  const savingsCat = categories.find((c) => c.id === 'savings') || { amount: Math.round(income * 0.2), pct: 20 };
  const emergencyCat = categories.find((c) => c.id === 'emergency') || { amount: Math.round(income * 0.1), pct: 10 };
  const wantsCat = categories.find((c) => c.id === 'wants') || { amount: Math.round(income * 0.15), pct: 15 };
  const flexCat = categories.find((c) => c.id === 'flex') || { amount: Math.round(income * 0.05), pct: 5 };

  const flexibleSpendingAmount = wantsCat.amount + flexCat.amount;
  const flexibleSpendingPct = wantsCat.pct + flexCat.pct;

  return (
    <div className="plan-page-wrapper">
      {/* Topbar */}
      <header className="plan-topbar">
        <div className="plan-topbar-inner">
          <div className="brand-badge-group">
            <div className="brand-logo-icon" style={{ width: '34px', height: '34px', fontSize: '18px' }}>
              <span>₹</span>
            </div>
            <span className="onboarding-screen-title">SmartMoney</span>
          </div>

          <div className="encrypted-badge">
            <ShieldCheck size={14} className="encrypted-icon" />
            <span>PLAN ACTIVATED</span>
          </div>
        </div>
      </header>

      {/* Main Full-Width Responsive Container */}
      <main className="plan-main-container">
        <div className="plan-card-container">
          
          <div className="plan-split-layout">
            
            {/* Left Column: Success Icon, Heading, Active Rule Card & CTAs */}
            <div className="plan-info-col" style={{ alignItems: 'flex-start' }}>
              
              <div className="saved-success-icon-box">
                <Check size={42} strokeWidth={3} />
              </div>

              <div className="plan-heading-group">
                <h1 className="plan-heading">Your plan is ready</h1>
                <p className="plan-subheading">
                  Your monthly money plan has been saved and locked in as your active budget guide.
                </p>
              </div>

              {/* Active Money Rule Card */}
              <div className="monthly-allocation-banner" style={{ width: '100%' }}>
                <div className="allocation-top-row">
                  <div>
                    <span className="alloc-banner-label">ACTIVE MONEY RULE</span>
                    <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a' }}>{ruleName}</h2>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="alloc-banner-label">BASELINE</span>
                    <div className="alloc-banner-big-amount" style={{ fontSize: '24px' }}>₹{formatNumber(income)}<span style={{ fontSize: '14px', color: '#64748b' }}>/mo</span></div>
                  </div>
                </div>

                {/* Segmented Flow Bar */}
                <div className="segmented-flow-bar" style={{ height: '10px' }}>
                  <div className="bar-segment seg-needs" style={{ width: `${needsCat.pct}%` }}></div>
                  <div className="bar-segment seg-savings" style={{ width: `${savingsCat.pct}%` }}></div>
                  <div className="bar-segment seg-wants" style={{ width: `${wantsCat.pct}%` }}></div>
                  <div className="bar-segment seg-emergency" style={{ width: `${emergencyCat.pct}%` }}></div>
                  <div className="bar-segment seg-flex" style={{ width: `${flexCat.pct}%` }}></div>
                </div>

                {/* Legend */}
                <div className="segmented-legend-row">
                  <span className="legend-item"><span className="legend-dot" style={{ background: '#2563eb' }}></span> Needs {needsCat.pct}%</span>
                  <span className="legend-item"><span className="legend-dot" style={{ background: '#10b981' }}></span> Savings {savingsCat.pct}%</span>
                  <span className="legend-item"><span className="legend-dot" style={{ background: '#8b5cf6' }}></span> Emergency {emergencyCat.pct}%</span>
                  <span className="legend-item"><span className="legend-dot" style={{ background: '#f59e0b' }}></span> Spend {flexibleSpendingPct}%</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="plan-actions-group" style={{ width: '100%' }}>
                <button
                  id="btn-go-to-dashboard"
                  type="button"
                  className="onboarding-action-cta"
                  onClick={onGoToDashboard}
                >
                  <span>Go to Dashboard</span>
                  <ArrowRight size={18} strokeWidth={2.4} />
                </button>

                <button
                  type="button"
                  className="btn-secondary-plan"
                  onClick={onReviewRule}
                >
                  <Sliders size={16} />
                  <span>Review Rule Details</span>
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: '#94a3b8' }}>
                <Lock size={13} />
                <span>Bank-grade 256-bit encryption • RBI Compliant Standards</span>
              </div>
            </div>

            {/* Right Column: 4 Grid Tiles & Benefit Cards */}
            <div className="plan-input-col">
              
              {/* 4 Metric Tiles */}
              <div className="saved-breakdown-grid">
                <div className="saved-metric-tile">
                  <span className="saved-metric-label"><Home size={14} color="#2563eb" /> Fixed & Needs</span>
                  <div className="saved-metric-amount">₹{formatNumber(needsCat.amount)}</div>
                  <span className="saved-metric-pct">{needsCat.pct}% essential total</span>
                </div>

                <div className="saved-metric-tile">
                  <span className="saved-metric-label"><TrendingUp size={14} color="#10b981" /> Monthly Savings</span>
                  <div className="saved-metric-amount">₹{formatNumber(savingsCat.amount)}</div>
                  <span className="saved-metric-pct">{savingsCat.pct}% future wealth</span>
                </div>

                <div className="saved-metric-tile">
                  <span className="saved-metric-label"><Shield size={14} color="#8b5cf6" /> Emergency Cushion</span>
                  <div className="saved-metric-amount">₹{formatNumber(emergencyCat.amount)}</div>
                  <span className="saved-metric-pct">{emergencyCat.pct}% liquid reserve</span>
                </div>

                <div className="saved-metric-tile">
                  <span className="saved-metric-label"><ShoppingBag size={14} color="#f59e0b" /> Flexible Spending</span>
                  <div className="saved-metric-amount">₹{formatNumber(flexibleSpendingAmount)}</div>
                  <span className="saved-metric-pct">{flexibleSpendingPct}% wants & buffer</span>
                </div>
              </div>

              {/* Benefit Cards */}
              <div className="saved-benefit-row">
                <div className="saved-benefit-icon">
                  <Calendar size={18} />
                </div>
                <div>
                  <div className="saved-benefit-title">Auto-balanced for this month</div>
                  <div className="saved-benefit-desc">
                    Your allocations anchor your monthly financial health dashboard and incoming daily expenditures.
                  </div>
                </div>
              </div>

              <div className="saved-benefit-row">
                <div className="saved-benefit-icon">
                  <Sliders size={18} />
                </div>
                <div>
                  <div className="saved-benefit-title">Always flexible & adaptable</div>
                  <div className="saved-benefit-desc">
                    You can rebalance percentages or adjust your baseline numbers anytime as your life or salary changes.
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
