import React, { useState } from 'react';
import { ArrowRight, Check, Compass, CreditCard, ShieldCheck, TrendingUp } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import StepIndicator from '../../components/StepIndicator';
import Button from '../../components/Button';
import './Onboarding.css';

const PRIORITY_OPTIONS = [
  {
    id: 'emergency',
    title: 'Build an emergency fund',
    desc: 'Set aside a safety buffer for unexpected expenses.',
    icon: ShieldCheck,
  },
  {
    id: 'savings',
    title: 'Save more',
    desc: 'Increase monthly savings and long-term investments.',
    icon: TrendingUp,
  },
  {
    id: 'debt',
    title: 'Get out of debt',
    desc: 'Prioritize paying down loans and credit balances.',
    icon: CreditCard,
  },
  {
    id: 'balanced',
    title: 'Just want a clear plan',
    desc: 'Keep a steady, balanced budget across all categories.',
    icon: Compass,
  },
];

export default function FinancialPriorityScreen({
  initialPriority = 'emergency',
  user,
  onComplete,
  onBack,
}) {
  const [selectedPriority, setSelectedPriority] = useState(initialPriority);

  const handleSubmit = () => {
    onComplete({ priority: selectedPriority });
  };

  return (
    <div className="onboarding-page">
      <PageHeader onBack={onBack} backLabel="Back" user={user} />

      <main className="onboarding-main">
        <div className="onboarding-card">
          <StepIndicator currentStep={3} totalSteps={3} />

          <div className="onboarding-header">
            <h1 className="onboarding-title">What's your priority?</h1>
            <p className="onboarding-subtitle">Choose your main financial goal.</p>
          </div>

          <div className="priority-list" role="group" aria-label="Financial priority">
            {PRIORITY_OPTIONS.map((item) => {
              const IconComp = item.icon;
              const isSelected = selectedPriority === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`priority-option ${isSelected ? 'selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedPriority(item.id)}
                >
                  <span className="priority-option-icon" aria-hidden="true">
                    <IconComp size={20} />
                  </span>
                  <span className="priority-option-text">
                    <span className="priority-option-title">{item.title}</span>
                    <span className="priority-option-desc">{item.desc}</span>
                  </span>
                  <span className="priority-check" aria-hidden="true">
                    {isSelected && <Check size={14} strokeWidth={3} />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="onboarding-actions">
            <Button variant="secondary" onClick={onBack}>
              Back
            </Button>
            <Button id="btn-priority-create-plan" variant="primary" onClick={handleSubmit}>
              <span>Create my plan</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
