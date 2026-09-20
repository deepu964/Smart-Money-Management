import React, { useState, useEffect } from 'react';
import WelcomeScreen from './features/landing/WelcomeScreen';
import LoginScreen from './features/auth/LoginScreen';
import SignUpScreen from './features/auth/SignUpScreen';
import IncomeSetupScreen from './features/onboarding/IncomeSetupScreen';
import FixedExpensesScreen from './features/onboarding/FixedExpensesScreen';
import FinancialPriorityScreen from './features/onboarding/FinancialPriorityScreen';
import PlanGenerationScreen from './features/moneyPlan/PlanGenerationScreen';
import SuggestedPlanScreen from './features/moneyPlan/SuggestedPlanScreen';
import CustomizeRuleScreen from './features/moneyPlan/CustomizeRuleScreen';
import PlanSavedScreen from './features/moneyPlan/PlanSavedScreen';
import HomeDashboardScreen from './features/dashboard/HomeDashboardScreen';
import MoneyAnalysisScreen from './features/analysis/MoneyAnalysisScreen';
import ProfileSettingsScreen from './features/supporting/ProfileSettingsScreen';
import EmptyStateScreen from './features/supporting/EmptyStateScreen';
import OfflineStateScreen from './features/supporting/OfflineStateScreen';
import { CheckCircle2, ArrowRight, Sun, Moon } from 'lucide-react';

// Route path mapping
const screenToPath = {
  welcome: '/',
  login: '/login',
  signup: '/signup',
  income: '/onboarding/income',
  expenses: '/onboarding/expenses',
  priority: '/onboarding/priority',
  generating: '/plan/generating',
  suggested: '/plan/suggested',
  customize: '/plan/customize',
  saved: '/plan/saved',
  dashboard: '/dashboard',
  analysis: '/analysis',
  settings: '/settings',
  empty: '/empty',
  offline: '/offline',
};

const pathToScreen = {
  '/': 'welcome',
  '/login': 'login',
  '/signup': 'signup',
  '/onboarding/income': 'income',
  '/onboarding/expenses': 'expenses',
  '/onboarding/priority': 'priority',
  '/plan/generating': 'generating',
  '/plan/suggested': 'suggested',
  '/plan/customize': 'customize',
  '/plan/saved': 'saved',
  '/dashboard': 'dashboard',
  '/analysis': 'analysis',
  '/settings': 'settings',
  '/empty': 'empty',
  '/offline': 'offline',
};

