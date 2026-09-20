import React, { useState } from 'react';
import './Onboarding.css';
import { 
  ArrowLeft, 
  ArrowRight, 
  Home, 
  CreditCard, 
  Zap, 
  Film, 
  Users, 
  Plus, 
  ShieldCheck, 
  Wallet, 
  Lock, 
  Trash2, 
  Edit3, 
  Check, 
  X,
  Info
} from 'lucide-react';

export default function FixedExpensesScreen({ 
  income = 30000, 
  initialExpenses,
  user,
  onContinue, 
  onBack 
}) {
  const defaultExpenses = initialExpenses || [
    { id: 'rent', name: 'Rent & Housing', sub: 'Essential Shelter', amount: 10000, icon: Home },
    { id: 'emi', name: 'EMI / Loans', sub: 'Debt Obligations', amount: 3000, icon: CreditCard },
    { id: 'utilities', name: 'Utilities', sub: 'Electricity, Water & Wi-Fi', amount: 2000, icon: Zap },
    { id: 'subscriptions', name: 'Subscriptions', sub: 'Cloud, OTT, Gym Membership', amount: 1000, icon: Film },
    { id: 'family', name: 'Family Support', sub: 'Care & Dependent Remittance', amount: 0, icon: Users },
  ];

  const [expenses, setExpenses] = useState(defaultExpenses);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newExpenseName, setNewExpenseName] = useState('');
  const [newExpenseAmount, setNewExpenseAmount] = useState('');

  // Editing state for renaming existing expenses
  const [editingExpenseId, setEditingExpenseId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [editingSub, setEditingSub] = useState('');

  // Committed monthly total calculation
  const totalCommitted = expenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const committedPercentage = income > 0 ? Math.round((totalCommitted / income) * 100) : 0;
  const remainingForLifestyle = Math.max(0, income - totalCommitted);

  const formatNumber = (num) => new Intl.NumberFormat('en-IN').format(num);

  const handleAmountChange = (id, val) => {
    const cleanNum = parseInt(val.replace(/[^0-9]/g, ''), 10);
    setExpenses((prev) =>
      prev.map((item) => (item.id === id ? { ...item, amount: isNaN(cleanNum) ? 0 : cleanNum } : item))
    );
  };

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const startEditing = (item) => {
    setEditingExpenseId(item.id);
    setEditingName(item.name);
    setEditingSub(item.sub || '');
  };

  const saveEditing = (id) => {
    if (!editingName.trim()) return;
    setExpenses((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, name: editingName.trim(), sub: editingSub.trim() || 'Custom fixed cost' } : item
      )
    );
    setEditingExpenseId(null);
  };

  const cancelEditing = () => {
    setEditingExpenseId(null);
  };

  const handleAddCustomExpense = (e) => {
    e.preventDefault();
    if (!newExpenseName.trim()) return;
    const parsedAmount = parseInt(newExpenseAmount.replace(/[^0-9]/g, ''), 10) || 0;
    
    setExpenses((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name: newExpenseName.trim(),
        sub: 'Custom Expense',
        amount: parsedAmount,
        icon: Wallet,
      },
    ]);

    setNewExpenseName('');
    setNewExpenseAmount('');
    setShowAddModal(false);
  };

  const handleNext = () => {
    onContinue({ expenses, totalCommitted, committedPercentage });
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
              <span className="onboarding-screen-title">Fixed Expenses</span>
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
          
          {/* Stepper Header */}
          <div className="stepper-header-row">
            <div className="stepper-text-row">
              <span className="stepper-label">STEP 2 OF 3</span>
              <span className="stepper-progress-text">66% Completed</span>
            </div>
            <div className="stepper-progress-track">
              <div className="stepper-progress-fill" style={{ width: '66.6%' }}></div>
            </div>
          </div>

          {/* 2-Column Responsive Split Layout */}
          <div className="onboarding-split-layout">
            
            {/* Left Column: Committed Summary & 50% Benchmark Guidance */}
            <div className="onboarding-info-col">
              <div className="onboarding-heading-group">
                <div className="zero-stress-pill" style={{ width: 'fit-content', marginBottom: '4px' }}>
                  <Lock size={12} color="#2563eb" />
                  <span>COMMITTED CAPITAL</span>
                </div>
                <h1 className="onboarding-heading">What are your fixed monthly costs?</h1>
                <p className="onboarding-subheading">
                  These are the non-negotiable expenses you pay every single month. You can edit names, change amounts, delete expenses you don't pay, or add new ones.
                </p>
              </div>

              {/* Committed Monthly Total Card */}
              <div className="committed-total-card">
                <div className="committed-header-row">
                  <div>
                    <span className="committed-tag">COMMITTED MONTHLY TOTAL</span>
                    <div className="committed-amount-row">
                      <span className="committed-big-amount">₹{formatNumber(totalCommitted)}</span>
                      <span className="committed-pct-label">({committedPercentage}% of ₹{Math.round(income / 1000)}k income)</span>
                    </div>
                  </div>
                  <div className="committed-wallet-icon">
                    <Wallet size={22} />
                  </div>
                </div>

                {/* Progress Bar of Committed Overhead */}
                <div className="committed-bar-track">
                  <div 
                    className="committed-bar-fill" 
                    style={{ 
                      width: `${Math.min(100, committedPercentage)}%`,
                      background: committedPercentage > 60 ? 'linear-gradient(90deg, #f59e0b, #ef4444)' : 'linear-gradient(90deg, #2563eb, #1d4ed8)'
                    }}
                  ></div>
                </div>

                <div className="committed-footer-row">
                  <span>• Leaves <strong>₹{formatNumber(remainingForLifestyle)}</strong> for lifestyle & goals</span>
                  <span>Cap: ₹{formatNumber(income)}</span>
                </div>
              </div>

              {/* Benchmark Advisory Callout */}
              <div className="benchmark-callout-card">
                <ShieldCheck size={22} className="benchmark-shield-icon" />
                <div>
                  <div className="benchmark-title">The 50/30/20 Benchmark</div>
                  <div className="benchmark-text">
                    Financial experts recommend capping fixed monthly overhead under 50% of take-home pay. You are currently balanced at <strong>{committedPercentage}%</strong>.
                  </div>
                </div>
              </div>

              {/* User Freedom Guidance Note */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 14px',
                borderRadius: '12px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                fontSize: '12.5px',
                color: '#475569',
                marginTop: 'auto'
              }}>
                <Info size={16} color="#2563eb" style={{ flexShrink: 0 }} />
                <span>Don't pay for loans or family remittance? Simply click the <strong>Trash</strong> icon to remove them.</span>
              </div>
            </div>

            {/* Right Column: Editable Expenses List & Actions */}
            <div className="onboarding-input-col">
              
              {/* Prominent Freedom & Customization Banner */}
              <div style={{
                background: '#eff6ff',
                border: '1.5px solid #bfdbfe',
                borderRadius: '16px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  background: '#2563eb',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 6px rgba(37, 99, 235, 0.25)'
                }}>
                  <Info size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#1e3a8a', marginBottom: '2px' }}>
                    Full Freedom to Edit & Delete
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#3b82f6', lineHeight: '1.45' }}>
                    Don't pay for loans or remittance? Click <strong>Delete</strong>. Want to rename? Click <strong>Edit</strong>. You can also type any amount or add custom items below.
                  </div>
                </div>
              </div>

              <div className="expenses-list">
                {expenses.map((item) => {
                  const IconComp = item.icon || Wallet;
                  const isEditing = editingExpenseId === item.id;

                  return (
                    <div key={item.id} className="expense-item-row">
                      {isEditing ? (
                        /* Inline Edit Mode */
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <input
                              type="text"
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                              placeholder="Expense Name (e.g. Wifi, Gym)"
                              style={{
                                flex: 1,
                                height: '38px',
                                borderRadius: '10px',
                                border: '1.5px solid #2563eb',
                                padding: '0 12px',
                                fontSize: '14px',
                                outline: 'none'
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => saveEditing(item.id)}
                              style={{
                                padding: '0 14px',
                                height: '38px',
                                borderRadius: '10px',
                                background: '#10b981',
                                color: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontWeight: 700,
                                fontSize: '13px',
                                border: 'none',
                                cursor: 'pointer'
                              }}
                              title="Save Name"
                            >
                              <Check size={16} />
                              <span>Save</span>
                            </button>
                            <button
                              type="button"
                              onClick={cancelEditing}
                              style={{
                                padding: '0 12px',
                                height: '38px',
                                borderRadius: '10px',
                                background: '#e2e8f0',
                                color: '#475569',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontWeight: 600,
                                fontSize: '13px',
                                border: 'none',
                                cursor: 'pointer'
                              }}
                              title="Cancel"
                            >
                              <X size={16} />
                              <span>Cancel</span>
                            </button>
                          </div>
                          <input
                            type="text"
                            value={editingSub}
                            onChange={(e) => setEditingSub(e.target.value)}
                            placeholder="Subtitle or notes (optional)"
                            style={{
                              height: '32px',
                              borderRadius: '8px',
                              border: '1px solid #cbd5e1',
                              padding: '0 10px',
                              fontSize: '12.5px',
                              outline: 'none'
                            }}
                          />
                        </div>
                      ) : (
                        /* Normal View Mode with Clear, Explicit Edit & Delete Actions */
                        <>
                          <div className="expense-left-col">
                            <div className="expense-icon-circle">
                              <IconComp size={18} strokeWidth={2.2} />
                            </div>
                            <div>
                              <div className="expense-name-title">{item.name}</div>
                              <div className="expense-category-sub">{item.sub}</div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                            {/* Explicit Edit Button */}
                            <button
                              type="button"
                              onClick={() => startEditing(item)}
                              title={`Edit ${item.name}`}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                padding: '6px 10px',
                                borderRadius: '8px',
                                background: '#eff6ff',
                                color: '#2563eb',
                                border: '1px solid #bfdbfe',
                                fontSize: '12px',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'all 0.15s ease'
                              }}
                            >
                              <Edit3 size={13} />
                              <span>Edit</span>
                            </button>

                            {/* Explicit Delete Button */}
                            <button
                              type="button"
                              onClick={() => handleDeleteExpense(item.id)}
                              title={`Delete ${item.name}`}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                padding: '6px 10px',
                                borderRadius: '8px',
                                background: '#fef2f2',
                                color: '#ef4444',
                                border: '1px solid #fecaca',
                                fontSize: '12px',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'all 0.15s ease'
                              }}
                            >
                              <Trash2 size={13} />
                              <span>Delete</span>
                            </button>

                            {/* Rupee Amount Input */}
                            <div className="expense-input-wrapper">
                              <span className="expense-input-currency">₹</span>
                              <input
                                type="text"
                                className="expense-input-field"
                                value={item.amount}
                                onChange={(e) => handleAmountChange(item.id, e.target.value)}
                                inputMode="numeric"
                                title="Change monthly amount"
                              />
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add Custom Expense Button */}
              <button
                type="button"
                className="btn-add-expense"
                onClick={() => setShowAddModal(true)}
              >
                <Plus size={18} />
                <span>Add Custom Expense</span>
              </button>

              {/* Add Custom Expense Inline Modal */}
              {showAddModal && (
                <div style={{
                  backgroundColor: '#eff6ff',
                  border: '1.5px solid #bfdbfe',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  animation: 'fadeIn 0.2s ease'
                }}>
                  <strong style={{ fontSize: '13.5px', color: '#1e3a8a' }}>Add Custom Fixed Expense</strong>
                  <input
                    type="text"
                    placeholder="Expense Name (e.g. Pet Care, Tuition, Insurance)"
                    value={newExpenseName}
                    onChange={(e) => setNewExpenseName(e.target.value)}
                    style={{
                      height: '42px',
                      borderRadius: '10px',
                      border: '1px solid #bfdbfe',
                      padding: '0 12px',
                      fontSize: '13.5px',
                      outline: 'none',
                      backgroundColor: '#ffffff'
                    }}
                  />
                  <input
                    type="number"
                    placeholder="Monthly Amount in ₹"
                    value={newExpenseAmount}
                    onChange={(e) => setNewExpenseAmount(e.target.value)}
                    style={{
                      height: '42px',
                      borderRadius: '10px',
                      border: '1px solid #bfdbfe',
                      padding: '0 12px',
                      fontSize: '13.5px',
                      outline: 'none',
                      backgroundColor: '#ffffff'
                    }}
                  />
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '4px' }}>
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '8px',
                        background: '#e2e8f0',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        color: '#475569'
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleAddCustomExpense}
                      style={{
                        padding: '6px 16px',
                        borderRadius: '8px',
                        background: '#2563eb',
                        color: '#ffffff',
                        fontSize: '12.5px',
                        fontWeight: 700
                      }}
                    >
                      Add Item
                    </button>
                  </div>
                </div>
              )}

              {/* Continue CTA */}
              <button
                id="btn-expenses-continue"
                type="button"
                className="onboarding-action-cta"
                onClick={handleNext}
              >
                <span>Continue to Financial Priorities</span>
                <ArrowRight size={18} strokeWidth={2.4} />
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
