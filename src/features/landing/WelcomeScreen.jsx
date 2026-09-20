import React, { useState } from 'react';
import './WelcomeScreen.css';
import { 
  ShieldCheck, 
  Home, 
  TrendingUp, 
  Coffee, 
  Shield, 
  MoreHorizontal, 
  Lock, 
  MessageSquareText, 
  SlidersHorizontal, 
  ArrowRight,
  Menu,
  X,
  Sparkles,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export default function WelcomeScreen({ onGetStarted, onLogin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sampleSalary, setSampleSalary] = useState(30000);

  // Calculate live amounts based on sample salary
  const formatINR = (amt) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amt);
  };

  const allocationItems = [
    {
      id: 'needs',
      title: 'Needs',
      desc: 'Rent, utilities & groceries',
      percentage: 50,
      amount: Math.round(sampleSalary * 0.5),
      icon: Home,
      iconTheme: 'theme-blue',
    },
    {
      id: 'savings',
      title: 'Savings & Wealth',
      desc: 'Investments & index funds',
      percentage: 20,
      amount: Math.round(sampleSalary * 0.2),
      icon: TrendingUp,
      iconTheme: 'theme-emerald',
    },
    {
      id: 'wants',
      title: 'Wants & Leisure',
      desc: 'Dining, trips & gadgets',
      percentage: 15,
      amount: Math.round(sampleSalary * 0.15),
      icon: Coffee,
      iconTheme: 'theme-amber',
    },
    {
      id: 'emergency',
      title: 'Emergency Cushion',
      desc: 'Liquid high-yield safety fund',
      percentage: 10,
      amount: Math.round(sampleSalary * 0.1),
      icon: Shield,
      iconTheme: 'theme-purple',
    },
    {
      id: 'flex',
      title: 'Flex / Other',
      desc: 'Spontaneous small expenses',
      percentage: 5,
      amount: Math.round(sampleSalary * 0.05),
      icon: MoreHorizontal,
      iconTheme: 'theme-cyan',
    },
  ];

  const valueProps = [
    {
      id: 'privacy',
      title: '100% Private & Secure',
      desc: 'Bank-grade encryption',
      detail: 'Your financial data is private and never sold to third parties.',
      icon: Lock,
    },
    {
      id: 'jargon',
      title: 'No Jargon',
      desc: 'Plain English guidance',
      detail: 'No complicated financial terms. Clear, stress-free money plans.',
      icon: MessageSquareText,
    },
    {
      id: 'custom',
      title: 'Custom Rules',
      desc: 'Built for your pace',
      detail: 'Use 50/30/20 as a foundation, then easily tweak every percentage.',
      icon: SlidersHorizontal,
    },
  ];

  const salaryPresets = [20000, 30000, 45000, 60000];

  return (
    <div className="website-landing-wrapper">
      {/* Global Responsive Navigation Bar */}
      <header className="website-navbar">
        <div className="site-container navbar-inner">
          <div className="brand-badge-group">
            <div className="brand-logo-icon">
              <span>₹</span>
            </div>
            <div className="brand-title-text">
              <span className="brand-name">Smart Money</span>
              <span className="brand-subtext">MANAGER</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav-links" aria-label="Main Navigation">
            <a href="#how-it-works" className="nav-link">How It Works</a>
            <a href="#blueprint" className="nav-link">50/30/20 Rule</a>
            <a href="#features" className="nav-link">Features</a>
            <a href="#security" className="nav-link">Security</a>
          </nav>

          {/* Right Action Group */}
          <div className="navbar-action-group">
            <div className="encrypted-badge">
              <ShieldCheck size={14} className="encrypted-icon" />
              <span>256-bit Secure</span>
            </div>

            <button 
              id="nav-btn-login"
              type="button" 
              className="btn-nav-login"
              onClick={onLogin}
            >
              Log In
            </button>

            <button 
              id="nav-btn-start"
              type="button" 
              className="btn-nav-primary"
              onClick={onGetStarted}
            >
              <span>Get Started</span>
              <ArrowRight size={15} strokeWidth={2.4} />
            </button>

            {/* Mobile Menu Hamburger */}
            <button 
              type="button" 
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <a href="#how-it-works" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
            <a href="#blueprint" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>50/30/20 Blueprint</a>
            <a href="#features" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#security" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Security</a>
            <div className="mobile-nav-actions">
              <button 
                type="button" 
                className="btn-secondary-action full-width"
                onClick={() => { setMobileMenuOpen(false); onLogin(); }}
              >
                Log In
              </button>
              <button 
                type="button" 
                className="btn-primary-action full-width"
                onClick={() => { setMobileMenuOpen(false); onGetStarted(); }}
              >
                <span>Get Started</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="hero">
        <div className="site-container hero-grid">
          {/* Left Column: Value Prop & CTAs */}
          <div className="hero-content">
            <div className="zero-stress-pill">
              <span className="pill-dot"></span>
              <span>ZERO STRESS BUDGETING</span>
            </div>

            <h1 className="hero-headline">
              Manage your money with a plan that works for you.
            </h1>

            <p className="hero-subtext">
              Tell us about your income and expenses. We'll help you create a simple, stress-free monthly money plan in under two minutes.
            </p>

            {/* Quick Interactive Salary Simulator Bar */}
            <div className="salary-simulator-card">
              <div className="sim-header">
                <span className="sim-label">Simulate Take-Home Monthly Pay:</span>
                <span className="sim-amount">{formatINR(sampleSalary)}</span>
              </div>
              <div className="sim-presets">
                {salaryPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`preset-chip ${sampleSalary === preset ? 'active' : ''}`}
                    onClick={() => setSampleSalary(preset)}
                  >
                    ₹{preset / 1000}k
                  </button>
                ))}
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="hero-actions-row">
              <button 
                id="btn-get-started" 
                className="btn-primary-action"
                onClick={onGetStarted}
                type="button"
              >
                <span>Get Started</span>
                <ArrowRight size={18} strokeWidth={2.4} />
              </button>

              <button 
                id="btn-login" 
                className="btn-secondary-action"
                onClick={onLogin}
                type="button"
              >
                Log In
              </button>
            </div>

            <div className="trust-indicator-row">
              <span className="trust-item"><CheckCircle size={14} color="#10b981" /> No Credit Card Required</span>
              <span className="trust-item"><CheckCircle size={14} color="#10b981" /> RBI Guidelines Compliant</span>
              <span className="trust-item"><CheckCircle size={14} color="#10b981" /> 100% Free for Beginners</span>
            </div>
          </div>

          {/* Right Column: Dynamic Blueprint Card */}
          <div className="hero-visual" id="blueprint">
            <div className="blueprint-card" aria-label="Monthly income flow blueprint">
              <div className="blueprint-header">
                <div className="blueprint-label-group">
                  <span className="blueprint-tag">DYNAMIC BLUEPRINT</span>
                  <h2 className="blueprint-title">Monthly Income Flow</h2>
                </div>
                <div className="balanced-pill">
                  <span>100% Balanced</span>
                </div>
              </div>

              {/* Segmented Flow Bar */}
              <div className="segmented-flow-bar" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
                <div className="bar-segment seg-needs" style={{ width: '50%' }} title="Needs: 50%"></div>
                <div className="bar-segment seg-savings" style={{ width: '20%' }} title="Savings: 20%"></div>
                <div className="bar-segment seg-wants" style={{ width: '15%' }} title="Wants: 15%"></div>
                <div className="bar-segment seg-emergency" style={{ width: '10%' }} title="Emergency: 10%"></div>
                <div className="bar-segment seg-flex" style={{ width: '5%' }} title="Flex: 5%"></div>
              </div>

              {/* Allocation Rows with Live Calculations */}
              <div className="allocation-list">
                {allocationItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={item.id} className="allocation-item">
                      <div className={`alloc-icon-wrap ${item.iconTheme}`}>
                        <IconComponent size={18} strokeWidth={2.2} />
                      </div>
                      <div className="alloc-info">
                        <div className="alloc-title">{item.title}</div>
                        <div className="alloc-desc">{item.desc}</div>
                      </div>
                      <div className="alloc-figures">
                        <span className="alloc-amount">{formatINR(item.amount)}</span>
                        <span className="alloc-percent">{item.percentage}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="blueprint-footer-note">
                <span>Total Monthly Allocation: <strong>{formatINR(sampleSalary)}</strong></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="features-section" id="features">
        <div className="site-container">
          <div className="section-header-center">
            <span className="section-badge">DESIGNED FOR PEACE OF MIND</span>
            <h2 className="section-title">Budgeting built for real life, not spreadsheets.</h2>
          </div>

          <div className="value-props-grid">
            {valueProps.map((prop) => {
              const PropIcon = prop.icon;
              return (
                <div key={prop.id} className="value-prop-card">
                  <div className="prop-icon-circle">
                    <PropIcon size={22} strokeWidth={2.2} />
                  </div>
                  <h3 className="prop-title">{prop.title}</h3>
                  <div className="prop-desc">{prop.desc}</div>
                  <p className="prop-detail">{prop.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section" id="how-it-works">
        <div className="site-container">
          <div className="section-header-center">
            <span className="section-badge">SIMPLE 4-STEP JOURNEY</span>
            <h2 className="section-title">From salary to a clear money plan in 2 minutes</h2>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <h4 className="step-title">Enter Income</h4>
              <p className="step-text">Input your monthly take-home salary. Fast presets available.</p>
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <h4 className="step-title">Fixed Expenses</h4>
              <p className="step-text">Identify rent, utilities, and groceries to secure your essentials.</p>
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <h4 className="step-title">Pick Priority</h4>
              <p className="step-text">Choose whether to prioritize savings, debt clearance, or balance.</p>
            </div>
            <div className="step-card">
              <div className="step-number">04</div>
              <h4 className="step-title">Get & Tweak Plan</h4>
              <p className="step-text">Receive your customized 50/30/20 blueprint and adjust sliders anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Trust Footer */}
      <footer className="website-footer" id="security">
        <div className="site-container footer-content">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="brand-badge-group">
                <div className="brand-logo-icon">
                  <span>₹</span>
                </div>
                <div className="brand-title-text">
                  <span className="brand-name">Smart Money</span>
                  <span className="brand-subtext">MANAGER</span>
                </div>
              </div>
              <p className="footer-tagline">
                Personal money management made simple, private, and stress-free.
              </p>
            </div>

            <div className="footer-badges">
              <div className="footer-badge-item">
                <ShieldCheck size={18} color="#2563eb" />
                <span>256-bit Local Encryption</span>
              </div>
              <div className="footer-badge-item">
                <CheckCircle size={18} color="#10b981" />
                <span>RBI Compliance Aligned</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Smart Money Manager. Built for young professionals & students.</p>
            <div className="footer-links">
              <span className="footer-link">Privacy-First</span>
              <span className="footer-link">No Financial Jargon</span>
              <span className="footer-link">Zero Data Selling</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
