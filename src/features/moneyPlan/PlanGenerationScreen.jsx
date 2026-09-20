import React, { useState, useEffect } from 'react';
import './MoneyPlan.css';
import { 
  ShieldCheck, 
  Check, 
  Loader2, 
  Hourglass, 
  Scale, 
  PieChart, 
  Sparkles 
} from 'lucide-react';

export default function PlanGenerationScreen({ 
  onboardingData, 
  onComplete 
}) {
  const [progress, setProgress] = useState(15);
  const income = onboardingData?.monthlyIncome || 30000;
  const fixedCosts = onboardingData?.fixedExpenses?.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0) || 16000;
  const priority = onboardingData?.financialPriority || 'emergency';

  const formatNumber = (num) => new Intl.NumberFormat('en-IN').format(num);

  // Progressive computation animation over ~2.4 seconds
  useEffect(() => {
    const timer1 = setTimeout(() => setProgress(45), 500);
    const timer2 = setTimeout(() => setProgress(75), 1100);
    const timer3 = setTimeout(() => setProgress(96), 1700);
    const timer4 = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        onComplete();
      }, 600);
    }, 2300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <div className="plan-page-wrapper">
      {/* Top Navigation */}
      <header className="plan-topbar">
        <div className="plan-topbar-inner">
          <div className="brand-badge-group">
            <div className="brand-logo-icon" style={{ width: '34px', height: '34px', fontSize: '18px' }}>
              <span>₹</span>
            </div>
            <div className="plan-screen-title-group">
              <span className="plan-screen-title">Smart Money Engine</span>
              <span className="plan-screen-sub">LIVE COMPUTATION</span>
            </div>
          </div>

          <div className="encrypted-badge">
            <ShieldCheck size={14} className="encrypted-icon" />
            <span>256-bit Encrypted</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="plan-main-container">
        <div className="plan-card-container">
          
          <div className="plan-split-layout">
            {/* Left Column: Heading & Donut Progress Visual */}
            <div className="plan-info-col">
              <div className="plan-heading-group">
                <div className="zero-stress-pill" style={{ width: 'fit-content', marginBottom: '4px' }}>
                  <Sparkles size={13} color="#2563eb" />
                  <span>STEP 4: AUTOMATED SYNTHESIS</span>
                </div>
                <h1 className="plan-heading">Building your plan...</h1>
                <p className="plan-subheading">
                  We're analyzing your ₹{formatNumber(income)} monthly income, ₹{formatNumber(fixedCosts)} fixed commitments, and {priority} priority.
                </p>
              </div>

              {/* Conic Gradient Donut Progress Wheel */}
              <div className="generating-donut-box">
                <div 
                  className="donut-outer-ring"
                  style={{ '--progress-angle': `${progress * 3.6}deg` }}
                >
                  <div className="donut-inner-circle">
                    <div className="donut-glyph">₹</div>
                    <div className="donut-pct-text">
                      {progress < 100 && <Loader2 size={13} className="animate-spin" style={{ animation: 'spin 1.5s linear infinite' }} />}
                      <span>{progress}%</span>
                    </div>
                  </div>
                </div>

                <div className="generating-chips-row">
                  <div className="gen-chip">
                    <PieChart size={13} />
                    <span>Allocating Funds</span>
                  </div>
                  <div className="gen-chip">
                    <Scale size={13} />
                    <span>Ratio Optimization</span>
                  </div>
                </div>
              </div>

              <div className="starting-point-banner">
                <Sparkles size={18} style={{ flexShrink: 0 }} />
                <div>
                  <strong>Preliminary Baseline Formed</strong>
                  Drafting your 50/30/20 guideline tailored to your fixed costs. Client-side encrypted calculation.
                </div>
              </div>
            </div>

            {/* Right Column: Audit Checklist */}
            <div className="plan-input-col">
              <div className="audit-checklist-card">
                <div className="audit-header-row">
                  <span className="audit-title">AUDIT CHECKLIST</span>
                  <span className="audit-status-badge">
                    {progress >= 100 ? '4 of 4 Complete' : progress >= 75 ? '3 of 4 Complete' : progress >= 45 ? '2 of 4 Complete' : '1 of 4 Complete'}
                  </span>
                </div>

                {/* Item 1 */}
                <div className={`audit-item-row ${progress >= 30 ? 'completed' : ''}`}>
                  <div className="audit-check-circle">
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <div className="audit-item-info">
                    <div className="audit-item-title">Take-home income verified</div>
                    <div className="audit-item-sub">₹{formatNumber(income)} / month factored</div>
                  </div>
                </div>

                {/* Item 2 */}
                <div className={`audit-item-row ${progress >= 60 ? 'completed' : ''}`}>
                  <div className="audit-check-circle">
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <div className="audit-item-info">
                    <div className="audit-item-title">Essential commitments indexed</div>
                    <div className="audit-item-sub">₹{formatNumber(fixedCosts)} mandatory outgoings factored</div>
                  </div>
                </div>

                {/* Item 3 */}
                <div className={`audit-item-row ${progress >= 85 ? 'completed' : ''}`}>
                  <div className="audit-check-circle">
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <div className="audit-item-info">
                    <div className="audit-item-title">Safety cushion configured</div>
                    <div className="audit-item-sub">{priority.toUpperCase()} priority weighting applied</div>
                  </div>
                </div>

                {/* Item 4 */}
                <div className={`audit-item-row ${progress >= 100 ? 'completed' : ''}`}>
                  <div className="audit-check-circle">
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <div className="audit-item-info">
                    <div className="audit-item-title">Calibrating final allocations</div>
                    <div className="audit-item-sub">Applying adaptive 50/30/20 splits...</div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                className="onboarding-action-cta"
                disabled={progress < 100}
                style={{ opacity: progress < 100 ? 0.85 : 1 }}
              >
                <span>{progress < 100 ? 'Finalizing Allocation...' : 'Plan Generated!'}</span>
                <Hourglass size={18} />
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
