import React from 'react';
import './components.css';

export default function StepIndicator({ currentStep, totalSteps = 3 }) {
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="v12-stepper">
      <span className="v12-stepper-label">
        Step {currentStep} of {totalSteps}
      </span>
      <div
        className="v12-stepper-track"
        role="progressbar"
        aria-label="Onboarding progress"
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-valuenow={currentStep}
        aria-valuetext={`Step ${currentStep} of ${totalSteps}`}
      >
        <div className="v12-stepper-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
