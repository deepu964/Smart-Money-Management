import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CreditCard,
  Edit3,
  Home,
  Plus,
  Trash2,
  Users,
  Wallet,
  X,
  Zap,
  Film,
} from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import StepIndicator from '../../components/StepIndicator';
import Button from '../../components/Button';
import FormField from '../../components/FormField';
import { formatINR } from '../../utils/formatCurrency';
import './Onboarding.css';

const DEFAULT_EXPENSES = [
  { id: 'rent', name: 'Rent & housing', amount: 10000, icon: Home },
  { id: 'emi', name: 'EMI & loans', amount: 3000, icon: CreditCard },
  { id: 'utilities', name: 'Utilities', amount: 2000, icon: Zap },
  { id: 'subscriptions', name: 'Subscriptions', amount: 1000, icon: Film },
  { id: 'family', name: 'Family support', amount: 0, icon: Users },
];

const parseOptionalAmount = (raw) => {
  const trimmed = String(raw ?? '').replace(/,/g, '').trim();
  if (trimmed === '') return { valid: true, value: 0 };
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return { valid: false, value: 0 };
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0) return { valid: false, value: 0 };
  return { valid: true, value: Math.round(num) };
};

export default function FixedExpensesScreen({
  income = 30000,
  initialExpenses,
  user,
  onContinue,
  onBack,
}) {
  const [expenses, setExpenses] = useState(() =>
    (initialExpenses || DEFAULT_EXPENSES).map((item) => ({
      ...item,
      amountInput:
        item.amount === '' || item.amount === null || item.amount === undefined
          ? ''
          : String(item.amount),
    })),
  );

  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [error, setError] = useState('');

  const totalCommitted = expenses.reduce((sum, item) => {
    const parsed = parseOptionalAmount(item.amountInput);
    return sum + (parsed.valid ? parsed.value : 0);
  }, 0);
  const committedPct = income > 0 ? Math.round((totalCommitted / income) * 100) : 0;
  const remaining = Math.max(0, income - totalCommitted);

  const handleAmountChange = (id, raw) => {
    setExpenses((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const parsed = parseOptionalAmount(raw);
        return {
          ...item,
          amountInput: raw,
          amount: parsed.valid ? parsed.value : item.amount,
        };
      }),
    );
    if (error) setError('');
  };

  const handleDelete = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
    if (error) setError('');
  };

  const handleStartEdit = (item) => {
    setEditingId(item.id);
    setEditingName(item.name);
  };

  const handleSaveEdit = (id) => {
    if (!editingName.trim()) return;
    setExpenses((prev) =>
      prev.map((item) => (item.id === id ? { ...item, name: editingName.trim() } : item)),
    );
    setEditingId(null);
  };

  const handleAddExpense = () => {
    if (!newName.trim()) {
      setError('Enter a name for the new expense.');
      return;
    }
    const parsed = parseOptionalAmount(newAmount);
    if (!parsed.valid) {
      setError('Enter a valid non-negative amount (or leave blank for ₹0).');
      return;
    }

    setExpenses((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name: newName.trim(),
        amount: parsed.value,
        amountInput: newAmount.trim() === '' ? '' : String(parsed.value),
        icon: Wallet,
      },
    ]);
    setNewName('');
    setNewAmount('');
    setShowAddForm(false);
    setError('');
  };

  const handleContinue = () => {
    const hasInvalid = expenses.some((item) => !parseOptionalAmount(item.amountInput).valid);
    if (hasInvalid) {
      setError('Enter a valid non-negative amount for every expense (or leave blank for ₹0).');
      return;
    }
    const normalized = expenses.map(({ amountInput, ...rest }) => ({
      ...rest,
      amount: parseOptionalAmount(amountInput).value,
    }));
    setError('');
    onContinue({
      expenses: normalized,
      totalCommitted,
      committedPercentage: committedPct,
    });
  };

  return (
    <div className="onboarding-page">
      <PageHeader onBack={onBack} backLabel="Back" user={user} />

      <main className="onboarding-main">
        <div className="onboarding-card">
          <StepIndicator currentStep={2} totalSteps={3} />

          <div className="onboarding-header">
            <h1 className="onboarding-title">Fixed expenses</h1>
            <p className="onboarding-subtitle">Add your regular monthly expenses.</p>
          </div>

          <div className="expenses-summary">
            <div>
              <div className="summary-label">Total monthly fixed expenses</div>
              <div className="summary-value">{formatINR(totalCommitted)}</div>
            </div>
            <div className="summary-meta">
              <div>{committedPct}% of {formatINR(income)}</div>
              <div>{formatINR(remaining)} remaining</div>
            </div>
          </div>

          {error && (
            <div className="onboarding-error" role="alert">
              {error}
            </div>
          )}

          <div className="expenses-list">
            {expenses.map((item) => {
              const IconComp = item.icon || Wallet;
              const isEditing = editingId === item.id;
              const isInvalid = !parseOptionalAmount(item.amountInput).valid;

              return (
                <div
                  key={item.id}
                  className={`expense-row ${isInvalid ? 'has-missing' : ''}`}
                >
                  {isEditing ? (
                    <div className="expense-edit-form">
                      <input
                        type="text"
                        className="v12-input"
                        style={{ flex: 1, minWidth: '160px' }}
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        aria-label="Expense name"
                      />
                      <button
                        type="button"
                        className="expense-icon-btn"
                        onClick={() => handleSaveEdit(item.id)}
                        aria-label="Save expense name"
                      >
                        <Check size={16} />
                      </button>
                      <button
                        type="button"
                        className="expense-icon-btn"
                        onClick={() => setEditingId(null)}
                        aria-label="Cancel editing"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="expense-left">
                        <IconComp size={18} className="expense-icon" aria-hidden="true" />
                        <span className="expense-name">{item.name}</span>
                      </div>

                      <div className="expense-right">
                        <div className="expense-amount-box">
                          <span className="expense-currency" aria-hidden="true">₹</span>
                          <input
                            type="text"
                            inputMode="numeric"
                            className="expense-amount-input"
                            aria-label={`${item.name} monthly amount`}
                            placeholder="0"
                            value={item.amountInput}
                            onChange={(e) => handleAmountChange(item.id, e.target.value)}
                            aria-invalid={isInvalid ? 'true' : undefined}
                          />
                        </div>
                        <button
                          type="button"
                          className="expense-icon-btn"
                          onClick={() => handleStartEdit(item)}
                          aria-label={`Edit ${item.name}`}
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          className="expense-icon-btn danger"
                          onClick={() => handleDelete(item.id)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {showAddForm ? (
            <div className="add-expense-panel">
              <FormField
                id="new-expense-name"
                label="Expense name"
                placeholder="e.g. Insurance"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <FormField
                id="new-expense-amount"
                label="Monthly amount (₹)"
                type="text"
                inputMode="numeric"
                placeholder="0"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
              />
              <div className="add-expense-actions">
                <Button variant="secondary" size="sm" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" onClick={handleAddExpense}>
                  Add expense
                </Button>
              </div>
            </div>
          ) : (
            <Button variant="secondary" onClick={() => setShowAddForm(true)}>
              <Plus size={16} aria-hidden="true" />
              <span>Add expense</span>
            </Button>
          )}

          <div className="onboarding-actions">
            <Button variant="secondary" onClick={onBack}>
              Back
            </Button>
            <Button id="btn-expenses-continue" variant="primary" onClick={handleContinue}>
              <span>Continue</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
