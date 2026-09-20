import React, { useState } from 'react';
import './ProfileSettings.css';
import { 
  ArrowLeft, 
  Bell, 
  Edit3, 
  Sliders, 
  Repeat, 
  IndianRupee, 
  Download, 
  ShieldCheck, 
  LogOut, 
  Check, 
  X, 
  CheckCircle2, 
  Home, 
  TrendingUp, 
  Wallet, 
  Settings,
  ChevronRight,
  Shield,
  Sun,
  Moon
} from 'lucide-react';

export default function ProfileSettingsScreen({ 
  user, 
  savedPlan, 
  theme = 'light',
  onToggleTheme,
  onUpdateUser,
  onEditPlan, 
  onSwitchRule,
  onLogout,
  onNavigate 
}) {
  const [activeTab, setActiveTab] = useState('settings');
  const [monthlyReminders, setMonthlyReminders] = useState(true);
  const [selectedCurrency, setSelectedCurrency] = useState('Indian Rupee (₹)');
  const [showCurrencyModal, setShowCurrencyModal] = useState(false);
  const [showComplianceModal, setShowComplianceModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Edit user profile state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || 'Deepak Sharma');
  const [editEmail, setEditEmail] = useState(user?.email || 'deepak@example.com');

  const income = savedPlan?.income || 30000;
  const ruleName = savedPlan?.ruleName || 'My Balanced Rule';
  const categories = savedPlan?.categories || [];

  const formatNumber = (num) => new Intl.NumberFormat('en-IN').format(num);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!editName.trim()) return;
    if (onUpdateUser) {
      onUpdateUser({ name: editName.trim(), email: editEmail.trim() });
    }
    setIsEditingProfile(false);
    showToast('Profile details updated successfully!');
  };

  const handleExportData = () => {
    const exportPayload = {
      user: { name: editName, email: editEmail },
      activePlan: savedPlan,
      exportDate: new Date().toISOString(),
      app: 'Smart Money Manager MVP v1.0.0',
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportPayload, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `smart_money_plan_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Plan data downloaded as JSON backup.');
  };

  const handleToggleReminders = () => {
    const nextState = !monthlyReminders;
    setMonthlyReminders(nextState);
    showToast(nextState ? 'Monthly 1st salary reminders enabled.' : 'Monthly reminders turned off.');
  };

  // Extract category amounts
  const needsCat = categories.find((c) => c.id === 'needs') || { amount: Math.round(income * 0.5), pct: 50 };
  const savingsCat = categories.find((c) => c.id === 'savings') || { amount: Math.round(income * 0.2), pct: 20 };
  const wantsCat = categories.find((c) => c.id === 'wants') || { amount: Math.round(income * 0.15), pct: 15 };
  const emergencyCat = categories.find((c) => c.id === 'emergency') || { amount: Math.round(income * 0.1), pct: 10 };
  const flexCat = categories.find((c) => c.id === 'flex') || { amount: Math.round(income * 0.05), pct: 5 };

  const initials = (editName || 'Deepak Sharma')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="settings-page-wrapper">
      {/* Topbar */}
      <header className="settings-topbar">
        <div className="settings-topbar-inner">
          <div className="settings-nav-left">
            <button 
              type="button" 
              className="btn-icon-back" 
              onClick={() => onNavigate('dashboard')}
              aria-label="Back to dashboard"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="brand-badge-group">
              <div className="brand-logo-icon" style={{ width: '34px', height: '34px', fontSize: '18px' }}>
                <span>₹</span>
              </div>
              <div className="settings-title-group">
                <span className="settings-main-title">Profile & Settings</span>
                <span className="settings-sub-title">Manage your account and preferences</span>
              </div>
            </div>
          </div>

          <button 
            type="button" 
            className="btn-dash-icon" 
            title="Notifications"
            onClick={() => showToast('No unread notifications at this time.')}
          >
            <Bell size={18} />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="settings-main-container">
        <div className="settings-content-grid">
          
          {/* Left Column: User Profile & Active Plan */}
          <div className="settings-left-col">
            
            {/* User Profile Card */}
            <div className="settings-profile-card">
              <div className="profile-header-row">
                <div className="profile-avatar-large">
                  <span>{initials}</span>
                  <div className="avatar-check-badge">
                    <Check size={12} strokeWidth={3} />
                  </div>
                </div>

                <div className="profile-details-col">
                  <div className="profile-user-name">{editName}</div>
                  <div className="profile-user-email">{editEmail}</div>
                  <div className="profile-plan-pill">
                    <ShieldCheck size={12} />
                    <span>Free MVP Plan • Verified Account</span>
                  </div>
                </div>
              </div>

              {isEditingProfile ? (
                /* Inline Edit Mode */
                <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Full Name"
                    style={{
                      height: '40px',
                      borderRadius: '10px',
                      border: '1.5px solid #2563eb',
                      padding: '0 12px',
                      fontSize: '13.5px',
                      outline: 'none'
                    }}
                  />
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    placeholder="Email Address"
                    style={{
                      height: '40px',
                      borderRadius: '10px',
                      border: '1.5px solid #2563eb',
                      padding: '0 12px',
                      fontSize: '13.5px',
                      outline: 'none'
                    }}
                  />
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(false)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '8px',
                        background: '#e2e8f0',
                        color: '#475569',
                        fontWeight: 600,
                        fontSize: '13px',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      style={{
                        padding: '6px 16px',
                        borderRadius: '8px',
                        background: '#2563eb',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: '13px',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Save Profile
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  className="btn-edit-profile"
                  onClick={() => setIsEditingProfile(true)}
                >
                  <Edit3 size={15} />
                  <span>Edit Personal Details</span>
                </button>
              )}
            </div>

            {/* Active Budget Plan Card */}
            <div className="active-plan-card">
              <div className="plan-card-top-row">
                <span className="plan-section-title">Active Budget Plan</span>
                <span className="plan-active-rule-pill">Active Rule</span>
              </div>

              <div className="plan-strategy-row">
                <div>
                  <div className="strategy-label">Current Strategy</div>
                  <div className="strategy-name">{ruleName}</div>
                </div>
                <div>
                  <div className="strategy-income-sub">BASELINE INCOME</div>
                  <div className="strategy-income-val">₹{formatNumber(income)} <span style={{ fontSize: '12px', color: '#64748b' }}>/ mo</span></div>
                </div>
              </div>

              {/* Progress Bar with consistent category colors */}
              <div className="plan-breakdown-bar">
                <div style={{ width: `${needsCat.pct}%`, background: '#2563eb' }} title={`Needs: ${needsCat.pct}%`}></div>
                <div style={{ width: `${savingsCat.pct}%`, background: '#10b981' }} title={`Savings: ${savingsCat.pct}%`}></div>
                <div style={{ width: `${wantsCat.pct}%`, background: '#f59e0b' }} title={`Wants: ${wantsCat.pct}%`}></div>
                <div style={{ width: `${emergencyCat.pct}%`, background: '#8b5cf6' }} title={`Emergency: ${emergencyCat.pct}%`}></div>
                <div style={{ width: `${flexCat.pct}%`, background: '#06b6d4' }} title={`Buffer: ${flexCat.pct}%`}></div>
              </div>

              {/* Legend with matching category color dots */}
              <div className="plan-legend-grid">
                <div className="legend-dot-chip">
                  <span className="legend-color-dot" style={{ background: '#2563eb' }}></span>
                  <span>Needs: <strong>{needsCat.pct}%</strong> (₹{formatNumber(needsCat.amount)})</span>
                </div>
                <div className="legend-dot-chip">
                  <span className="legend-color-dot" style={{ background: '#10b981' }}></span>
                  <span>Savings: <strong>{savingsCat.pct}%</strong> (₹{formatNumber(savingsCat.amount)})</span>
                </div>
                <div className="legend-dot-chip">
                  <span className="legend-color-dot" style={{ background: '#f59e0b' }}></span>
                  <span>Wants: <strong>{wantsCat.pct}%</strong> (₹{formatNumber(wantsCat.amount)})</span>
                </div>
                <div className="legend-dot-chip">
                  <span className="legend-color-dot" style={{ background: '#8b5cf6' }}></span>
                  <span>Emergency: <strong>{emergencyCat.pct}%</strong> (₹{formatNumber(emergencyCat.amount)})</span>
                </div>
                <div className="legend-dot-chip">
                  <span className="legend-color-dot" style={{ background: '#06b6d4' }}></span>
                  <span>Buffer: <strong>{flexCat.pct}%</strong> (₹{formatNumber(flexCat.amount)})</span>
                </div>
              </div>

              {/* Actions */}
              <div className="plan-card-actions">
                <button
                  type="button"
                  className="btn-plan-action-dark"
                  onClick={onEditPlan}
                >
                  <Sliders size={16} />
                  <span>Edit Money Plan</span>
                </button>

                <button
                  type="button"
                  className="btn-plan-action-light"
                  onClick={onSwitchRule || onEditPlan}
                >
                  <Repeat size={15} />
                  <span>Switch</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Preferences, Security, Logout & Compliance */}
          <div className="settings-right-col">
            
            {/* Preferences & Security Card */}
            <div className="preferences-card">
              <h2 className="preferences-title">Preferences & Security</h2>

              {/* Theme Mode: Dark & White Mode */}
              <div 
                id="btn-settings-toggle-theme"
                className="preference-row-item" 
                onClick={onToggleTheme}
                title="Toggle between Dark and Light mode"
              >
                <div className="pref-left-group">
                  <div className="pref-icon-box" style={{
                    backgroundColor: theme === 'dark' ? '#1e293b' : '#eff6ff',
                    color: theme === 'dark' ? '#f59e0b' : '#2563eb'
                  }}>
                    {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                  </div>
                  <div className="pref-text-group">
                    <span className="pref-label-text">Theme Appearance</span>
                    <span className="pref-sub-text">
                      {theme === 'dark' ? 'Dark Mode (Midnight)' : 'White / Light Mode (Clean)'}
                    </span>
                  </div>
                </div>

                <div className="pref-right-group" onClick={(e) => e.stopPropagation()}>
                  <div 
                    className={`toggle-switch-wrap ${theme === 'dark' ? 'active' : ''}`}
                    onClick={onToggleTheme}
                    role="switch"
                    aria-checked={theme === 'dark'}
                    aria-label="Toggle Theme Mode"
                  >
                    <div className="toggle-slider-circle"></div>
                  </div>
                </div>
              </div>

              {/* Currency Format */}
              <div className="preference-row-item" onClick={() => setShowCurrencyModal(true)}>
                <div className="pref-left-group">
                  <div className="pref-icon-box">
                    <IndianRupee size={20} />
                  </div>
                  <div className="pref-text-group">
                    <span className="pref-label-text">Currency Format</span>
                    <span className="pref-sub-text">Default transaction display</span>
                  </div>
                </div>

                <div className="pref-right-group">
                  <span>{selectedCurrency}</span>
                  <ChevronRight size={16} />
                </div>
              </div>

              {/* Monthly Reminders */}
              <div className="preference-row-item" onClick={handleToggleReminders}>
                <div className="pref-left-group">
                  <div className="pref-icon-box">
                    <Bell size={20} />
                  </div>
                  <div className="pref-text-group">
                    <span className="pref-label-text">Monthly Reminders</span>
                    <span className="pref-sub-text">Planning prompt on 1st of month</span>
                  </div>
                </div>

                <div className="pref-right-group" onClick={(e) => e.stopPropagation()}>
                  <div 
                    className={`toggle-switch-wrap ${monthlyReminders ? 'active' : ''}`}
                    onClick={handleToggleReminders}
                    role="switch"
                    aria-checked={monthlyReminders}
                  >
                    <div className="toggle-slider-circle"></div>
                  </div>
                </div>
              </div>

              {/* Export My Plan Data */}
              <div className="preference-row-item" onClick={handleExportData}>
                <div className="pref-left-group">
                  <div className="pref-icon-box">
                    <Download size={20} />
                  </div>
                  <div className="pref-text-group">
                    <span className="pref-label-text">Export My Plan Data</span>
                    <span className="pref-sub-text">Download CSV / JSON backup</span>
                  </div>
                </div>

                <div className="pref-right-group">
                  <ChevronRight size={16} />
                </div>
              </div>

              {/* Privacy & RBI Compliance */}
              <div className="preference-row-item" onClick={() => setShowComplianceModal(true)}>
                <div className="pref-left-group">
                  <div className="pref-icon-box">
                    <ShieldCheck size={20} />
                  </div>
                  <div className="pref-text-group">
                    <span className="pref-label-text">Privacy & RBI Compliance</span>
                    <span className="pref-sub-text">Data localized in India, AA security</span>
                  </div>
                </div>

                <div className="pref-right-group">
                  <ChevronRight size={16} />
                </div>
              </div>

            </div>

            {/* Log Out CTA Card */}
            <button
              id="btn-settings-logout"
              type="button"
              className="btn-logout-full"
              onClick={onLogout}
            >
              <LogOut size={18} />
              <span>Log Out</span>
            </button>

            {/* App Footer */}
            <div className="settings-app-footer">
              <strong>Smart Money Manager v1.0.0 (MVP)</strong>
              <span>Encrypted & Secure • Local Storage Active</span>
            </div>

          </div>

        </div>
      </main>

      {/* Floating Bottom Tab Bar for Mobile Navigation */}
      <nav className="bottom-tab-bar" aria-label="Mobile Navigation">
        <div className="tab-nav-item" onClick={() => onNavigate('dashboard')}>
          <Home size={20} />
          <span>Home</span>
        </div>

        <div className="tab-nav-item" onClick={() => onNavigate('analysis')}>
          <TrendingUp size={20} />
          <span>Analysis</span>
        </div>

        <div className="tab-nav-item" onClick={() => onNavigate('customize')}>
          <Wallet size={20} />
          <span>Plan</span>
        </div>

        <div className="tab-nav-item active">
          <Settings size={20} />
          <span>Settings</span>
        </div>
      </nav>

      {/* Currency Selection Modal */}
      {showCurrencyModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            padding: '24px',
            maxWidth: '380px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '17px', color: '#0f172a' }}>Select Display Currency</strong>
              <button 
                type="button" 
                onClick={() => setShowCurrencyModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
              >
                <X size={20} />
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['Indian Rupee (₹)', 'US Dollar ($)', 'Euro (€)', 'British Pound (£)'].map((curr) => (
                <div
                  key={curr}
                  onClick={() => {
                    setSelectedCurrency(curr);
                    setShowCurrencyModal(false);
                    showToast(`Currency format updated to ${curr}`);
                  }}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1px solid',
                    borderColor: selectedCurrency === curr ? '#2563eb' : '#e2e8f0',
                    background: selectedCurrency === curr ? '#eff6ff' : '#ffffff',
                    color: selectedCurrency === curr ? '#2563eb' : '#0f172a',
                    fontWeight: selectedCurrency === curr ? 700 : 500,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{curr}</span>
                  {selectedCurrency === curr && <Check size={18} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* RBI Compliance & Privacy Modal */}
      {showComplianceModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            padding: '26px',
            maxWidth: '440px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: '#ecfdf5',
                color: '#059669',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Shield size={20} />
              </div>
              <strong style={{ fontSize: '17px', color: '#0f172a' }}>Privacy & RBI Guidelines</strong>
            </div>

            <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.55' }}>
              Smart Money Manager operates under a <strong>zero-knowledge privacy principle</strong>:
            </p>

            <ul style={{ fontSize: '13px', color: '#334155', lineHeight: '1.6', paddingLeft: '18px' }}>
              <li>All financial figures are stored locally on your device or in encrypted personal storage.</li>
              <li>We never sell, broker, or scrape your banking information.</li>
              <li>Complies with Reserve Bank of India (RBI) Account Aggregator (AA) framework principles.</li>
            </ul>

            <button
              type="button"
              onClick={() => setShowComplianceModal(false)}
              style={{
                marginTop: '6px',
                height: '42px',
                borderRadius: '12px',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '13.5px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Understood
            </button>
          </div>
        </div>
      )}

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '80px',
          right: '24px',
          maxWidth: '380px',
          backgroundColor: '#ffffff',
          color: '#0f172a',
          padding: '14px 18px',
          borderRadius: '14px',
          border: '1px solid #bfdbfe',
          boxShadow: '0 16px 32px rgba(37, 99, 235, 0.15)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          zIndex: 999,
          animation: 'slideUp 0.2s ease-out'
        }}>
          <CheckCircle2 size={18} color="#059669" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '13px', color: '#1e293b', fontWeight: 600 }}>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
