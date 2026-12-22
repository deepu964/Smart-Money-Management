import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import FormField from '../../components/FormField';
import './Auth.css';

export default function SignUpScreen({ onSignUpSuccess, onNavigateToLogin, onBackToHome }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Enter your name.';
    }
    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSignUpSuccess({
      name: fullName.trim(),
      email: email.trim(),
      isLoggedIn: true,
    });
  };

  return (
    <div className="auth-page">
      <PageHeader onBack={onBackToHome} backLabel="Back to home" onBrandClick={onBackToHome} />

      <main className="auth-main">
        <section className="auth-card" aria-labelledby="signup-heading">
          <div className="auth-header">
            <h1 id="signup-heading" className="auth-title">
              Create your account
            </h1>
            <p className="auth-subtitle">Set up your profile to start building your monthly plan.</p>
          </div>

          <div className="auth-demo-notice">
            <span>Demo mode: details stay in this browser session only.</span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <FormField
              id="signup-name"
              label="Full name"
              type="text"
              placeholder="e.g. Deepak Sharma"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
              error={errors.fullName}
            />

            <FormField
              id="signup-email"
              label="Email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              error={errors.email}
            />

            <FormField
              id="signup-password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              helperText="Use at least 6 characters."
              error={errors.password}
              rightAction={
                <button
                  type="button"
                  className="v12-field-right-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />

            <FormField
              id="signup-confirm-password"
              label="Confirm password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              error={errors.confirmPassword}
            />

            <Button id="btn-signup-submit" type="submit" variant="primary" fullWidth>
              Create account
            </Button>
          </form>

          <div className="auth-footer">
            <span>Already have an account?</span>
            <button type="button" className="auth-link-btn" onClick={onNavigateToLogin}>
              Log in
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
