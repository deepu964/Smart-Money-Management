import React from 'react';
import './EmptyState.css';
import { 
  ArrowRight, 
  Landmark, 
  PieChart, 
  ShieldCheck, 
  Shield, 
  ExternalLink,
  Edit3,
  Sparkles,
  Home,
  TrendingUp,
  Wallet,
  Settings,
  User
} from 'lucide-react';

export default function EmptyStateScreen({ 
  user,
  onCreatePlan, 
  onExploreSamplePlan,
  onNavigate 
}) {
  return (
    <div className="empty-page-wrapper">
      {/* Topbar */}
      <header className="empty-topbar">
        <div className="empty-topbar-inner">
          <div className="brand-badge-group">
            <div className="brand-logo-icon" style={{ width: '34px', height: '34px', fontSize: '18px' }}>
              <span>₹</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', lineHeight: '1.2' }}>Smart Money</span>
              <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.1em', color: '#64748b' }}>MANAGER</span>
            </div>
          </div>

          <div className="onboarding-user-avatar" title={user?.name || 'User'}>
            <User size={18} />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="empty-main-container">
        <div className="empty-content-card">
          
          {/* Document & Illustration Graphic */}
          <div className="empty-illustration-box">
            <div className="doc-sheet">
              <div className="doc-binder-dots">
                <span className="doc-dot"></span>
                <span className="doc-dot"></span>
                <span className="doc-dot"></span>
                <span className="doc-dot"></span>
              </div>
              <div className="doc-line-long"></div>
              <div className="doc-line-dashed"></div>
              <div className="doc-line-dashed"></div>
              <div className="doc-rupee-circle">
                <span>₹</span>
              </div>
              <div className="doc-line-long" style={{ width: '60%' }}></div>
              <div className="doc-pencil-badge">
                <Edit3 size={15} />
              </div>
              <div className="doc-sparkle-badge">
                <Sparkles size={14} />
              </div>
            </div>
          </div>

          {/* Headings */}
          <div className="empty-heading-group">
            <h1 className="empty-main-title">You don't have a money plan yet</h1>
            <p className="empty-sub-title">
              Create a simple, stress-free monthly money plan based on your salary, fixed costs, and personal priorities. Takes less than 2 minutes.
            </p>
          </div>

          {/* 3 Core Value Props */}
          <div className="empty-value-props-list">
            <div className="empty-prop-item">
              <div className="empty-prop-icon-box">
                <Landmark size={20} />
              </div>
              <div>
                <div className="empty-prop-title">Personalized to your income</div>
                <div className="empty-prop-desc">Built ground-up around your actual take-home salary.</div>
              </div>
            </div>

            <div className="empty-prop-item">
              <div className="empty-prop-icon-box">
                <PieChart size={20} />
              </div>
              <div>
                <div className="empty-prop-title">Flexible 50/30/20 baseline</div>
                <div className="empty-prop-desc">Instant smart targets you can tailor to your lifestyle.</div>
              </div>
            </div>

            <div className="empty-prop-item">
              <div className="empty-prop-icon-box">
                <ShieldCheck size={20} />
              </div>
              <div>
                <div className="empty-prop-title">100% private & secure</div>
                <div className="empty-prop-desc">Bank-grade encryption with zero advertising tracking.</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="empty-cta-group">
            <button
              id="btn-empty-create-plan"
              type="button"
              className="btn-empty-primary"
              onClick={onCreatePlan}
            >
              <span>Create My Plan</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </button>

            <button
              type="button"
              className="btn-empty-secondary-link"
              onClick={onExploreSamplePlan}
            >
              <span>Explore Sample ₹30,000 Plan</span>
              <ExternalLink size={14} />
            </button>
          </div>

          {/* Footer Security */}
          <div className="empty-footer-security">
            <Shield size={13} />
            <span>RBI COMPLIANT SECURITY • ZERO FINANCIAL JARGON</span>
          </div>

        </div>
      </main>

      {/* Floating Bottom Tab Bar for Mobile Navigation */}
      <nav className="bottom-tab-bar" aria-label="Mobile Navigation">
        <div className="tab-nav-item active" onClick={() => onNavigate('empty')}>
          <Home size={20} />
          <span>Home</span>
        </div>

        <div className="tab-nav-item" onClick={onCreatePlan}>
          <TrendingUp size={20} />
          <span>Analysis</span>
        </div>

        <div className="tab-nav-item" onClick={onCreatePlan}>
          <Wallet size={20} />
          <span>Plan</span>
        </div>

        <div className="tab-nav-item" onClick={() => onNavigate('settings')}>
          <Settings size={20} />
          <span>Settings</span>
        </div>
      </nav>
    </div>
  );
}
