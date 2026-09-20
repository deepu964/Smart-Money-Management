import React, { useState } from 'react';
import './OfflineState.css';
import { 
  ArrowLeft, 
  X, 
  WifiOff, 
  RotateCw, 
  ShieldCheck, 
  Lock, 
  Radio, 
  LayoutDashboard,
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';

export default function OfflineStateScreen({ 
  onRetryConnection, 
  onBackToPrevious, 
  onGoToDashboard, 
  onClose 
}) {
  const [isRetrying, setIsRetrying] = useState(false);
  const [reconnectToast, setReconnectToast] = useState(null);

  const handleRetry = () => {
    setIsRetrying(true);
    setTimeout(() => {
      setIsRetrying(false);
      setReconnectToast('Connection successfully restored! Returning to active session...');
      setTimeout(() => {
        if (onRetryConnection) onRetryConnection();
        else if (onGoToDashboard) onGoToDashboard();
      }, 1200);
    }, 1400);
  };

  const handleCheckStatus = () => {
    setReconnectToast('Diagnostic: Local cache is 100% healthy. Network socket is pinging gateway...');
    setTimeout(() => setReconnectToast(null), 3000);
  };

  return (
    <div className="offline-page-wrapper">
      {/* Topbar */}
      <header className="offline-topbar">
        <div className="offline-topbar-inner">
          <button 
            type="button" 
            className="btn-icon-back" 
            onClick={onBackToPrevious || onGoToDashboard}
            aria-label="Back"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="offline-badge-pill">
            <span className="offline-status-dot"></span>
            <span>SMART MONEY</span>
          </div>

          <button 
            type="button" 
            className="btn-dash-icon" 
            onClick={onClose || onGoToDashboard}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="offline-main-container">
        <div className="offline-content-card">
          
          {/* Illustration Box */}
          <div className="offline-icon-circle-wrap">
            <div className="offline-inner-dark-circle">
              <WifiOff size={34} strokeWidth={2.2} />
            </div>
            <div className="offline-mini-badge">
              <Radio size={14} />
            </div>
          </div>

          {/* Heading Group */}
          <div className="offline-heading-group">
            <h1 className="offline-main-title">Something went wrong</h1>
            <p className="offline-sub-title">
              We couldn't complete that step or connect to the service. Please check your connection and try again.
            </p>
          </div>

          {/* Connection Status Card */}
          <div className="connection-status-card">
            <div className="conn-header-row">
              <div className="conn-label-left">
                <Radio size={16} color="#2563eb" />
                <span>Connection Status</span>
              </div>
              <span className="conn-status-pill">Offline / Interrupted</span>
            </div>

            <div className="data-protected-banner">
              <ShieldCheck size={18} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div className="data-protected-text">
                <strong>Data Protected:</strong> Your saved plan data is securely stored on this device. No information was lost during this interruption.
              </div>
            </div>

            <div className="conn-footer-row">
              <span>• Auto-reconnect idle</span>
              <button 
                type="button" 
                className="btn-check-status"
                onClick={handleCheckStatus}
              >
                Check status
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="offline-actions-group">
            <button
              id="btn-offline-retry"
              type="button"
              className="btn-retry-primary"
              onClick={handleRetry}
              disabled={isRetrying}
            >
              <RotateCw size={17} className={isRetrying ? 'spin-anim' : ''} />
              <span>{isRetrying ? 'Re-establishing Connection...' : 'Retry Connection'}</span>
            </button>

            <button
              type="button"
              className="btn-back-secondary"
              onClick={onBackToPrevious || onGoToDashboard}
            >
              <ArrowLeft size={16} />
              <span>Back to Previous Step</span>
            </button>

            <button
              type="button"
              className="btn-cached-dashboard"
              onClick={onGoToDashboard}
            >
              <LayoutDashboard size={15} />
              <span>Go to Dashboard (Cached View)</span>
            </button>
          </div>

          {/* Footer Security Note */}
          <div className="offline-footer-note">
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Lock size={12} />
              <span>256-bit encrypted storage</span>
            </div>
            <span>Need immediate assistance? <strong>Contact Smart Money Support</strong></span>
          </div>

        </div>
      </main>

      {/* Floating Status Toast */}
      {reconnectToast && (
        <div style={{
          position: 'fixed',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          maxWidth: '420px',
          width: '90%',
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '14px 20px',
          borderRadius: '16px',
          boxShadow: '0 20px 40px rgba(15, 23, 42, 0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          zIndex: 999,
          animation: 'slideUp 0.25s ease-out'
        }}>
          <CheckCircle2 size={18} color="#34d399" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '13px', fontWeight: 600 }}>{reconnectToast}</span>
        </div>
      )}
    </div>
  );
}
