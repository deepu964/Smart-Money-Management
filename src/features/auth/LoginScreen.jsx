import React, { useState } from 'react';
import './Auth.css';
import { 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft,
  AtSign, 
  KeyRound, 
  Eye, 
  EyeOff, 
  Zap, 
  TrendingUp,
  Fingerprint
} from 'lucide-react';

export default function LoginScreen({ onLoginSuccess, onNavigateToSignUp, onBackToHome }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Auto-fill prototype demo credentials
  const handleAutoFill = () => {
    setEmail('deepak@example.com');
    setPassword('financialSecurity@2025');
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim()) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (!password) {
      setErrorMsg('Please enter your password.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        email: email,
        name: email.split('@')[0] || 'Deepak',
        isLoggedIn: true
      });
    }, 600);
  };

  return (
    <div className="auth-page-wrapper">
      {/* Top Navbar */}
      <header className="auth-topbar">
        <div className="site-container auth-topbar-inner">
          <button 
            type="button" 
            className="auth-back-btn" 
            onClick={onBackToHome}
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>

          <div className="brand-badge-group" onClick={onBackToHome}>
            <div className="brand-logo-icon">
              <span>₹</span>
            </div>
            <div className="brand-title-text">
              <span className="brand-name">Smart Money</span>
              <span className="brand-subtext">MANAGER</span>
            </div>
          </div>

          <div className="encrypted-badge">
            <ShieldCheck size={14} className="encrypted-icon" />
            <span>256-bit Secure</span>
          </div>
        </div>
      </header>

      {/* Main Login Card */}
      <main className="auth-main-container">
        <div className="auth-card-container">
          {/* Active Cycle Badge */}
          <div className="login-cycle-banner">
            <div className="cycle-banner-left">
              <div className="cycle-icon-box">
                <TrendingUp size={18} strokeWidth={2.2} />
              </div>
              <div>
                <div className="cycle-title">September Cycle Active</div>
                <div className="cycle-sub">₹14,280 planned savings track</div>
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="auth-header-group">
            <h1 className="auth-heading">Welcome back</h1>
            <p className="auth-subheading">
              Log in to check and manage your monthly money plan.
            </p>
          </div>

          {/* Form */}
          <form className="auth-form" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="login-email" className="form-label">Email address</label>
                <span className="form-sublabel">Corporate or Personal</span>
              </div>
              <div className="input-icon-wrapper">
                <AtSign size={17} className="input-left-icon" />
                <input
                  id="login-email"
                  type="email"
                  className={`auth-input ${errorMsg && !email ? 'has-error' : ''}`}
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="login-password" className="form-label">Password</label>
                <span 
                  className="form-link-action"
                  onClick={() => alert('Password reset instructions will be sent to your registered email.')}
                >
                  Forgot password?
                </span>
              </div>
              <div className="input-icon-wrapper">
                <KeyRound size={17} className="input-left-icon" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`auth-input ${errorMsg && !password ? 'has-error' : ''}`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="input-right-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="form-error-msg">{errorMsg}</div>
            )}

            {/* Quick Prototype Access */}
            <div className="demo-access-card">
              <div className="demo-access-info">
                <div className="demo-access-icon">
                  <Zap size={14} />
                </div>
                <div className="demo-access-text">
                  <strong>QUICK PROTOTYPE ACCESS</strong>
                  <span>Demo: deepak@example.com</span>
                </div>
              </div>
              <button
                type="button"
                className="btn-autofill"
                onClick={handleAutoFill}
              >
                Auto-fill →
              </button>
            </div>

            {/* Submit Button */}
            <button
              id="btn-login-submit"
              type="submit"
              className="btn-auth-submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <span>Logging In...</span>
              ) : (
                <>
                  <span>Log In</span>
                  <ArrowRight size={18} strokeWidth={2.4} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="auth-divider">
            <span>or continue with</span>
          </div>

          {/* Social Auth Grid */}
          <div className="social-auth-grid">
            <button
              type="button"
              className="btn-social-auth"
              onClick={() => handleAutoFill()}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>Google</span>
            </button>

            <button
              type="button"
              className="btn-social-auth"
              onClick={() => handleAutoFill()}
            >
              <Fingerprint size={18} color="#2563eb" />
              <span>Passkey</span>
            </button>
          </div>

          {/* Switch to Sign Up */}
          <div className="auth-switch-footer">
            <span>Don't have an account?</span>
            <span 
              className="auth-switch-link"
              onClick={onNavigateToSignUp}
            >
              Sign Up ↗
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
