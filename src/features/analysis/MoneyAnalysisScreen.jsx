import React, { useState } from 'react';
import './Analysis.css';
import { 
  ArrowLeft, 
  ArrowRight, 
  SlidersHorizontal, 
  Home, 
  TrendingUp, 
  Shield, 
  ShieldCheck, 
  RotateCw, 
  Lock, 
  CheckCircle2, 
  Wallet, 
  Settings, 
  Calendar,
  Sparkles,
  ExternalLink
} from 'lucide-react';

export default function MoneyAnalysisScreen({ 
  user, 
  savedPlan, 
  onAdjustPlan, 
  onBackToDashboard,
  onOpenSettings 
}) {
  const [activeTab, setActiveTab] = useState('analysis');
  const [actionNotice, setActionNotice] = useState(null);

  const income = savedPlan?.income || 30000;
  const categories = savedPlan?.categories || [];

  const formatNumber = (num) => new Intl.NumberFormat('en-IN').format(num);

  const needsCat = categories.find((c) => c.id === 'needs') || { amount: Math.round(income * 0.5), pct: 50 };
  const savingsCat = categories.find((c) => c.id === 'savings') || { amount: Math.round(income * 0.2), pct: 20 };
  const emergencyCat = categories.find((c) => c.id === 'emergency') || { amount: Math.round(income * 0.1), pct: 10 };
  const wantsCat = categories.find((c) => c.id === 'wants') || { amount: Math.round(income * 0.15), pct: 15 };
  const flexCat = categories.find((c) => c.id === 'flex') || { amount: Math.round(income * 0.05), pct: 5 };

  const flexiblePct = wantsCat.pct + flexCat.pct;

  const handleInspectSubscriptions = () => {
    setActionNotice({
      title: 'Review Non-Essential Tags',
      message: 'Inspected subscriptions: Fixed digital memberships account for ₹1,000. You have healthy breathing room in your discretionary pool.',
    });
  };

  const handleSalaryDayRule = () => {
    setActionNotice({
      title: 'Salary-Day Transfer Configured',
      message: `Set rule: Auto-divert ₹${formatNumber(savingsCat.amount)} (20%) directly into savings on the 1st of every month to pay yourself first!`,
    });
  };

  const handleReminderTrigger = () => {
    setActionNotice({
      title: 'Life Event Reminder Armed',
      message: 'We will prompt you to recalculate your 50/30/20 splits if you receive a salary increment or change living rent.',
    });
  };

  return (
    <div className="analysis-page-wrapper">
      {/* Topbar */}
      <header className="analysis-topbar">
        <div className="analysis-topbar-inner">
          <div className="analysis-nav-left">
            <button 
              type="button" 
              className="btn-icon-back" 
              onClick={onBackToDashboard}
              aria-label="Back to dashboard"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="brand-badge-group">
              <div className="brand-logo-icon" style={{ width: '34px', height: '34px', fontSize: '18px' }}>
                <span>₹</span>
              </div>
              <div className="analysis-title-group">
                <span className="analysis-main-title">Money Analysis</span>
                <span className="analysis-sub-title">Based on your active plan & income</span>
              </div>
            </div>
          </div>

          <button 
            type="button" 
            className="btn-dash-icon" 
            title="Adjust Rule"
            onClick={onAdjustPlan}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>
      </header>

      {/* Main Full-Size 2-Column Container */}
      <main className="analysis-main-container">
        <div className="analysis-content-grid">
          
          {/* Left Column: Monthly Inflow Card, Allocation Metrics & CTAs */}
          <div className="analysis-left-col">
            
            {/* Monthly Inflow Card */}
            <div className="inflow-summary-card">
              <div className="inflow-top-row">
                <span className="inflow-tag-label">MONTHLY INFLOW</span>
                <div className="balanced-plan-badge">
                  <ShieldCheck size={14} />
                  <span>Balanced Plan</span>
                </div>
              </div>

              <div className="inflow-big-amount">₹{formatNumber(income)}</div>

              {/* Segmented Progress Bar */}
              <div className="segmented-flow-bar" style={{ height: '10px' }}>
                <div className="bar-segment seg-needs" style={{ width: `${needsCat.pct}%` }}></div>
                <div className="bar-segment seg-savings" style={{ width: `${savingsCat.pct}%` }}></div>
                <div className="bar-segment seg-emergency" style={{ width: `${emergencyCat.pct}%` }}></div>
                <div className="bar-segment seg-wants" style={{ width: `${flexiblePct}%` }}></div>
              </div>

              {/* Legend */}
              <div className="segmented-legend-row" style={{ color: '#e0e7ff' }}>
                <span className="legend-item"><span className="legend-dot" style={{ background: '#bfdbfe' }}></span> {needsCat.pct}% Fixed</span>
                <span className="legend-item"><span className="legend-dot" style={{ background: '#34d399' }}></span> {savingsCat.pct}% Savings</span>
                <span className="legend-item"><span className="legend-dot" style={{ background: '#c084fc' }}></span> {emergencyCat.pct}% Emergency</span>
                <span className="legend-item"><span className="legend-dot" style={{ background: '#fde047' }}></span> {flexiblePct}% Flex</span>
              </div>
            </div>

            {/* 3 Active Pillars Metrics Card */}
            <div className="allocation-metrics-card">
              <div className="metrics-header-row">
                <h2 className="metrics-section-title">Allocation Metrics</h2>
                <span className="metrics-active-tag">3 active pillars</span>
              </div>

              {/* Pillar 1: Fixed Costs */}
              <div className="metric-pillar-tile">
                <div className="pillar-top-row">
                  <div className="pillar-icon-name-group">
                    <div className="pillar-icon-box alloc-icon-wrap theme-blue">
                      <Home size={18} strokeWidth={2.2} />
                    </div>
                    <div>
                      <div className="pillar-title">Fixed Costs</div>
                      <div className="pillar-amount-sub">₹{formatNumber(needsCat.amount)} total commitments</div>
                    </div>
                  </div>
                  <span className="pillar-pct-badge">{needsCat.pct}% of income</span>
                </div>
                <div className="pillar-explanation-box">
                  Your fixed costs take a significant part of your monthly income. Keeping overhead predictable protects your future savings.
                </div>
              </div>

              {/* Pillar 2: Planned Savings */}
              <div className="metric-pillar-tile">
                <div className="pillar-top-row">
                  <div className="pillar-icon-name-group">
                    <div className="pillar-icon-box alloc-icon-wrap theme-emerald">
                      <TrendingUp size={18} strokeWidth={2.2} />
                    </div>
                    <div>
                      <div className="pillar-title">Planned Savings</div>
                      <div className="pillar-amount-sub">₹{formatNumber(savingsCat.amount)} / month</div>
                    </div>
                  </div>
                  <span className="pillar-pct-badge">{savingsCat.pct}% of income</span>
                </div>
                <div className="pillar-explanation-box">
                  You are setting aside {savingsCat.pct}% of your income for long-term savings, compound growth, and index funds.
                </div>
              </div>

              {/* Pillar 3: Emergency Fund */}
              <div className="metric-pillar-tile">
                <div className="pillar-top-row">
                  <div className="pillar-icon-name-group">
                    <div className="pillar-icon-box alloc-icon-wrap theme-purple">
                      <Shield size={18} strokeWidth={2.2} />
                    </div>
                    <div>
                      <div className="pillar-title">Emergency Fund</div>
                      <div className="pillar-amount-sub">₹{formatNumber(emergencyCat.amount)} planned</div>
                    </div>
                  </div>
                  <span className="pillar-pct-badge">{emergencyCat.pct}% allocation</span>
                </div>
                <div className="pillar-explanation-box">
                  You have a dedicated monthly allocation to build a solid 1-month safety buffer for unexpected medical or personal costs.
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="analysis-actions-row">
              <button
                type="button"
                className="btn-analysis-primary"
                onClick={onAdjustPlan}
              >
                <Calendar size={18} />
                <span>Adjust Plan Allocations</span>
              </button>

              <button
                type="button"
                className="btn-analysis-secondary"
                onClick={onBackToDashboard}
              >
                Back to Dashboard
              </button>
            </div>

          </div>

          {/* Right Column: Tailored Planning Suggestions */}
          <div className="analysis-right-col">
            <div className="suggestions-card">
              <div className="suggestions-header">
                <div className="zero-stress-pill" style={{ width: 'fit-content', marginBottom: '4px' }}>
                  <Sparkles size={13} color="#2563eb" />
                  <span>ACTIONABLE GUIDANCE</span>
                </div>
                <h2 className="suggestions-title-row">
                  <span>Tailored Planning Suggestions</span>
                </h2>
                <p className="suggestions-subtitle">
                  Actionable insights calibrated around your spending personality and commitments.
                </p>
              </div>

              {/* Suggestion 1 */}
              <div className="suggestion-item-card">
                <div className="suggestion-top-row">
                  <div className="suggestion-title-group">
                    <SlidersHorizontal size={18} color="#2563eb" />
                    <span className="suggestion-title">Review flexible spending</span>
                  </div>
                  <span className="priority-tag-pill">PRIORITY 01</span>
                </div>
                <p className="suggestion-body-text">
                  Your fixed costs already take a large part of your income. <strong>You may want to</strong> review non-essential subscriptions or flexible spending to ensure adequate headroom.
                </p>
                <span 
                  className="suggestion-action-link"
                  onClick={handleInspectSubscriptions}
                >
                  <span>Inspect non-essential tags</span>
                  <ArrowRight size={14} />
                </span>
              </div>

              {/* Suggestion 2 */}
              <div className="suggestion-item-card">
                <div className="suggestion-top-row">
                  <div className="suggestion-title-group">
                    <Lock size={18} color="#2563eb" />
                    <span className="suggestion-title">Protect your savings first</span>
                  </div>
                  <span className="priority-tag-pill">PRIORITY 02</span>
                </div>
                <p className="suggestion-body-text">
                  <strong>Your plan suggests</strong> trying to treat your planned ₹{formatNumber(savingsCat.amount)} savings amount as a non-negotiable monthly transfer on salary day rather than whatever is left at the end of the month.
                </p>
                <span 
                  className="suggestion-action-link"
                  onClick={handleSalaryDayRule}
                >
                  <span>Set up salary day recurring rule</span>
                  <ArrowRight size={14} />
                </span>
              </div>

              {/* Suggestion 3 */}
              <div className="suggestion-item-card">
                <div className="suggestion-top-row">
                  <div className="suggestion-title-group">
                    <RotateCw size={18} color="#2563eb" />
                    <span className="suggestion-title">Review when your costs change</span>
                  </div>
                  <span className="priority-tag-pill">PRIORITY 03</span>
                </div>
                <p className="suggestion-body-text">
                  <strong>One option is</strong> to re-run your plan whenever your salary, rent, or EMI payments change to keep your monthly allocation balanced and debt-proof.
                </p>
                <span 
                  className="suggestion-action-link"
                  onClick={handleReminderTrigger}
                >
                  <span>Set reminder trigger</span>
                  <ArrowRight size={14} />
                </span>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Floating Bottom Tab Bar for Mobile Navigation */}
      <nav className="bottom-tab-bar" aria-label="Mobile Navigation">
        <div className="tab-nav-item" onClick={onBackToDashboard}>
          <Home size={20} />
          <span>Home</span>
        </div>

        <div className="tab-nav-item active">
          <TrendingUp size={20} />
          <span>Analysis</span>
        </div>

        <div className="tab-nav-item" onClick={onAdjustPlan}>
          <Wallet size={20} />
          <span>Plan</span>
        </div>

        <div className="tab-nav-item" onClick={onOpenSettings}>
          <Settings size={20} />
          <span>Settings</span>
        </div>
      </nav>

      {/* Actionable Feedback Toast */}
      {actionNotice && (
        <div style={{
          position: 'fixed',
          bottom: '80px',
          right: '24px',
          maxWidth: '400px',
          backgroundColor: '#ffffff',
          color: '#0f172a',
          padding: '18px 20px',
          borderRadius: '20px',
          border: '1px solid #bfdbfe',
          boxShadow: '0 20px 40px rgba(37, 99, 235, 0.16)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          zIndex: 999,
          animation: 'slideUp 0.25s ease-out',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} color="#059669" />
            <strong style={{ fontSize: '14.5px' }}>{actionNotice.title}</strong>
          </div>
          <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.45' }}>
            {actionNotice.message}
          </p>
          <button
            type="button"
            onClick={() => setActionNotice(null)}
            style={{
              alignSelf: 'flex-end',
              padding: '6px 14px',
              borderRadius: '9999px',
              backgroundColor: '#2563eb',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              border: 'none',
              marginTop: '4px'
            }}
          >
            Acknowledge
          </button>
        </div>
      )}
    </div>
  );
}
