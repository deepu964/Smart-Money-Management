import React, { useState } from 'react';
import './Onboarding.css';
import { 
  ArrowLeft, 
  ArrowRight, 
  Lightbulb, 
  TrendingUp, 
  Wallet,
  ShieldCheck,
  Calendar,
  Sparkles,
  CheckCircle
} from 'lucide-react';

export default function IncomeSetupScreen({ 
  initialIncome = 30000, 
  initialFrequency = 'Monthly',
  user,
  onContinue, 
  onBack 
}) {
  const [income, setIncome] = useState(initialIncome);
  const [payFrequency, setPayFrequency] = useState(initialFrequency);

  // Daily spending allowance calculation & annual projection
  const dailyAllowance = Math.round(income / 30);
  const annualIncome = income * 12;

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };

  const handleIncomeChange = (e) => {
    const rawVal = e.target.value.replace(/[^0-9]/g, '');
    const num = parseInt(rawVal, 10);
    setIncome(isNaN(num) ? 0 : num);
  };

  const adjustIncome = (delta) => {
    setIncome((prev) => Math.max(0, prev + delta));
  };

  const handleNext = () => {
    if (income <= 0) {
      alert('Please enter a valid monthly take-home income.');
      return;
    }
    onContinue({ income, payFrequency });
  };

  return (
    <div className="onboarding-page-wrapper">
      {/* Topbar */}
      <header className="onboarding-topbar">
        <div className="site-container onboarding-topbar-inner">
          <div className="onboarding-nav-left">
            <button 
              type="button" 
              className="btn-icon-back" 
              onClick={onBack}
              aria-label="Go back"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="brand-badge-group">
              <div className="brand-logo-icon" style={{ width: '34px', height: '34px', fontSize: '18px' }}>
                <span>₹</span>
              </div>
              <span className="onboarding-screen-title">Income Setup</span>
            </div>
          </div>

          <div className="onboarding-user-avatar" title={user?.name || 'User'}>
            {(user?.name ? user.name.charAt(0).toUpperCase() : 'D')}
          </div>
        </div>
      </header>

      {/* Main Full-Size Responsive Container */}
      <main className="onboarding-main-container">
        <div className="onboarding-card-container">
          
          {/* Stepper Header spanning top */}
          <div className="stepper-header-row">
            <div className="stepper-text-row">
              <span className="stepper-label">ONBOARDING SETUP</span>
              <span className="stepper-progress-text">Step 1 of 3 (33% Completed)</span>
            </div>
            <div className="stepper-progress-track">
              <div className="stepper-progress-fill" style={{ width: '33.3%' }}></div>
            </div>
          </div>

          {/* 2-Column Responsive Split Layout */}
          <div className="onboarding-split-layout">
            
            {/* Left Column: Context, Insights & Guidance */}
            <div className="onboarding-info-col">
              <div className="onboarding-heading-group">
                <div className="zero-stress-pill" style={{ width: 'fit-content', marginBottom: '4px' }}>
                  <Sparkles size={13} color="#2563eb" />
                  <span>STEP 1: INCOME BLUEPRINT</span>
                </div>
                <h1 className="onboarding-heading">How much do you earn?</h1>
                <p className="onboarding-subheading">
                  Use your usual monthly take-home salary. This forms the baseline for your entire 50/30/20 money plan. You can adjust this anytime later.
                </p>
              </div>

              {/* Smart Recommendation Card */}
              <div className="smart-recommendation-card">
                <div className="smart-rec-top">
                  <div className="smart-rec-icon">
                    <Lightbulb size={20} />
                  </div>
                  <div>
                    <div className="smart-rec-title">Smart Recommendation</div>
                    <div className="smart-rec-desc">
                      Entering your regular take-home salary works best. It gives you realistic daily spending limits and ensures your fixed expenses stay balanced.
                    </div>
                  </div>
                </div>

                <div className="daily-allowance-banner">
                  <div className="daily-allowance-left">
                    <div className="daily-icon-box">
                      <TrendingUp size={18} />
                    </div>
                    <div>
                      <div className="daily-label">Estimated Daily Spending Baseline</div>
                      <div className="daily-value">₹ {formatNumber(dailyAllowance)} / day</div>
                    </div>
                  </div>

                  {/* Sparkline Visual */}
                  <svg width="68" height="28" viewBox="0 0 68 28" fill="none">
                    <path d="M2 24 L28 16 L46 19 L66 4" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="66" cy="4" r="3.5" fill="#2563eb" />
                  </svg>
                </div>

                {/* Annualized Projection */}
                <div className="annual-projection-row">
                  <span className="annual-label"><Calendar size={13} /> Annualized Take-Home:</span>
                  <span className="annual-value">₹ {formatNumber(annualIncome)} / year</span>
                </div>
              </div>

              <div className="trust-indicator-row" style={{ marginTop: 'auto' }}>
                <span className="trust-item"><CheckCircle size={14} color="#10b981" /> 100% Private</span>
                <span className="trust-item"><CheckCircle size={14} color="#10b981" /> Stored on your device</span>
                <span className="trust-item"><CheckCircle size={14} color="#10b981" /> Zero Bank Login Needed</span>
              </div>
            </div>

            {/* Right Column: Interactive Controls */}
            <div className="onboarding-input-col">
              {/* Income Display Card */}
              <div className="income-display-card">
                <div className="income-tag-badge">
                  <Wallet size={13} />
                  <span>PRIMARY TAKE-HOME PAY</span>
                </div>

                <div className="income-amount-input-row">
                  <span className="income-currency-symbol">₹</span>
                  <input
                    id="income-input"
                    type="text"
                    className="income-number-input"
                    value={formatNumber(income)}
                    onChange={handleIncomeChange}
                    inputMode="numeric"
                  />
                </div>

                {/* Quick Adjustment Chips */}
                <div className="income-quick-chips">
                  <button 
                    type="button" 
                    className="btn-quick-chip"
                    onClick={() => adjustIncome(-5000)}
                  >
                    − 5k
                  </button>
                  <button 
                    type="button" 
                    className="btn-quick-chip"
                    onClick={() => adjustIncome(5000)}
                  >
                    + 5k
                  </button>
                  <button 
                    type="button" 
                    className="btn-quick-chip"
                    onClick={() => setIncome(50000)}
                  >
                    ₹50k
                  </button>
                  <button 
                    type="button" 
                    className="btn-quick-chip"
                    onClick={() => setIncome(75000)}
                  >
                    ₹75k
                  </button>
                </div>
              </div>

              {/* Pay Frequency */}
              <div className="frequency-section">
                <span className="frequency-label">PAY FREQUENCY</span>
                <div className="frequency-segmented-control">
                  {['Monthly', 'Bi-weekly', 'Weekly'].map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      className={`freq-btn ${payFrequency === freq ? 'active' : ''}`}
                      onClick={() => setPayFrequency(freq)}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </div>

              {/* Continue CTA */}
              <button
                id="btn-income-continue"
                type="button"
                className="onboarding-action-cta"
                onClick={handleNext}
              >
                <span>Continue to Fixed Expenses</span>
                <ArrowRight size={18} strokeWidth={2.4} />
              </button>

              <div className="onboarding-privacy-footer">
                100% private. Your data stays securely stored on your device.
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
