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
import PageHeader from './components/PageHeader';
import Button from './components/Button';
import { Sun, Moon } from 'lucide-react';
import { calculateAdaptiveBudget, sumFixedExpenses } from './utils/budgetCalculator';
import {
  clearBudgetState,
  DEFAULT_ONBOARDING_DATA,
  loadBudgetState,
  saveBudgetState,
} from './utils/budgetStorage';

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
    return pathToScreen[path] || 'notfound';
  });

  const [initialPersisted] = useState(() => loadBudgetState());

  const [user, setUser] = useState(() => ({
    name: initialPersisted?.ownerKey ? initialPersisted.ownerKey.split('@')[0] : 'Demo User',
    email: initialPersisted?.ownerKey || '',
    isLoggedIn: false,
  }));

  const [onboardingData, setOnboardingData] = useState(
    () => initialPersisted?.onboardingData || DEFAULT_ONBOARDING_DATA,
  );

  const [savedPlan, setSavedPlan] = useState(() => initialPersisted?.savedPlan || null);
  const [storageSaved, setStorageSaved] = useState(true);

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
      const screen = pathToScreen[path] || 'notfound';
      setCurrentScreen(screen);
    };

    window.addEventListener('popstate', handlePopState);
    const hasValidPlan = Boolean(
    savedPlan && savedPlan.income > 0 && savedPlan.categories?.length,
  );

  const handleClearBudgetData = () => {
    clearBudgetState();
    setOnboardingData(DEFAULT_ONBOARDING_DATA);
    setSavedPlan(null);
  };

  return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Handlers for Landing & Auth
  const handleGetStarted = () => navigateTo('signup');
  const handleLogin = () => navigateTo('login');
  const handleBackToHome = () => navigateTo('welcome');

  const persistState = (nextOwnerKey, nextOnboarding, nextPlan) => {
    const result = saveBudgetState({
      ownerKey: nextOwnerKey,
      onboardingData: nextOnboarding,
      savedPlan: nextPlan,
    });
    setStorageSaved(result.ok);
    return result.ok;
  };

  const handleAuthSuccess = (userData) => {
    const nextEmail = (userData.email || '').trim().toLowerCase();
    const currentPersisted = loadBudgetState();
    const isDifferentAccount =
      currentPersisted?.ownerKey && nextEmail && currentPersisted.ownerKey !== nextEmail;

    if (isDifferentAccount) {
      clearBudgetState();
      setOnboardingData(DEFAULT_ONBOARDING_DATA);
      setSavedPlan(null);
    }

    setUser({ ...userData, isLoggedIn: true });
    navigateTo('income');
  };

  // Onboarding Step transitions
  const handleIncomeContinue = ({ income, payFrequency }) => {
    const nextOnboarding = { ...onboardingData, monthlyIncome: income, payFrequency };
    const nextPlan =
      savedPlan && savedPlan.income !== income ? { ...savedPlan, isOutdated: true } : savedPlan;
    setOnboardingData(nextOnboarding);
    setSavedPlan(nextPlan);
    persistState((user.email || '').trim().toLowerCase(), nextOnboarding, nextPlan);
    navigateTo('expenses');
  };

  const handleExpensesContinue = ({ expenses }) => {
    const nextOnboarding = { ...onboardingData, fixedExpenses: expenses };
    const nextFixedTotal = sumFixedExpenses(expenses);
    const nextPlan =
      savedPlan && savedPlan.fixedTotal !== nextFixedTotal
        ? { ...savedPlan, isOutdated: true }
        : savedPlan;
    setOnboardingData(nextOnboarding);
    setSavedPlan(nextPlan);
    persistState((user.email || '').trim().toLowerCase(), nextOnboarding, nextPlan);
    navigateTo('priority');
  };

  // Step 3 (Priority) complete -> Navigate to Screen 7 (Plan Generation)
  const handlePriorityComplete = ({ priority }) => {
    const nextOnboarding = { ...onboardingData, financialPriority: priority };
    const nextPlan =
      savedPlan && onboardingData.financialPriority !== priority
        ? { ...savedPlan, isOutdated: true }
        : savedPlan;
    setOnboardingData(nextOnboarding);
    setSavedPlan(nextPlan);
    persistState((user.email || '').trim().toLowerCase(), nextOnboarding, nextPlan);
    navigateTo('generating');
  };

  // Screen 7 (Plan Generation) complete -> Navigate to Screen 8 (Suggested Plan)
  const handlePlanGenerated = () => {
    navigateTo('suggested');
  };

  const suggestedPlan = calculateAdaptiveBudget(onboardingData);

  // Screen 8 Accept -> Screen 10 (Plan Saved)
  const handleAcceptSuggestedPlan = () => {
    if (!suggestedPlan.isValid) return;
    const planToSave = {
      ruleName: 'Suggested Monthly Plan',
      income: suggestedPlan.income,
      fixedTotal: suggestedPlan.fixedTotal,
      categories: suggestedPlan.categories,
      totalPct: suggestedPlan.totalPct,
      isOutdated: false,
    };
    setSavedPlan(planToSave);
    persistState((user.email || '').trim().toLowerCase(), onboardingData, planToSave);
    navigateTo('saved');
  };

  // Screen 8 Adjust -> Screen 9 (Customize Rule)
  const handleCustomizePlan = () => {
    navigateTo('customize');
  };

  // Screen 9 Save -> Screen 10 (Plan Saved)
  const handleSaveCustomRule = (customPlan) => {
    const planToSave = { ...customPlan, isOutdated: false };
    setSavedPlan(planToSave);
    persistState((user.email || '').trim().toLowerCase(), onboardingData, planToSave);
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

  const hasValidPlan = Boolean(
    savedPlan && savedPlan.income > 0 && savedPlan.categories?.length,
  );

  const handleClearBudgetData = () => {
    clearBudgetState();
    setOnboardingData(DEFAULT_ONBOARDING_DATA);
    setSavedPlan(null);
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
          budgetPlan={suggestedPlan}
          onComplete={handlePlanGenerated}
          onEditIncome={() => navigateTo('income')}
          onEditExpenses={() => navigateTo('expenses')}
        />
      )}

      {/* 8. Screen 8: Suggested Money Plan (URL: /plan/suggested) */}
      {currentScreen === 'suggested' && (
        <SuggestedPlanScreen
          onboardingData={onboardingData}
          budgetPlan={suggestedPlan}
          onAcceptPlan={handleAcceptSuggestedPlan}
          onCustomizePlan={handleCustomizePlan}
          onBack={() => navigateTo('priority')}
          onEditExpenses={() => navigateTo('expenses')}
        />
      )}

      {/* 9. Screen 9: Customize Rule (URL: /plan/customize) */}
      {currentScreen === 'customize' && (
        <CustomizeRuleScreen
          onboardingData={onboardingData}
          savedPlan={savedPlan}
          suggestedPlan={suggestedPlan}
          onSaveRule={handleSaveCustomRule}
          onBack={() => navigateTo(savedPlan ? 'dashboard' : 'suggested')}
        />
      )}

      {/* 10. Screen 10: Plan Saved (URL: /plan/saved) */}
      {currentScreen === 'saved' && (
        <PlanSavedScreen
          savedPlan={savedPlan}
          storageSaved={storageSaved}
          onGoToDashboard={handleGoToDashboard}
          onReviewRule={() => navigateTo('customize')}
        />
      )}

      {/* 11. Screen 11: Home Dashboard (URL: /dashboard) */}
      {currentScreen === 'dashboard' && (
        <HomeDashboardScreen
          user={user}
          onboardingData={onboardingData}
          savedPlan={savedPlan}
          onViewAnalysis={handleViewAnalysis}
          onAdjustPlan={() => navigateTo('customize')}
          onCreatePlan={() => navigateTo('income')}
          onRecalculatePlan={() => navigateTo('suggested')}
          onOpenSettings={() => navigateTo('settings')}
        />
      )}

      {/* 12. Screen 12: Money Analysis & Suggestions (URL: /analysis) */}
      {currentScreen === 'analysis' && (
        <MoneyAnalysisScreen
          user={user}
          onboardingData={onboardingData}
          savedPlan={savedPlan}
          onAdjustPlan={() => navigateTo('customize')}
          onCreatePlan={() => navigateTo('income')}
          onBackToDashboard={() => navigateTo('dashboard')}
          onOpenSettings={() => navigateTo('settings')}
        />
      )}

      {/* 13. Screen 13: Profile & Settings (URL: /settings) */}
      {currentScreen === 'settings' && (
        <ProfileSettingsScreen
          user={user}
          onboardingData={onboardingData}
          savedPlan={savedPlan}
          theme={theme}
          onToggleTheme={toggleTheme}
          onUpdateUser={(updated) => setUser((prev) => ({ ...prev, ...updated }))}
          onClearBudgetData={handleClearBudgetData}
          onLogout={() => {
            handleClearBudgetData();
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
          hasSavedPlan={hasValidPlan}
          onCreatePlan={() => navigateTo('income')}
          onGoToDashboard={() => navigateTo('dashboard')}
          onExploreSamplePlan={() => {
            if (hasValidPlan) return;
            const sample = calculateAdaptiveBudget(DEFAULT_ONBOARDING_DATA);
            const samplePlan = {
              ruleName: 'Sample Monthly Plan',
              income: sample.income,
              fixedTotal: sample.fixedTotal,
              categories: sample.categories,
              totalPct: sample.totalPct,
              isOutdated: false,
            };
            setOnboardingData(DEFAULT_ONBOARDING_DATA);
            setSavedPlan(samplePlan);
            persistState((user.email || '').trim().toLowerCase(), DEFAULT_ONBOARDING_DATA, samplePlan);
            navigateTo('dashboard');
          }}
          onNavigate={navigateTo}
        />
      )}

      {/* 15. Screen 15: Offline State (URL: /offline) */}
      {currentScreen === 'offline' && (
        <OfflineStateScreen
          hasValidPlan={hasValidPlan}
          onBackToPrevious={() => navigateTo(hasValidPlan ? 'dashboard' : 'empty')}
          onGoToDashboard={() => navigateTo('dashboard')}
          onGoToEmpty={() => navigateTo('empty')}
        />
      )}

      {/* Unknown route fallback */}
      {currentScreen === 'notfound' && (
        <div className="empty-page">
          <PageHeader onBrandClick={() => navigateTo('welcome')} />
          <main className="empty-main">
            <div className="empty-card">
              <h1 className="empty-title">Page not found</h1>
              <p className="empty-subtitle">The page you requested does not exist.</p>
              <Button variant="primary" onClick={() => navigateTo('welcome')}>
                Go to home
              </Button>
            </div>
          </main>
        </div>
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
    </div>
  );
}
