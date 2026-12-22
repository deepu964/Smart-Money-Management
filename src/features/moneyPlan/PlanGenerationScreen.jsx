import React, { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import { formatINR } from '../../utils/formatCurrency';
import './MoneyPlan.css';

export default function PlanGenerationScreen({
  budgetPlan,
  onComplete,
  onEditIncome,
  onEditExpenses,
}) {
  const hasNavigated = useRef(false);

  useEffect(() => {
    if (budgetPlan?.isValid && !hasNavigated.current) {
      hasNavigated.current = true;
      onComplete();
    }
  }, [budgetPlan?.isValid, onComplete]);

  if (budgetPlan?.isValid) {
    return (
      <div className="plan-page">
        <PageHeader />
        <main className="plan-main">
          <div className="plan-card">
            <h1 className="plan-title">Preparing your plan...</h1>
          </div>
        </main>
      </div>
    );
  }

  const isShortfall = budgetPlan?.reason === 'expenses_exceed_income';

  return (
    <div className="plan-page">
      <PageHeader onBack={isShortfall ? onEditExpenses : onEditIncome} backLabel="Back" />
      <main className="plan-main">
        <div className="plan-card">
          <div className="plan-header">
            <h1 className="plan-title">Unable to build plan</h1>
            <p className="plan-subtitle">
              {isShortfall
                ? `Your fixed expenses (${formatINR(budgetPlan.fixedTotal)}) exceed your monthly income (${formatINR(budgetPlan.income)}) by ${formatINR(budgetPlan.shortfall)}.`
                : 'Enter a valid monthly income greater than ₹0 before creating a budget.'}
            </p>
          </div>

          <div className="plan-alert error" role="alert">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>
              {isShortfall
                ? 'Reduce your fixed expenses or update your monthly income to continue.'
                : 'Go back to monthly income setup to enter a valid amount.'}
            </span>
          </div>

          <div className="plan-actions">
            <Button variant="secondary" onClick={onEditIncome}>
              Edit income
            </Button>
            {isShortfall && (
              <Button variant="primary" onClick={onEditExpenses}>
                Edit fixed expenses
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
