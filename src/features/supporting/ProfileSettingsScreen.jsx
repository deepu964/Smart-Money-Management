import React, { useEffect, useRef, useState } from 'react';
import { Download, Home, LogOut, Moon, Settings, Sun, Trash2, TrendingUp, Wallet } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import FormField from '../../components/FormField';
import './ProfileSettings.css';

export default function ProfileSettingsScreen({
  user,
  onboardingData,
  savedPlan,
  theme = 'light',
  onToggleTheme,
  onUpdateUser,
  onClearBudgetData,
  onLogout,
  onNavigate,
}) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || 'Demo user');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [profileError, setProfileError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showClearDialog, setShowClearDialog] = useState(false);

  const clearTriggerRef = useRef(null);
  const cancelDialogRef = useRef(null);

  useEffect(() => {
    if (!showClearDialog) return undefined;
    cancelDialogRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowClearDialog(false);
        clearTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showClearDialog]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!editName.trim()) {
      setProfileError('Enter a display name.');
      return;
    }
    if (editEmail.trim() && !editEmail.includes('@')) {
      setProfileError('Enter a valid email address.');
      return;
    }

    onUpdateUser({ name: editName.trim(), email: editEmail.trim() });
    setProfileError('');
    setIsEditingProfile(false);
    setFeedback('Profile updated for this browser session.');
  };

  const handleExportData = () => {
    const payload = {
      app: 'Smart Money Manager v1.2.0',
      exportedAt: new Date().toISOString(),
      onboardingData,
      savedPlan,
    };
    const dataUri =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
    const anchor = document.createElement('a');
    anchor.setAttribute('href', dataUri);
    anchor.setAttribute('download', `smart-money-budget-${Date.now()}.json`);
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setFeedback('Budget data exported as JSON.');
  };

  const handleConfirmClear = () => {
    onClearBudgetData();
    setShowClearDialog(false);
    setFeedback('Local budget data cleared. Theme preference kept.');
    clearTriggerRef.current?.focus();
  };

  const handleCancelClear = () => {
    setShowClearDialog(false);
    clearTriggerRef.current?.focus();
  };

  const displayName = user?.name?.trim() || 'Demo user';
  const displayEmail = user?.email?.trim() || '';

  return (
    <div className="settings-page">
      <PageHeader onBack={() => onNavigate('dashboard')} backLabel="Back to dashboard" user={user} />

      <main className="settings-main">
        <h1 className="settings-title">Settings</h1>

        {feedback && (
          <div className="settings-feedback" role="status">
            {feedback}
          </div>
        )}

        {/* Section 1: Profile */}
        <section className="settings-card" aria-labelledby="settings-profile-heading">
          <h2 id="settings-profile-heading" className="settings-section-title">
            Profile
          </h2>
          <p className="settings-note">
            Demo authentication: profile details are local to this browser session.
          </p>

          {isEditingProfile ? (
            <form className="settings-form" onSubmit={handleSaveProfile} noValidate>
              <FormField
                id="settings-name"
                label="Display name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                error={profileError && !editName.trim() ? profileError : undefined}
              />
              <FormField
                id="settings-email"
                label="Email (optional)"
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                error={profileError && editName.trim() ? profileError : undefined}
              />
              <div className="settings-form-actions">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setIsEditingProfile(false);
                    setProfileError('');
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Save profile
                </Button>
              </div>
            </form>
          ) : (
            <div className="settings-profile-summary">
              <div>
                <div className="settings-user-name">{displayName}</div>
                {displayEmail && <div className="settings-user-email">{displayEmail}</div>}
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setEditName(displayName);
                  setEditEmail(displayEmail);
                  setIsEditingProfile(true);
                }}
              >
                Edit profile
              </Button>
            </div>
          )}
        </section>

        {/* Section 2: Preferences */}
        <section className="settings-card" aria-labelledby="settings-prefs-heading">
          <h2 id="settings-prefs-heading" className="settings-section-title">
            Preferences
          </h2>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">
                {theme === 'dark' ? 'Dark theme' : 'Light theme'}
              </div>
              <div className="settings-row-sub">Switch between light and dark appearance.</div>
            </div>
            <button
              id="btn-settings-toggle-theme"
              type="button"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label="Toggle dark theme"
              className={`settings-switch ${theme === 'dark' ? 'active' : ''}`}
              onClick={onToggleTheme}
            >
              <span className="settings-switch-thumb" />
            </button>
          </div>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">Currency</div>
              <div className="settings-row-sub">Indian Rupee (₹)</div>
            </div>
            {theme === 'dark' ? (
              <Moon size={18} aria-hidden="true" />
            ) : (
              <Sun size={18} aria-hidden="true" />
            )}
          </div>
        </section>

        {/* Section 3: Data and privacy */}
        <section className="settings-card" aria-labelledby="settings-data-heading">
          <h2 id="settings-data-heading" className="settings-section-title">
            Data and privacy
          </h2>
          <p className="settings-note">
            Your budget data is stored in this browser. No backend or bank account is connected.
          </p>

          <div className="settings-actions-row">
            <Button variant="secondary" onClick={handleExportData}>
              <Download size={16} aria-hidden="true" />
              <span>Export JSON</span>
            </Button>

            <button
              ref={clearTriggerRef}
              type="button"
              className="settings-danger-btn"
              onClick={() => setShowClearDialog(true)}
            >
              <Trash2 size={16} aria-hidden="true" />
              <span>Clear budget data</span>
            </button>

            <Button id="btn-settings-logout" variant="secondary" onClick={onLogout}>
              <LogOut size={16} aria-hidden="true" />
              <span>Log out</span>
            </Button>
          </div>
        </section>

        <div className="settings-version">Smart Money Manager · Version 1.2.0</div>
      </main>

      {showClearDialog && (
        <div className="settings-dialog-backdrop">
          <div
            className="settings-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-dialog-title"
          >
            <h2 id="clear-dialog-title" className="settings-dialog-title">
              Clear local budget data?
            </h2>
            <p className="settings-dialog-body">
              This removes your saved monthly budget and onboarding inputs from this browser. Your
              theme preference will remain unchanged.
            </p>
            <div className="settings-dialog-actions">
              <Button ref={cancelDialogRef} variant="secondary" size="sm" onClick={handleCancelClear}>
                Cancel
              </Button>
              <button
                type="button"
                className="settings-danger-btn"
                style={{ minHeight: '36px', padding: '0 12px', fontSize: '13px' }}
                onClick={handleConfirmClear}
              >
                Clear data
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="dash-bottom-nav" aria-label="Primary navigation">
        <button type="button" className="dash-nav-btn" onClick={() => onNavigate('dashboard')}>
          <Home size={18} />
          <span>Home</span>
        </button>
        <button type="button" className="dash-nav-btn" onClick={() => onNavigate('analysis')}>
          <TrendingUp size={18} />
          <span>Analysis</span>
        </button>
        <button type="button" className="dash-nav-btn" onClick={() => onNavigate('customize')}>
          <Wallet size={18} />
          <span>Plan</span>
        </button>
        <button type="button" className="dash-nav-btn active">
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </nav>
    </div>
  );
}
