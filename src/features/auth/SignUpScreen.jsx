import React, { useState } from 'react';
import './Auth.css';
import {
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  Building2,
  Shield
} from 'lucide-react';

export default function SignUpScreen({ onSignUpSuccess, onNavigateToLogin, onBackToHome }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Password strength calculation
  const getPasswordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  };

  const strengthScore = getPasswordStrength();
  const strengthLabels = ['Too short', 'Weak', 'Good', 'Strong'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    if (!agreedToTerms) {
      setErrorMsg('Please accept the Terms of Service to continue.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSignUpSuccess({
        name: fullName,
        email: email,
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

      {/* Main Sign Up Card */}
      <main className="auth-main-container">
        <div className="auth-card-container">
          {/* Step 1 of 3 Indicator */}
          <div className="signup-stepper-row">
            <div className="stepper-badge">
              <span className="stepper-number-circle">1</span>
              <span>STEP 1 OF 3</span>
            </div>
            <div className="stepper-segments">
              <span className="step-seg active"></span>
              <span className="step-seg"></span>
              <span className="step-seg"></span>
            </div>
          </div>

          {/* Heading */}
          <div className="auth-header-group">
            <h1 className="auth-heading">Create your account</h1>
            <p className="auth-subheading">
              Start with a simple, tailored plan for your salary in 3 easy steps.
            </p>
          </div>

          {/* Form */}
          <form className="auth-form" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="signup-name" className="form-label">Full Name</label>
                <span className="form-sublabel">Legal name</span>
              </div>
              <div className="input-icon-wrapper">
                <User size={17} className="input-left-icon" />
                <input
                  id="signup-name"
                  type="text"
                  className={`auth-input ${errorMsg && !fullName ? 'has-error' : ''}`}
                  placeholder="Deepak Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                />
              </div>
              <span className="form-helper-text">As stated on your official tax or bank ID</span>
            </div>

            {/* Email */}
            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="signup-email" className="form-label">Work or Personal Email</label>
              </div>
              <div className="input-icon-wrapper">
                <Mail size={17} className="input-left-icon" />
                <input
                  id="signup-email"
                  type="email"
                  className={`auth-input ${errorMsg && !email ? 'has-error' : ''}`}
                  placeholder="deepak@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
              <span className="form-helper-text">We'll send your salary plan breakdown here</span>
            </div>

            {/* Password */}
            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="signup-password" className="form-label">Password</label>
                {password && (
                  <span className="form-sublabel" style={{ color: strengthScore >= 3 ? '#10b981' : '#f59e0b', fontWeight: 600 }}>
                    {strengthLabels[strengthScore - 1] || 'Too short'}
                  </span>
                )}
              </div>
              <div className="input-icon-wrapper">
                <Lock size={17} className="input-left-icon" />
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`auth-input ${errorMsg && password.length < 6 ? 'has-error' : ''}`}
                  placeholder="Enter at least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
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

              {/* Password strength 4-segment bar */}
              <div className="password-strength-bar">
                <span className={`strength-segment ${strengthScore >= 1 ? `active level-${strengthScore}` : ''}`}></span>
                <span className={`strength-segment ${strengthScore >= 2 ? `active level-${strengthScore}` : ''}`}></span>
                <span className={`strength-segment ${strengthScore >= 3 ? `active level-${strengthScore}` : ''}`}></span>
                <span className={`strength-segment ${strengthScore >= 4 ? `active level-${strengthScore}` : ''}`}></span>
              </div>
              <span className="form-helper-text">Include 8+ characters with a mixture of letters & numbers</span>
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="signup-confirm-password" className="form-label">Confirm Password</label>
              </div>
              <div className="input-icon-wrapper">
                <ShieldCheck size={17} className="input-left-icon" />
                <input
                  id="signup-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`auth-input ${errorMsg && confirmPassword !== password ? 'has-error' : ''}`}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                />
              </div>
            </div>

            {/* Instant Budget Architecture Callout */}
            <div className="budget-architecture-card">
              <div className="arch-icon-box">
                <Sparkles size={18} />
              </div>
              <div className="arch-text-group">
                <div className="arch-title">Instant Budget Architecture</div>
                <div className="arch-desc">Smart Money will auto-split your pay into 50/30/20</div>
              </div>
            </div>

            {/* Terms Checkbox */}
            <label className="terms-checkbox-label">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
              />
              <span>
                I agree to the <strong style={{ color: '#2563eb' }}>Terms of Service</strong> & <strong style={{ color: '#2563eb' }}>Privacy Policy</strong>. We keep your banking metadata encrypted.
              </span>
            </label>

            {/* Error Message */}
            {errorMsg && (
              <div className="form-error-msg">{errorMsg}</div>
            )}

            {/* Submit Button */}
            <button
              id="btn-signup-submit"
              type="submit"
              className="btn-auth-submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight size={18} strokeWidth={2.4} />
                </>
              )}
            </button>
          </form>

          {/* Trust Row */}
          <div className="auth-trust-row">
            <span className="trust-item-pill">
              <Shield size={14} color="#2563eb" /> 256-BIT ENCRYPTED
            </span>
            <span>•</span>
            <span className="trust-item-pill">
              <Building2 size={14} color="#10b981" /> RBI COMPLIANT
            </span>
          </div>

          {/* Switch to Login */}
          <div className="auth-switch-footer">
            <span>Already have an account?</span>
            <span
              className="auth-switch-link"
              onClick={onNavigateToLogin}
            >
              Log In
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