export default function App() {
  // Initialize route from current window.location.pathname
  const [currentScreen, setCurrentScreen] = useState(() => {
    const path = window.location.pathname;
    return pathToScreen[path] || 'welcome';
  });

  const [user, setUser] = useState({
    name: 'Deepak',
    email: 'deepak@example.com',
    isLoggedIn: false,
  });

  const [onboardingData, setOnboardingData] = useState({
    monthlyIncome: 30000,
    payFrequency: 'Monthly',
    fixedExpenses: [
      { id: 'rent', name: 'Rent & Housing', sub: 'Essential Shelter', amount: 10000 },
      { id: 'emi', name: 'EMI / Loans', sub: 'Debt Obligations', amount: 3000 },
      { id: 'utilities', name: 'Utilities', sub: 'Electricity, Water & Wi-Fi', amount: 2000 },
      { id: 'subscriptions', name: 'Subscriptions', sub: 'Cloud, OTT, Gym Membership', amount: 1000 },
      { id: 'family', name: 'Family Support', sub: 'Care & Dependent Remittance', amount: 0 },
    ],
    financialPriority: 'emergency',
  });

  const [savedPlan, setSavedPlan] = useState({
    ruleName: 'My Balanced Rule',
    income: 30000,
    categories: [
      { id: 'needs', name: 'Needs & Essentials', amount: 15000, pct: 50 },
      { id: 'savings', name: 'Savings & Wealth', amount: 6000, pct: 20 },
      { id: 'emergency', name: 'Emergency Fund', amount: 3000, pct: 10 },
      { id: 'wants', name: 'Wants & Leisure', amount: 4500, pct: 15 },
      { id: 'flex', name: 'Other & Buffer', amount: 1500, pct: 5 },
    ],
    totalPct: 100,
  });

  const [notice, setNotice] = useState(null);

  // Theme state: 'light' (white) or 'dark' (midnight)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('smm_theme') || 'light';
  });

  // Apply theme to document element and persist in localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('smm_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Synchronize browser URL bar on navigation
  const navigateTo = (screen) => {
    setCurrentScreen(screen);
    const targetPath = screenToPath[screen] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ screen }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Popstate listener for browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const screen = pathToScreen[path] || 'welcome';
      setCurrentScreen(screen);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Handlers for Landing & Auth
  const handleGetStarted = () => navigateTo('signup');
  const handleLogin = () => navigateTo('login');
  const handleBackToHome = () => navigateTo('welcome');

  const handleAuthSuccess = (userData) => {
    setUser({ ...userData, isLoggedIn: true });
    navigateTo('income');
  };

  // Onboarding Step transitions
  const handleIncomeContinue = ({ income, payFrequency }) => {
    setOnboardingData((prev) => ({ ...prev, monthlyIncome: income, payFrequency }));
    navigateTo('expenses');
  };

  const handleExpensesContinue = ({ expenses }) => {
    setOnboardingData((prev) => ({ ...prev, fixedExpenses: expenses }));
    navigateTo('priority');
  };

  // Step 3 (Priority) complete -> Navigate to Screen 7 (Plan Generation)
  const handlePriorityComplete = ({ priority }) => {
    setOnboardingData((prev) => ({ ...prev, financialPriority: priority }));
    navigateTo('generating');
  };

  // Screen 7 (Plan Generation) complete -> Navigate to Screen 8 (Suggested Plan)
  const handlePlanGenerated = () => {
    navigateTo('suggested');
  };

  // Screen 8 Accept -> Screen 10 (Plan Saved)
  const handleAcceptSuggestedPlan = () => {
    const inc = onboardingData.monthlyIncome;
    setSavedPlan({
      ruleName: 'Adaptive 50/30/20 Rule',
      income: inc,
      categories: [
        { id: 'needs', name: 'Needs & Essentials', amount: Math.round(inc * 0.5), pct: 50 },
        { id: 'savings', name: 'Savings & Wealth', amount: Math.round(inc * 0.2), pct: 20 },
        { id: 'emergency', name: 'Emergency Fund', amount: Math.round(inc * 0.1), pct: 10 },
        { id: 'wants', name: 'Wants & Leisure', amount: Math.round(inc * 0.15), pct: 15 },
        { id: 'flex', name: 'Other & Buffer', amount: Math.round(inc * 0.05), pct: 5 },
      ],
      totalPct: 100,
    });
    navigateTo('saved');
  };

  // Screen 8 Adjust -> Screen 9 (Customize Rule)
  const handleCustomizePlan = () => {
    navigateTo('customize');
  };

  // Screen 9 Save -> Screen 10 (Plan Saved)
  const handleSaveCustomRule = (customPlan) => {
    setSavedPlan(customPlan);
    navigateTo('saved');
  };

  // Screen 10 Go to Dashboard -> Route to /dashboard
  const handleGoToDashboard = () => {
    navigateTo('dashboard');
  };

  // Dashboard -> View Analysis handler (Routes to Screen 12)
  const handleViewAnalysis = () => {
    navigateTo('analysis');
  };

  return (
    <div className="website-app-root">
      {/* 1. Landing Screen (URL: /) */}
      {currentScreen === 'welcome' && (
        <WelcomeScreen 
          onGetStarted={handleGetStarted}
          onLogin={handleLogin}
        />
      )}

      {/* 2. Login Screen (URL: /login) */}
      {currentScreen === 'login' && (
        <LoginScreen 
          onLoginSuccess={handleAuthSuccess}
          onNavigateToSignUp={() => navigateTo('signup')}
          onBackToHome={handleBackToHome}
        />
      )}

      {/* 3. Sign Up Screen (URL: /signup) */}
      {currentScreen === 'signup' && (
        <SignUpScreen 
          onSignUpSuccess={handleAuthSuccess}
          onNavigateToLogin={() => navigateTo('login')}
          onBackToHome={handleBackToHome}
        />
      )}

      {/* 4. Income Setup (URL: /onboarding/income) */}
      {currentScreen === 'income' && (
        <IncomeSetupScreen 
          initialIncome={onboardingData.monthlyIncome}
          initialFrequency={onboardingData.payFrequency}
          user={user}
          onContinue={handleIncomeContinue}
          onBack={() => navigateTo('signup')}
        />
      )}

      {/* 5. Fixed Expenses (URL: /onboarding/expenses) */}
      {currentScreen === 'expenses' && (
        <FixedExpensesScreen 
          income={onboardingData.monthlyIncome}
          initialExpenses={onboardingData.fixedExpenses}
          user={user}
          onContinue={handleExpensesContinue}
          onBack={() => navigateTo('income')}
        />
      )}

      {/* 6. Financial Priority (URL: /onboarding/priority) */}
      {currentScreen === 'priority' && (
        <FinancialPriorityScreen 
          initialPriority={onboardingData.financialPriority}
          user={user}
          onComplete={handlePriorityComplete}
          onBack={() => navigateTo('expenses')}
        />
      )}

      {/* 7. Screen 7: Plan Generation (URL: /plan/generating) */}
      {currentScreen === 'generating' && (
        <PlanGenerationScreen 
          onboardingData={onboardingData}
          onComplete={handlePlanGenerated}
        />
      )}

      {/* 8. Screen 8: Suggested Money Plan (URL: /plan/suggested) */}
      {currentScreen === 'suggested' && (
        <SuggestedPlanScreen 
          onboardingData={onboardingData}
          onAcceptPlan={handleAcceptSuggestedPlan}
          onCustomizePlan={handleCustomizePlan}
          onBack={() => navigateTo('priority')}
        />
      )}

      {/* 9. Screen 9: Customize Rule (URL: /plan/customize) */}
      {currentScreen === 'customize' && (
        <CustomizeRuleScreen 
          onboardingData={onboardingData}
          onSaveRule={handleSaveCustomRule}
          onBack={() => navigateTo('suggested')}
        />
      )}

      {/* 10. Screen 10: Plan Saved (URL: /plan/saved) */}
      {currentScreen === 'saved' && (
        <PlanSavedScreen 
          savedPlan={savedPlan}
          onGoToDashboard={handleGoToDashboard}
          onReviewRule={() => navigateTo('customize')}
        />
      )}

      {/* 11. Screen 11: Home Dashboard (URL: /dashboard) */}
      {currentScreen === 'dashboard' && (
        <HomeDashboardScreen 
          user={user}
          savedPlan={savedPlan}
          onViewAnalysis={handleViewAnalysis}
          onAdjustPlan={() => navigateTo('customize')}
          onOpenSettings={() => navigateTo('settings')}
        />
      )}

      {/* 12. Screen 12: Money Analysis & Suggestions (URL: /analysis) */}
      {currentScreen === 'analysis' && (
        <MoneyAnalysisScreen 
          user={user}
          savedPlan={savedPlan}
          onAdjustPlan={() => navigateTo('customize')}
          onBackToDashboard={() => navigateTo('dashboard')}
          onOpenSettings={() => navigateTo('settings')}
        />
      )}

      {/* 13. Screen 13: Profile & Settings (URL: /settings) */}
      {currentScreen === 'settings' && (
        <ProfileSettingsScreen 
          user={user}
          savedPlan={savedPlan}
          theme={theme}
          onToggleTheme={toggleTheme}
          onUpdateUser={(updated) => setUser((prev) => ({ ...prev, ...updated }))}
          onEditPlan={() => navigateTo('customize')}
          onSwitchRule={() => navigateTo('customize')}
          onLogout={() => {
            setUser({ name: '', email: '', isLoggedIn: false });
            navigateTo('welcome');
          }}
          onNavigate={navigateTo}
        />
      )}

      {/* 14. Screen 14: Empty State (URL: /empty) */}
      {currentScreen === 'empty' && (
        <EmptyStateScreen 
          user={user}
          onCreatePlan={() => navigateTo('income')}
          onExploreSamplePlan={() => {
            setOnboardingData({
              monthlyIncome: 30000,
              payFrequency: 'Monthly',
              fixedExpenses: [
                { id: 'rent', name: 'Rent & Housing', sub: 'Essential Shelter', amount: 10000 },
                { id: 'emi', name: 'EMI / Loans', sub: 'Debt Obligations', amount: 3000 },
                { id: 'utilities', name: 'Utilities', sub: 'Electricity, Water & Wi-Fi', amount: 2000 },
                { id: 'subscriptions', name: 'Subscriptions', sub: 'Cloud, OTT, Gym Membership', amount: 1000 },
                { id: 'family', name: 'Family Support', sub: 'Care & Dependent Remittance', amount: 0 },
              ],
              financialPriority: 'emergency',
            });
            navigateTo('dashboard');
          }}
          onNavigate={navigateTo}
        />
      )}

      {/* 15. Screen 15: Offline State (URL: /offline) */}
      {currentScreen === 'offline' && (
        <OfflineStateScreen 
          onRetryConnection={() => navigateTo('dashboard')}
          onBackToPrevious={() => navigateTo('dashboard')}
          onGoToDashboard={() => navigateTo('dashboard')}
          onClose={() => navigateTo('dashboard')}
        />
      )}

      {/* Global Quick Theme Switcher Button */}
      <button
        id="btn-global-theme-toggle"
        type="button"
        onClick={toggleTheme}
        title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          zIndex: 998,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 16px',
          borderRadius: '9999px',
          backgroundColor: theme === 'dark' ? '#1e293b' : '#ffffff',
          color: theme === 'dark' ? '#f59e0b' : '#2563eb',
          border: theme === 'dark' ? '1.5px solid #334155' : '1.5px solid #bfdbfe',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.14)',
          fontSize: '13px',
          fontWeight: 800,
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
      >
        {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
      </button>

      {/* Phase Checkpoint Notification */}
      {notice && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          maxWidth: '440px',
          backgroundColor: '#ffffff',
          color: '#0f172a',
          padding: '20px 22px',
          borderRadius: '20px',
          border: '1px solid #bfdbfe',
          boxShadow: '0 20px 40px rgba(37, 99, 235, 0.16)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          zIndex: 999,
          animation: 'slideUp 0.25s ease-out',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              backgroundColor: '#ecfdf5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #a7f3d0'
            }}>
              <CheckCircle2 size={18} color="#059669" />
            </div>
            <strong style={{ fontSize: '15px', color: '#0f172a' }}>{notice.title}</strong>
          </div>
          <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.5' }}>
            {notice.message}
          </p>
          <div style={{ display: 'flex', gap: '8px', alignSelf: 'flex-end', marginTop: '4px' }}>
            <button
              type="button"
              onClick={() => setNotice(null)}
              style={{
                padding: '7px 18px',
                borderRadius: '9999px',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                border: 'none',
                boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)'
              }}
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
