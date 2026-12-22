import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import FormField from '../../components/FormField';
import './Auth.css';

export default function LoginScreen({ onLoginSuccess, onNavigateToSignUp, onBackToHome }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleUseDemo = () => {
    setEmail('deepak@example.com');
    setPassword('demo1234');
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!password) {
      nextErrors.password = 'Enter your password.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onLoginSuccess({
      email: email.trim(),
      name: email.trim().split('@')[0] || 'User',
      isLoggedIn: true,
    });
  };

  return (
    <div className="auth-page">
      <PageHeader onBack={onBackToHome} backLabel="Back to home" onBrandClick={onBackToHome} />

      <main className="auth-main">
        <section className="auth-card" aria-labelledby="login-heading">
          <div className="auth-header">
            <h1 id="login-heading" className="auth-title">
              Welcome back
            </h1>
            <p className="auth-subtitle">Log in to continue to your monthly budget plan.</p>
          </div>

          <div className="auth-demo-notice">
            <span>Demo mode (local session only, no backend)</span>
            <Button variant="secondary" size="sm" onClick={handleUseDemo}>
              Fill demo
            </Button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <FormField
              id="login-email"
              label="Email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              error={errors.email}
            />

            <FormField
              id="login-password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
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

            <Button id="btn-login-submit" type="submit" variant="primary" fullWidth>
              Log in
            </Button>
          </form>

          <div className="auth-footer">
            <span>New to Smart Money?</span>
            <button type="button" className="auth-link-btn" onClick={onNavigateToSignUp}>
              Create an account
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
