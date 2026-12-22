import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import { formatINR } from '../../utils/formatCurrency';
import './WelcomeScreen.css';

const SALARY_PRESETS = [20000, 30000, 45000, 60000];

const BUDGET_BUCKETS = [
  { id: 'needs', label: 'Needs & essentials', pct: 50 },
  { id: 'savings', label: 'Savings & investments', pct: 20 },
  { id: 'wants', label: 'Wants & leisure', pct: 15 },
  { id: 'emergency', label: 'Emergency fund', pct: 10 },
  { id: 'flex', label: 'Monthly buffer', pct: 5 },
];

const STEPS = [
  {
    title: '1. Monthly income',
    desc: 'Enter your take-home pay to set a clear baseline.',
  },
  {
    title: '2. Fixed expenses',
    desc: 'Add rent, EMIs, utilities, and regular commitments.',
  },
  {
    title: '3. Adjust your plan',
    desc: 'Review the 50/30/20 split and customize any category.',
  },
];

export default function WelcomeScreen({ onGetStarted, onLogin }) {
  const [sampleSalary, setSampleSalary] = useState(30000);

  return (
    <div className="welcome-page">
      <PageHeader
        rightContent={
          <>
            <Button
              variant="ghost"
              size="sm"
              className="header-login-desktop"
              onClick={onLogin}
            >
              Log in
            </Button>
            <Button id="nav-btn-start" variant="primary" size="sm" onClick={onGetStarted}>
              Get started
            </Button>
          </>
        }
      />

      <main className="welcome-main">
        <section className="welcome-hero" aria-labelledby="welcome-heading">
          <div className="welcome-copy">
            <h1 id="welcome-heading" className="welcome-title">
              Your money. Your plan.
            </h1>
            <p className="welcome-subtitle">
              Create a budget and manage your money with confidence.
            </p>
            <div className="welcome-actions">
              <Button id="btn-get-started" variant="primary" onClick={onGetStarted}>
                <span>Get started</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button id="btn-login" variant="secondary" onClick={onLogin}>
                Log in
              </Button>
            </div>
          </div>

          <section className="welcome-preview-card" aria-label="Example budget preview">
            <div className="preview-top">
              <h2 className="preview-title">Example budget preview</h2>
              <span className="preview-note">Sample {formatINR(sampleSalary)} / month</span>
            </div>

            <div className="preview-presets" role="group" aria-label="Example monthly salary">
              {SALARY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`preset-chip ${sampleSalary === preset ? 'active' : ''}`}
                  aria-pressed={sampleSalary === preset}
                  onClick={() => setSampleSalary(preset)}
                >
                  {formatINR(preset)}
                </button>
              ))}
            </div>

            <div className="preview-bar" aria-hidden="true">
              {BUDGET_BUCKETS.map((bucket) => (
                <div
                  key={bucket.id}
                  className={`preview-bar-seg ${bucket.id}`}
                  style={{ width: `${bucket.pct}%` }}
                />
              ))}
            </div>

            <div className="preview-list">
              {BUDGET_BUCKETS.map((bucket) => (
                <div key={bucket.id} className="preview-row">
                  <div className="preview-row-left">
                    <span className={`preview-dot ${bucket.id}`} aria-hidden="true" />
                    <span className="preview-label">{bucket.label}</span>
                  </div>
                  <div className="preview-right">
                    <span className="preview-pct">{bucket.pct}%</span>
                    <span className="preview-amt">
                      {formatINR(Math.round((sampleSalary * bucket.pct) / 100))}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </section>

        <section className="welcome-steps" aria-label="How it works">
          {STEPS.map((step) => (
            <div key={step.title} className="welcome-step-card">
              <h2 className="welcome-step-title">{step.title}</h2>
              <p className="welcome-step-desc">{step.desc}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="welcome-footer">
        <div className="welcome-footer-inner">
          <span>Smart Money Manager</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
