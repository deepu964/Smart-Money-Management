import React, { useState } from 'react';
import './Dashboard.css';
import { 
  Bell, 
  SlidersHorizontal, 
  ShieldCheck, 
  Home, 
  TrendingUp, 
  Coffee, 
  Shield, 
  MoreHorizontal, 
  Lightbulb, 
  BarChart3, 
  Sliders, 
  Settings, 
  Wallet,
  Calendar,
  Info
} from 'lucide-react';

export default function HomeDashboardScreen({ 
  user, 
  savedPlan, 
  onViewAnalysis, 
  onAdjustPlan,
  onOpenSettings
}) {
  const [activeTab, setActiveTab] = useState('home');
  const [showNotifications, setShowNotifications] = useState(false);

  const userName = user?.name || 'Deepak';
  const income = savedPlan?.income || 30000;
  const ruleName = savedPlan?.ruleName || 'My Balanced Rule';
  const categories = savedPlan?.categories || [];

  const formatNumber = (num) => new Intl.NumberFormat('en-IN').format(num);

  // Extract bucket metrics
  const needsCat = categories.find((c) => c.id === 'needs') || { amount: Math.round(income * 0.5), pct: 50 };
  const savingsCat = categories.find((c) => c.id === 'savings') || { amount: Math.round(income * 0.2), pct: 20 };
  const emergencyCat = categories.find((c) => c.id === 'emergency') || { amount: Math.round(income * 0.1), pct: 10 };
  const wantsCat = categories.find((c) => c.id === 'wants') || { amount: Math.round(income * 0.15), pct: 15 };
  const flexCat = categories.find((c) => c.id === 'flex') || { amount: Math.round(income * 0.05), pct: 5 };

  const dailyBurnBudget = Math.round(income / 30);

  return (
    <div className="dashboard-page-wrapper">
      {/* Topbar */}
      <header className="dashboard-topbar">
        <div className="dashboard-topbar-inner">
          <div className="dashboard-user-greeting-row">
            <div className="user-avatar-badge-wrap">
              <div className="dashboard-avatar-img">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="user-online-dot"></span>
            </div>
            <div className="dashboard-greeting-text">
              <span className="greeting-name">Good morning, {userName}</span>
              <span className="greeting-date">September 2026 Cycle</span>
            </div>
          </div>

          <div className="dashboard-top-actions">
            <button 
              type="button" 
              className="btn-dash-icon" 
              title="Notifications"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell size={18} />
            </button>
            <button 
              type="button" 
              className="btn-dash-icon" 
              title="Adjust Money Rule"
              onClick={onAdjustPlan}
            >
              <SlidersHorizontal size={18} />
            </button>
            <button 
              type="button" 
              className="btn-dash-icon" 
              title="Profile & Settings"
              onClick={onOpenSettings}
            >
              <Settings size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Full-Size 2-Column Dashboard Grid */}
      <main className="dashboard-main-container">
        <div className="dashboard-content-grid">
          
          {/* Left Column: Monthly Income Hero & Insights */}
          <div className="dash-left-col">
            
            {/* Monthly Income Hero Card */}
            <div className="monthly-income-hero-card">
              <div className="income-hero-top-row">
                <span className="income-hero-tag">MONTHLY INCOME BASELINE</span>
                <div className="active-baseline-pill">
                  <span className="active-baseline-dot"></span>
                  <span>Active Baseline</span>
                </div>
              </div>

              <div className="income-hero-amount-row">
                <span className="income-hero-big-number">₹{formatNumber(income)}</span>
                <span className="income-hero-unit">/ month</span>
              </div>

              <div className="income-hero-bottom-row">
                <span className="allocation-status-text">
                  <ShieldCheck size={16} />
                  <span>100% Planned & Allocated</span>
                </span>
                <span 
                  className="cycle-info-btn"
                  onClick={() => alert(`Monthly cycle begins on 1st of every month. Your ₹${formatNumber(income)} is distributed automatically based on ${ruleName}.`)}
                >
                  Cycle info
                </span>
              </div>
            </div>

            {/* Quick Metrics Tiles */}
            <div className="quick-metrics-row">
              <div className="quick-metric-card">
                <span className="quick-metric-label">Estimated Daily Budget</span>
                <span className="quick-metric-val">₹{formatNumber(dailyBurnBudget)}</span>
                <span className="quick-metric-sub">Safe spending limit</span>
              </div>

              <div className="quick-metric-card">
                <span className="quick-metric-label">Emergency Runway Target</span>
                <span className="quick-metric-val">1 Month</span>
                <span className="quick-metric-sub">₹{formatNumber(emergencyCat.amount)} reserve</span>
              </div>
            </div>

            {/* Phase 2 Coming Soon Teaser */}
            <div className="tracking-teaser-card">
              <div className="teaser-icon-box">
                <Lightbulb size={20} />
              </div>
              <div>
                <div className="teaser-title">Expense tracking is coming soon</div>
                <div className="teaser-desc">
                  For now, use this plan as your monthly spending and savings guide to ensure zero-stress budgeting without complicated spreadsheets.
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Your Money Plan Main Console */}
          <div className="dash-right-col">
            <div className="money-plan-dashboard-card">
              
              <div className="plan-dash-header">
                <div className="plan-dash-title-group">
                  <h2 className="plan-dash-title">
                    <span>Your money plan</span>
                    <Info size={16} color="#2563eb" />
                  </h2>
                  <span className="plan-dash-sub">Automated distribution framework</span>
                </div>
                <span className="rule-name-badge">Rule: {ruleName}</span>
              </div>

              {/* Segmented Flow Bar */}
              <div className="segmented-flow-bar" style={{ height: '10px' }}>
                <div className="bar-segment seg-needs" style={{ width: `${needsCat.pct}%` }} title={`Needs: ${needsCat.pct}%`}></div>
                <div className="bar-segment seg-savings" style={{ width: `${savingsCat.pct}%` }} title={`Savings: ${savingsCat.pct}%`}></div>
                <div className="bar-segment seg-wants" style={{ width: `${wantsCat.pct}%` }} title={`Wants: ${wantsCat.pct}%`}></div>
                <div className="bar-segment seg-emergency" style={{ width: `${emergencyCat.pct}%` }} title={`Emergency: ${emergencyCat.pct}%`}></div>
                <div className="bar-segment seg-flex" style={{ width: `${flexCat.pct}%` }} title={`Buffer: ${flexCat.pct}%`}></div>
              </div>

              {/* Legend Row */}
              <div className="segmented-legend-row" style={{ marginTop: '-4px' }}>
                <span className="legend-item"><span className="legend-dot" style={{ background: '#2563eb' }}></span> Needs {needsCat.pct}%</span>
                <span className="legend-item"><span className="legend-dot" style={{ background: '#10b981' }}></span> Save {savingsCat.pct}%</span>
                <span className="legend-item"><span className="legend-dot" style={{ background: '#f59e0b' }}></span> Wants {wantsCat.pct}%</span>
                <span className="legend-item"><span className="legend-dot" style={{ background: '#8b5cf6' }}></span> Buffer {emergencyCat.pct + flexCat.pct}%</span>
              </div>

              {/* 5 Category Rows */}
              <div className="dashboard-categories-list">
                
                {/* Needs */}
                <div className="dash-category-item">
                  <div className="dash-category-left">
                    <div className="dash-category-icon alloc-icon-wrap theme-blue">
                      <Home size={18} strokeWidth={2.2} />
                    </div>
                    <div className="dash-category-info">
                      <div className="dash-category-title-row">
                        <span className="dash-category-name">Needs & Essential</span>
                        <span className="pct-chip-mini">{needsCat.pct}%</span>
                      </div>
                      <span className="dash-category-sub">Rent, bills, essential groceries</span>
                    </div>
                  </div>
                  <div className="dash-category-right">
                    <span className="dash-category-amount">₹{formatNumber(needsCat.amount)}</span>
                    <span className="dash-category-target-label">Target</span>
                  </div>
                </div>

                {/* Savings & Wealth */}
                <div className="dash-category-item">
                  <div className="dash-category-left">
                    <div className="dash-category-icon alloc-icon-wrap theme-emerald">
                      <TrendingUp size={18} strokeWidth={2.2} />
                    </div>
                    <div className="dash-category-info">
                      <div className="dash-category-title-row">
                        <span className="dash-category-name">Savings & Wealth</span>
                        <span className="pct-chip-mini">{savingsCat.pct}%</span>
                      </div>
                      <span className="dash-category-sub">Long term wealth & compounding</span>
                    </div>
                  </div>
                  <div className="dash-category-right">
                    <span className="dash-category-amount">₹{formatNumber(savingsCat.amount)}</span>
                    <span className="dash-category-target-label">Target</span>
                  </div>
                </div>

                {/* Wants & Leisure */}
                <div className="dash-category-item">
                  <div className="dash-category-left">
                    <div className="dash-category-icon alloc-icon-wrap theme-amber">
                      <Coffee size={18} strokeWidth={2.2} />
                    </div>
                    <div className="dash-category-info">
                      <div className="dash-category-title-row">
                        <span className="dash-category-name">Wants & Leisure</span>
                        <span className="pct-chip-mini">{wantsCat.pct}%</span>
                      </div>
                      <span className="dash-category-sub">Dining, personal spending</span>
                    </div>
                  </div>
                  <div className="dash-category-right">
                    <span className="dash-category-amount">₹{formatNumber(wantsCat.amount)}</span>
                    <span className="dash-category-target-label">Target</span>
                  </div>
                </div>

                {/* Emergency Cushion */}
                <div className="dash-category-item">
                  <div className="dash-category-left">
                    <div className="dash-category-icon alloc-icon-wrap theme-purple">
                      <Shield size={18} strokeWidth={2.2} />
                    </div>
                    <div className="dash-category-info">
                      <div className="dash-category-title-row">
                        <span className="dash-category-name">Emergency Cushion</span>
                        <span className="priority-chip-mini">Priority</span>
                      </div>
                      <span className="dash-category-sub">1-month runway reserve ({emergencyCat.pct}%)</span>
                    </div>
                  </div>
                  <div className="dash-category-right">
                    <span className="dash-category-amount">₹{formatNumber(emergencyCat.amount)}</span>
                    <span className="dash-category-target-label">Target</span>
                  </div>
                </div>

                {/* Other & Buffer */}
                <div className="dash-category-item">
                  <div className="dash-category-left">
                    <div className="dash-category-icon alloc-icon-wrap theme-cyan">
                      <MoreHorizontal size={18} strokeWidth={2.2} />
                    </div>
                    <div className="dash-category-info">
                      <div className="dash-category-title-row">
                        <span className="dash-category-name">Other & Buffer</span>
                        <span className="pct-chip-mini">{flexCat.pct}%</span>
                      </div>
                      <span className="dash-category-sub">Rollover safety margin</span>
                    </div>
                  </div>
                  <div className="dash-category-right">
                    <span className="dash-category-amount">₹{formatNumber(flexCat.amount)}</span>
                    <span className="dash-category-target-label">Target</span>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="dashboard-actions-grid">
                <button
                  id="btn-dash-view-analysis"
                  type="button"
                  className="btn-dash-primary"
                  onClick={onViewAnalysis}
                >
                  <BarChart3 size={17} />
                  <span>View Analysis</span>
                </button>

                <button
                  id="btn-dash-adjust-plan"
                  type="button"
                  className="btn-dash-secondary"
                  onClick={onAdjustPlan}
                >
                  <Sliders size={17} />
                  <span>Adjust Plan</span>
                </button>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Floating Bottom Tab Bar for Mobile Navigation */}
      <nav className="bottom-tab-bar" aria-label="Mobile Bottom Navigation">
        <div 
          className={`tab-nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={20} />
          <span>Home</span>
        </div>

        <div 
          className="tab-nav-item"
          onClick={onViewAnalysis}
        >
          <TrendingUp size={20} />
          <span>Analysis</span>
        </div>

        <div 
          className="tab-nav-item"
          onClick={onAdjustPlan}
        >
          <Wallet size={20} />
          <span>Plan</span>
        </div>

        <div 
          className="tab-nav-item"
          onClick={onOpenSettings}
        >
          <Settings size={20} />
          <span>Settings</span>
        </div>
      </nav>
    </div>
  );
}
