import React from 'react';
import './MoneyPlan.css';
import { 
  ArrowLeft, 
  ArrowRight, 
  Sliders, 
  ShieldCheck, 
  Home, 
  TrendingUp, 
  Coffee, 
  Shield, 
  MoreHorizontal, 
  Sparkles,
  Zap,
  CheckCircle2
} from 'lucide-react';

export default function SuggestedPlanScreen({ 
  onboardingData, 
  onAcceptPlan, 
  onCustomizePlan, 
  onBack 
}) {
  const income = onboardingData?.monthlyIncome || 30000;
  const fixedCosts = onboardingData?.fixedExpenses?.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0) || 16000;
  const priority = onboardingData?.financialPriority || 'emergency';

  const formatNumber = (num) => new Intl.NumberFormat('en-IN').format(num);

  // Suggested 50/30/20 baseline allocation
  const allocations = [
    {
      id: 'emergency',
      title: 'Emergency Fund',
      sub: 'Safety Cushion Priority',
      desc: 'Accelerated safety buffer as requested in your priority. Reach 1-month runway quickly.',
      pct: 10,
      amount: Math.round(income * 0.1),
      isPriority: true,
      badge: 'Priority Target',
      icon: Shield,
      theme: 'theme-purple'
    },
    {
      id: 'needs',
      title: 'Needs & Essentials',
      sub: 'Mandatory Living Overhead',
      desc: `Covers ₹${formatNumber(fixedCosts)} fixed costs plus essential groceries & bills.`,
      pct: 50,
      amount: Math.round(income * 0.5),
      isPriority: false,
      badge: null,
      icon: Home,
      theme: 'theme-blue'
    },
    {
      id: 'savings',
      title: 'Savings & Wealth',
      sub: 'Future Compounding',
      desc: 'Long-term compounding & index fund reserve for sustained wealth creation.',
      pct: 20,
      amount: Math.round(income * 0.2),
      isPriority: false,
      badge: null,
      icon: TrendingUp,
      theme: 'theme-emerald'
    },
    {
      id: 'wants',
      title: 'Wants & Leisure',
      sub: 'Lifestyle Spending',
      desc: 'Dining out, entertainment, and guilt-free personal spending to stay balanced.',
      pct: 15,
      amount: Math.round(income * 0.15),
      isPriority: false,
      badge: null,
      icon: Coffee,
      theme: 'theme-amber'
    },
    {
      id: 'flex',
      title: 'Other & Buffer',
      sub: 'Spontaneous Flexibility',
      desc: 'Spontaneous daily incidentals & rollover cushion for untracked expenses.',
      pct: 5,
      amount: Math.round(income * 0.05),
      isPriority: false,
      badge: null,
      icon: MoreHorizontal,
      theme: 'theme-cyan'
    },
  ];

  return (
    <div className="plan-page-wrapper">
      {/* Topbar */}
      <header className="plan-topbar">
        <div className="plan-topbar-inner">
          <div className="plan-nav-left">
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
              <span className="onboarding-screen-title">Suggested Money Plan</span>
            </div>
          </div>

          <div className="encrypted-badge">
            <Sparkles size={14} className="encrypted-icon" />
            <span>AI Tailored</span>
          </div>
        </div>
      </header>

      {/* Main Full-Width Responsive Container */}
      <main className="plan-main-container">
        <div className="plan-card-container">
          
          <div className="plan-split-layout">
            
            {/* Left Column: Heading, Monthly Allocation Card & Guidance */}
            <div className="plan-info-col">
              <div className="plan-heading-group">
                <div className="zero-stress-pill" style={{ width: 'fit-content', marginBottom: '4px' }}>
                  <Sparkles size={13} color="#2563eb" />
                  <span>PERSONALIZED BLUEPRINT</span>
                </div>
                <h1 className="plan-heading">Here's your plan</h1>
                <p className="plan-subheading">
                  Based on your ₹{formatNumber(income)} monthly income, ₹{formatNumber(fixedCosts)} fixed costs, and priority to {priority === 'emergency' ? 'build an emergency fund' : priority}.
                </p>
              </div>

              {/* Monthly Allocation Banner */}
              <div className="monthly-allocation-banner">
                <div className="allocation-top-row">
                  <div>
                    <span className="alloc-banner-label">MONTHLY ALLOCATION</span>
                    <div className="alloc-banner-big-amount">₹{formatNumber(income)}</div>
                  </div>
                  <span className="assigned-badge">100% Assigned</span>
                </div>

                {/* Segmented Flow Bar */}
                <div className="segmented-flow-bar" style={{ height: '11px' }}>
                  <div className="bar-segment seg-needs" style={{ width: '50%' }} title="Needs: 50%"></div>
                  <div className="bar-segment seg-savings" style={{ width: '20%' }} title="Savings: 20%"></div>
                  <div className="bar-segment seg-wants" style={{ width: '15%' }} title="Wants: 15%"></div>
                  <div className="bar-segment seg-emergency" style={{ width: '10%' }} title="Emergency: 10%"></div>
                  <div className="bar-segment seg-flex" style={{ width: '5%' }} title="Buffer: 5%"></div>
                </div>

                {/* Legend */}
                <div className="segmented-legend-row">
                  <span className="legend-item"><span className="legend-dot" style={{ background: '#2563eb' }}></span> Needs 50%</span>
                  <span className="legend-item"><span className="legend-dot" style={{ background: '#10b981' }}></span> Savings 20%</span>
                  <span className="legend-item"><span className="legend-dot" style={{ background: '#f59e0b' }}></span> Wants 15%</span>
                  <span className="legend-item"><span className="legend-dot" style={{ background: '#8b5cf6' }}></span> Emergency 10%</span>
                  <span className="legend-item"><span className="legend-dot" style={{ background: '#06b6d4' }}></span> Buffer 5%</span>
                </div>
              </div>

              {/* Advisory Callout: Starting Point */}
              <div className="starting-point-banner">
                <Zap size={22} color="#2563eb" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>This is a starting point, not a cage.</strong>
                  You are never locked into this rule. You can edit any percentage, change category amounts, or customize your own framework anytime.
                </div>
              </div>

              {/* Explicit Edit & Change Prompt */}
              <div style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '12.5px',
                color: '#475569'
              }}>
                <Sliders size={16} color="#2563eb" style={{ flexShrink: 0 }} />
                <span>
                  Want different percentages or categories? Click <strong>Adjust My Plan</strong> below to change or rebalance.
                </span>
              </div>

              {/* CTAs in Left Column on Desktop / bottom on mobile */}
              <div className="plan-actions-group">
                <button
                  id="btn-plan-looks-good"
                  type="button"
                  className="onboarding-action-cta"
                  onClick={onAcceptPlan}
                >
                  <span>Looks Good</span>
                  <ArrowRight size={18} strokeWidth={2.4} />
                </button>

                <button
                  id="btn-plan-adjust"
                  type="button"
                  className="btn-secondary-plan"
                  onClick={onCustomizePlan}
                >
                  <Sliders size={16} />
                  <span>Adjust My Plan (Customize)</span>
                </button>
              </div>
            </div>

            {/* Right Column: 5 Breakdown Bucket Cards */}
            <div className="plan-input-col">
              {allocations.map((item) => {
                const IconComp = item.icon;
                return (
                  <div 
                    key={item.id} 
                    className={`plan-bucket-card ${item.isPriority ? 'is-priority' : ''}`}
                  >
                    <div className="bucket-left-col">
                      <div className={`bucket-icon-box alloc-icon-wrap ${item.theme}`}>
                        <IconComp size={20} strokeWidth={2.2} />
                      </div>
                      <div className="bucket-details-col">
                        <div className="bucket-title-row">
                          <span className="bucket-title">{item.title}</span>
                          {item.badge && (
                            <span className="priority-target-pill">{item.badge}</span>
                          )}
                        </div>
                        <p className="bucket-desc">{item.desc}</p>
                      </div>
                    </div>

                    <div className="bucket-figures-col">
                      <span className="bucket-amount-text">₹{formatNumber(item.amount)}</span>
                      <span className="bucket-pct-text">{item.pct}%</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
