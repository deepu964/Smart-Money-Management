import React, { useState } from 'react';
import './Onboarding.css';
import { 
  ArrowLeft, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  CreditCard, 
  Compass, 
  Check, 
  Sliders, 
  User,
  Sparkles
} from 'lucide-react';

export default function FinancialPriorityScreen({ 
  initialPriority = 'emergency',
  user,
  onComplete, 
  onBack 
}) {
  const [selectedPriority, setSelectedPriority] = useState(initialPriority);

  const priorityOptions = [
    {
      id: 'emergency',
      title: 'Build an emergency fund',
      badge: 'High Recommended Priority',
      desc: 'Build a financial safety buffer for unexpected costs and peace of mind.',
      icon: ShieldCheck,
    },
    {
      id: 'savings',
      title: 'Save more',
      badge: null,
      desc: 'Increase the amount set aside for future investments and goals.',
      icon: TrendingUp,
    },
    {
      id: 'debt',
      title: 'Get out of debt',
      badge: null,
      desc: 'Focus more heavily on knocking down high-interest loans and cards.',
      icon: CreditCard,
    },
    {
      id: 'balanced',
      title: 'Just want a clear plan',
      badge: null,
      desc: 'Get a balanced, stress-free starting point without extreme targets.',
      icon: Compass,
    },
  ];

  const currentOption = priorityOptions.find((p) => p.id === selectedPriority) || priorityOptions[0];
  const userName = user?.name || 'Deepak';

  const handleNext = () => {
    onComplete({ priority: selectedPriority });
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
              <span className="onboarding-screen-title">Financial Priority</span>
            </div>
          </div>

          <div className="onboarding-user-avatar" title={userName}>
            {userName.charAt(0).toUpperCase()}
          </div>
        </div>
      </header>

      {/* Main Full-Size Responsive Container */}
      <main className="onboarding-main-container">
        <div className="onboarding-card-container">
          
          {/* Stepper Header */}
          <div className="stepper-header-row">
            <div className="stepper-text-row">
              <span className="stepper-label">STEP 3 OF 3</span>
              <span className="stepper-progress-text" style={{ color: '#2563eb', fontWeight: 800 }}>FINAL STEP (100% Completed)</span>
            </div>
            <div className="stepper-progress-track">
              <div className="stepper-progress-fill" style={{ width: '100%' }}></div>
            </div>
          </div>

          {/* 2-Column Responsive Split Layout */}
          <div className="onboarding-split-layout">
            
            {/* Left Column: Context, Alignment Engine & Selection Feedback */}
            <div className="onboarding-info-col">
              <div className="onboarding-heading-group">
                <div className="zero-stress-pill" style={{ width: 'fit-content', marginBottom: '4px' }}>
                  <Sparkles size={13} color="#2563eb" />
                  <span>STEP 3: GOAL ALIGNMENT</span>
                </div>
                <h1 className="onboarding-heading">What matters most to you right now?</h1>
                <p className="onboarding-subheading">
                  Pick one primary focus area. We will weight your personalized money plan toward this goal.
                </p>
              </div>

              {/* Goal Alignment Hero Banner */}
              <div className="priority-hero-banner">
                <div className="priority-hero-badge">
                  <Sparkles size={14} />
                  <span>Goal Alignment Engine Active</span>
                </div>
              </div>

              {/* Active Preference Dynamic Banner */}
              <div className="active-preference-chip">
                <div className="pref-avatar">
                  <User size={18} />
                </div>
                <div>
                  <div className="pref-label">ACTIVE PREFERENCE</div>
                  <div className="pref-value">{userName}'s selection: {currentOption.title}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#64748b', marginTop: 'auto' }}>
                <Sliders size={15} color="#2563eb" />
                <span>You can fine-tune and customize these percentage weightings anytime.</span>
              </div>
            </div>

            {/* Right Column: 4 Selectable Priority Cards & CTA */}
            <div className="onboarding-input-col">
              <div className="priority-options-list">
                {priorityOptions.map((item) => {
                  const IconComp = item.icon;
                  const isSelected = selectedPriority === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`priority-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => setSelectedPriority(item.id)}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="priority-icon-circle">
                        <IconComp size={20} strokeWidth={2.2} />
                      </div>

                      <div className="priority-info-col">
                        <div className="priority-title-row">
                          <span className="priority-title">{item.title}</span>
                          {item.badge && (
                            <span className="priority-badge-chip">{item.badge}</span>
                          )}
                        </div>
                        <p className="priority-desc">{item.desc}</p>
                      </div>

                      <div className="priority-radio-check">
                        {isSelected && <Check size={14} strokeWidth={3} />}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA Button */}
              <button
                id="btn-priority-create-plan"
                type="button"
                className="onboarding-action-cta"
                onClick={handleNext}
              >
                <span>Create My Plan</span>
                <ArrowRight size={18} strokeWidth={2.4} />
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
