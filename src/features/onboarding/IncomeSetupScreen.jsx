import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import StepIndicator from '../../components/StepIndicator';
import Button from '../../components/Button';
import { formatINR, formatNumber } from '../../utils/formatCurrency';
import './Onboarding.css';

const EXAMPLE_AMOUNTS = [25000, 35000, 50000, 75000];
const PAY_FREQUENCIES = ['Monthly', 'Bi-weekly', 'Weekly'];

export default function IncomeSetupScreen({
  initialIncome = 30000,
  initialFrequency = 'Monthly',
  user,
  onContinue,
  onBack,
}) {
  const [incomeInput, setIncomeInput] = useState(
    initialIncome > 0 ? formatNumber(initialIncome) : '',
  );
  const [payFrequency, setPayFrequency] = useState(initialFrequency);
  const [error, setError] = useState('');

  const parseIncome = (raw) => {
    const cleaned = raw.replace(/,/g, '').trim();
    if (!cleaned || !/^-?\d+(\.\d+)?$/.test(cleaned)) return Number.NaN;
    return Number(cleaned);
  };

  const numericIncome = parseIncome(incomeInput);

  const handleIncomeChange = (e) => {
    const raw = e.target.value;
    setIncomeInput(raw);
    if (error) setError('');
  };

  const handleSelectExample = (amount) => {
    setIncomeInput(formatNumber(amount));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!Number.isFinite(numericIncome) || numericIncome <= 0) {
      setError('Enter a valid monthly income greater than ₹0.');
      return;
    }
    setError('');
    onContinue({ income: Math.round(numericIncome), payFrequency });
  };

  return (
    <div className="onboarding-page">
      <PageHeader onBack={onBack} backLabel="Back" user={user} />

      <main className="onboarding-main">
        <form className="onboarding-card" onSubmit={handleSubmit} noValidate>
          <StepIndicator currentStep={1} totalSteps={3} />

          <div className="onboarding-header">
            <h1 className="onboarding-title">Monthly income</h1>
            <p className="onboarding-subtitle">How much do you earn each month?</p>
          </div>

          <div className="income-box">
            <label htmlFor="income-input" className="income-label">
              Take-home amount (₹)
            </label>
            <div className={`income-input-wrap ${error ? 'has-error' : ''}`}>
              <span className="income-currency" aria-hidden="true">₹</span>
              <input
                id="income-input"
                type="text"
                inputMode="numeric"
                className="income-field"
                placeholder="0"
                value={incomeInput}
                onChange={handleIncomeChange}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? 'income-error' : undefined}
              />
            </div>
            {error && (
              <span id="income-error" className="v12-field-error" role="alert">
                {error}
              </span>
            )}
          </div>

          <div className="examples-row">
            <span className="examples-label">Example amounts</span>
            <div className="chips-row">
              {EXAMPLE_AMOUNTS.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  className={`choice-chip ${numericIncome === amount ? 'active' : ''}`}
                  onClick={() => handleSelectExample(amount)}
                >
                  {formatINR(amount)}
                </button>
              ))}
            </div>
          </div>

          <div className="frequency-group">
            <span className="income-label">Pay frequency</span>
            <div className="frequency-options" role="group" aria-label="Pay frequency">
              {PAY_FREQUENCIES.map((freq) => (
                <button
                  key={freq}
                  type="button"
                  className={`freq-option ${payFrequency === freq ? 'active' : ''}`}
                  aria-pressed={payFrequency === freq}
                  onClick={() => setPayFrequency(freq)}
                >
                  {freq}
                </button>
              ))}
            </div>
          </div>

          <div className="onboarding-actions">
            <Button variant="secondary" onClick={onBack}>
              Back
            </Button>
            <Button id="btn-income-continue" type="submit" variant="primary">
              <span>Continue</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
