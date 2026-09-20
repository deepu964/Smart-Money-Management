import React, { useState } from 'react';
import './MoneyPlan.css';
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  Plus, 
  Sparkles, 
  Home, 
  TrendingUp, 
  Coffee, 
  Shield, 
  MoreHorizontal, 
  CheckCircle2, 
  AlertTriangle,
  Edit3,
  Sliders,
  Trash2,
  Check,
  X,
  Wallet,
  Info
} from 'lucide-react';

export default function CustomizeRuleScreen({ 
  onboardingData, 
  onSaveRule, 
  onBack 
}) {
  const income = onboardingData?.monthlyIncome || 30000;
  const fixedCosts = onboardingData?.fixedExpenses?.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0) || 16000;

  const [ruleName, setRuleName] = useState('My Balanced Rule');
  const [categories, setCategories] = useState([
    { id: 'needs', name: 'Needs & Essentials', sub: `Covers fixed ₹${new Intl.NumberFormat('en-IN').format(fixedCosts)} costs + essentials`, pct: 50, icon: Home, theme: 'theme-blue' },
    { id: 'emergency', name: 'Emergency Fund', sub: '1-month buffer safety target', pct: 10, icon: Shield, theme: 'theme-purple', badge: 'Priority' },
    { id: 'savings', name: 'Savings & Wealth', sub: 'Index funds & compounding', pct: 20, icon: TrendingUp, theme: 'theme-emerald' },
    { id: 'wants', name: 'Wants & Leisure', sub: 'Guilt-free personal spending', pct: 15, icon: Coffee, theme: 'theme-amber' },
    { id: 'flex', name: 'Other & Buffer', sub: 'Rollover safety margin', pct: 5, icon: MoreHorizontal, theme: 'theme-cyan' },
  ]);

  // Modal / form for adding a custom category
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatPct, setNewCatPct] = useState('5');

  // Inline editing for category names
  const [editingCatId, setEditingCatId] = useState(null);
  const [editingCatName, setEditingCatName] = useState('');

  const totalPct = categories.reduce((sum, c) => sum + Number(c.pct), 0);
  const totalAllocatedAmount = Math.round((totalPct / 100) * income);
  const formatNumber = (num) => new Intl.NumberFormat('en-IN').format(num);

  const handlePctChange = (id, newPct) => {
    const clamped = Math.max(0, Math.min(100, parseInt(newPct, 10) || 0));
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, pct: clamped } : cat))
    );
  };

  const handleStep = (id, delta) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, pct: Math.max(0, Math.min(100, cat.pct + delta)) } : cat))
    );
  };

  const handleDeleteCategory = (id) => {
    if (categories.length <= 1) {
      alert('You must keep at least one category in your rule.');
      return;
    }
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  const startEditingCat = (cat) => {
    setEditingCatId(cat.id);
    setEditingCatName(cat.name);
  };

  const saveEditingCat = (id) => {
    if (!editingCatName.trim()) return;
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, name: editingCatName.trim() } : cat))
    );
    setEditingCatId(null);
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const parsedPct = Math.max(1, Math.min(50, parseInt(newCatPct, 10) || 5));
    const newId = `custom-${Date.now()}`;

    setCategories((prev) => [
      ...prev,
      {
        id: newId,
        name: newCatName.trim(),
        sub: 'Custom Goal Bucket',
        pct: parsedPct,
        icon: Wallet,
        theme: 'theme-cyan',
      },
    ]);

    setNewCatName('');
    setNewCatPct('5');
    setShowAddCategoryModal(false);
  };

  const handleReset503020 = () => {
    setCategories([
      { id: 'needs', name: 'Needs & Essentials', sub: `Covers fixed ₹${formatNumber(fixedCosts)} costs + essentials`, pct: 50, icon: Home, theme: 'theme-blue' },
      { id: 'emergency', name: 'Emergency Fund', sub: '1-month buffer safety target', pct: 10, icon: Shield, theme: 'theme-purple', badge: 'Priority' },
      { id: 'savings', name: 'Savings & Wealth', sub: 'Index funds & compounding', pct: 20, icon: TrendingUp, theme: 'theme-emerald' },
      { id: 'wants', name: 'Wants & Leisure', sub: 'Guilt-free personal spending', pct: 15, icon: Coffee, theme: 'theme-amber' },
      { id: 'flex', name: 'Other & Buffer', sub: 'Rollover safety margin', pct: 5, icon: MoreHorizontal, theme: 'theme-cyan' },
    ]);
  };

  const handleSmartRebalance = () => {
    // Automatically rebalances proportionately to 100%
    if (totalPct === 0) {
      handleReset503020();
      return;
    }
    const factor = 100 / totalPct;
    let accumulated = 0;
    const rebalanced = categories.map((cat, idx) => {
      if (idx === categories.length - 1) {
        return { ...cat, pct: Math.max(0, 100 - accumulated) };
      }
      const adjusted = Math.round(cat.pct * factor);
      accumulated += adjusted;
      return { ...cat, pct: adjusted };
    });
    setCategories(rebalanced);
  };

  const isBalanced = totalPct === 100;

  const handleSave = () => {
    onSaveRule({
      ruleName,
      categories: categories.map((cat) => ({
        ...cat,
        amount: Math.round((cat.pct / 100) * income),
      })),
      totalPct,
      income,
    });
  };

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
              <div className="plan-screen-title-group">
                <span className="plan-screen-title">Customize Rule</span>
                <span className="plan-screen-sub">CUSTOM RULE BUILDER</span>
              </div>
            </div>
          </div>

          <div className="encrypted-badge">
            <Sliders size={14} className="encrypted-icon" />
            <span>Fully Flexible</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="plan-main-container">
        <div className="plan-card-container">
          
          <div className="plan-split-layout">
            
            {/* Left Column: Heading, Total Balance Card, Rule Name, Actions */}
            <div className="plan-info-col">
              <div className="plan-heading-group">
                <div className="zero-stress-pill" style={{ width: 'fit-content', marginBottom: '4px' }}>
                  <Sliders size={13} color="#2563eb" />
                  <span>CUSTOM FRAMEWORK</span>
                </div>
                <h1 className="plan-heading">Make this plan yours</h1>
                <p className="plan-subheading">
                  Change the percentages or amounts below. You are in total control of your money rules.
                </p>
              </div>

              {/* Total Balance Status Card */}
              <div className="monthly-allocation-banner">
                <div className="allocation-top-row">
                  <div>
                    <span className="alloc-banner-label">TOTAL MONTHLY INCOME</span>
                    <div className="alloc-banner-big-amount">₹{formatNumber(income)}</div>
                  </div>
                  <span className={`assigned-badge ${isBalanced ? '' : 'warning'}`} style={{
                    background: isBalanced ? '#ecfdf5' : '#fffbeb',
                    borderColor: isBalanced ? '#a7f3d0' : '#fde68a',
                    color: isBalanced ? '#059669' : '#d97706',
                  }}>
                    {isBalanced ? '100% Allocated' : `${totalPct}% Allocated`}
                  </span>
                </div>

                {/* Dynamic Flow Bar reflecting current slider values */}
                <div className="segmented-flow-bar" style={{ height: '11px' }}>
                  {categories.map((c) => (
                    <div 
                      key={c.id}
                      className={`bar-segment seg-${c.id}`}
                      style={{ width: `${c.pct}%` }}
                      title={`${c.name}: ${c.pct}%`}
                    ></div>
                  ))}
                </div>

                <div className="committed-footer-row">
                  <span>₹{formatNumber(totalAllocatedAmount)} of ₹{formatNumber(income)} planned</span>
                  <span>{isBalanced ? '• Fully balanced' : totalPct < 100 ? `• ₹${formatNumber(income - totalAllocatedAmount)} unallocated` : `• Overallocated`}</span>
                </div>
              </div>

              {/* Rule Name Editor */}
              <div className="rule-name-card">
                <div className="rule-name-left">
                  <div className="rule-name-icon">
                    <Edit3 size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748b' }}>RULE NAME</div>
                    <input 
                      type="text" 
                      className="rule-name-input"
                      value={ruleName}
                      onChange={(e) => setRuleName(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Quick Adjustment Tools */}
              <div className="custom-tools-row">
                <button type="button" className="btn-tool-chip" onClick={handleReset503020}>
                  <RotateCcw size={14} />
                  <span>Reset to 50/30/20</span>
                </button>
                <button type="button" className="btn-tool-chip" onClick={handleSmartRebalance}>
                  <Sparkles size={14} color="#2563eb" />
                  <span>Smart Rebalance to 100%</span>
                </button>
              </div>

              {/* Balance Alert Banner */}
              <div className={`balance-status-alert ${isBalanced ? 'balanced' : 'warning'}`}>
                {isBalanced ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
                <span>
                  {isBalanced 
                    ? `Plan is 100% balanced. Ready to save. All ₹${formatNumber(income)} has been purposefully designated.` 
                    : totalPct < 100 
                    ? `You have ${100 - totalPct}% (₹${formatNumber(income - totalAllocatedAmount)}) unallocated. Click Smart Rebalance or increase sliders.` 
                    : `Overallocated by ${totalPct - 100}%. Please lower sliders to reach 100%.`}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="plan-actions-group">
                <button
                  id="btn-save-custom-rule"
                  type="button"
                  className="onboarding-action-cta"
                  disabled={!isBalanced}
                  style={{ opacity: isBalanced ? 1 : 0.6 }}
                  onClick={handleSave}
                >
                  <span>Save as My Rule</span>
                  <ArrowRight size={18} strokeWidth={2.4} />
                </button>

                <button
                  type="button"
                  className="btn-secondary-plan"
                  onClick={onBack}
                >
                  Discard Changes
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Sliders List with Edit & Delete */}
            <div className="plan-input-col">
              
              {/* Guidance Hint */}
              <div style={{
                background: '#eff6ff',
                border: '1px solid #bfdbfe',
                borderRadius: '14px',
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '12.5px',
                color: '#1e3a8a'
              }}>
                <Info size={16} color="#2563eb" style={{ flexShrink: 0 }} />
                <span>
                  <strong>Full Editing Power:</strong> Rename categories, adjust sliders, delete categories you don't want, or add custom buckets below.
                </span>
              </div>

              {categories.map((cat) => {
                const IconComp = cat.icon || Wallet;
                const catAmount = Math.round((cat.pct / 100) * income);
                const isEditingThis = editingCatId === cat.id;

                return (
                  <div key={cat.id} className="custom-slider-card">
                    <div className="slider-card-header">
                      <div className="slider-info-left" style={{ flex: 1 }}>
                        <div className={`alloc-icon-wrap ${cat.theme || 'theme-blue'}`} style={{ width: '38px', height: '38px' }}>
                          <IconComp size={18} strokeWidth={2.2} />
                        </div>
                        <div style={{ flex: 1 }}>
                          {isEditingThis ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <input
                                type="text"
                                value={editingCatName}
                                onChange={(e) => setEditingCatName(e.target.value)}
                                style={{
                                  height: '32px',
                                  borderRadius: '6px',
                                  border: '1.5px solid #2563eb',
                                  padding: '0 8px',
                                  fontSize: '13px',
                                  fontWeight: 600,
                                  outline: 'none',
                                  flex: 1
                                }}
                              />
                              <button
                                type="button"
                                onClick={() => saveEditingCat(cat.id)}
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  borderRadius: '6px',
                                  background: '#10b981',
                                  color: '#ffffff',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  border: 'none',
                                  cursor: 'pointer'
                                }}
                                title="Save"
                              >
                                <Check size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingCatId(null)}
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  borderRadius: '6px',
                                  background: '#e2e8f0',
                                  color: '#475569',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  border: 'none',
                                  cursor: 'pointer'
                                }}
                                title="Cancel"
                              >
                                <X size={14} />
                              </button>
                            </div>
                          ) : (
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <strong style={{ fontSize: '14.5px', color: '#0f172a' }}>{cat.name}</strong>
                                {cat.badge && (
                                  <span className="priority-target-pill">{cat.badge}</span>
                                )}
                              </div>
                              <span style={{ fontSize: '11.5px', color: '#64748b' }}>{cat.sub}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {/* Action Buttons: Rename & Delete */}
                        {!isEditingThis && (
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button
                              type="button"
                              onClick={() => startEditingCat(cat)}
                              title="Rename Category"
                              style={{
                                width: '28px',
                                height: '28px',
                                borderRadius: '6px',
                                background: '#eff6ff',
                                color: '#2563eb',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '1px solid #dbeafe',
                                cursor: 'pointer'
                              }}
                            >
                              <Edit3 size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCategory(cat.id)}
                              title="Delete Category"
                              style={{
                                width: '28px',
                                height: '28px',
                                borderRadius: '6px',
                                background: '#fef2f2',
                                color: '#ef4444',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '1px solid #fecaca',
                                cursor: 'pointer'
                              }}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        )}

                        <div style={{ textAlign: 'right', minWidth: '70px' }}>
                          <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a' }}>₹{formatNumber(catAmount)}</div>
                          <div style={{ fontSize: '12px', fontWeight: 700, color: '#2563eb' }}>{cat.pct}%</div>
                        </div>
                      </div>
                    </div>

                    {/* Stepper buttons + Range Slider */}
                    <div className="slider-controls-row">
                      <button 
                        type="button" 
                        className="btn-stepper-round"
                        onClick={() => handleStep(cat.id, -1)}
                        title="Decrease 1%"
                      >
                        −
                      </button>

                      <input
                        type="range"
                        className="range-slider-input"
                        min="0"
                        max="80"
                        value={cat.pct}
                        onChange={(e) => handlePctChange(cat.id, e.target.value)}
                      />

                      <button 
                        type="button" 
                        className="btn-stepper-round"
                        onClick={() => handleStep(cat.id, 1)}
                        title="Increase 1%"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Add Custom Category Button */}
              <button
                type="button"
                className="btn-add-expense"
                onClick={() => setShowAddCategoryModal(true)}
              >
                <Plus size={18} />
                <span>Add Custom Allocation Bucket</span>
              </button>

              {/* Add Custom Category Modal / Inline Box */}
              {showAddCategoryModal && (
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
                  <strong style={{ fontSize: '13.5px', color: '#1e3a8a' }}>Add Custom Allocation Category</strong>
                  <input
                    type="text"
                    placeholder="Category Name (e.g. Travel, Crypto, Kids Education)"
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    style={{
                      height: '40px',
                      borderRadius: '10px',
                      border: '1px solid #bfdbfe',
                      padding: '0 12px',
                      fontSize: '13.5px',
                      outline: 'none',
                      backgroundColor: '#ffffff'
                    }}
                  />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '13px', color: '#475569', fontWeight: 600 }}>Allocation Percentage:</span>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={newCatPct}
                      onChange={(e) => setNewCatPct(e.target.value)}
                      style={{
                        width: '70px',
                        height: '36px',
                        borderRadius: '8px',
                        border: '1px solid #bfdbfe',
                        padding: '0 8px',
                        fontSize: '13.5px',
                        outline: 'none',
                        backgroundColor: '#ffffff',
                        textAlign: 'center'
                      }}
                    />
                    <span style={{ fontSize: '14px', fontWeight: 700, color: '#2563eb' }}>%</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '4px' }}>
                    <button
                      type="button"
                      onClick={() => setShowAddCategoryModal(false)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '8px',
                        background: '#e2e8f0',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        color: '#475569',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleAddCategory}
                      style={{
                        padding: '6px 16px',
                        borderRadius: '8px',
                        background: '#2563eb',
                        color: '#ffffff',
                        fontSize: '12.5px',
                        fontWeight: 700,
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Add Bucket
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
