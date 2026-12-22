import React from 'react';
import { Home, Settings, TrendingUp, Wallet } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import './EmptyState.css';

export default function EmptyStateScreen({
  user,
  hasSavedPlan = false,
  onCreatePlan,
  onExploreSamplePlan,
  onGoToDashboard,
  onNavigate,
}) {
  return (
    <div className="empty-page">
      <PageHeader user={user} />

      <main className="empty-main">
        <div className="empty-card">
          <div className="empty-icon" aria-hidden="true">
            <Wallet size={26} />
          </div>

          <h1 className="empty-title">No budget yet</h1>
          <p className="empty-subtitle">Create your first monthly budget.</p>

          <div className="empty-actions">
            <Button id="btn-empty-create-plan" variant="primary" fullWidth onClick={onCreatePlan}>
              Create plan
            </Button>

            {hasSavedPlan ? (
              <Button variant="secondary" fullWidth onClick={onGoToDashboard}>
                View saved budget
              </Button>
            ) : (
              onExploreSamplePlan && (
                <>
                  <Button variant="secondary" fullWidth onClick={onExploreSamplePlan}>
                    Try an example budget
                  </Button>
                  <span className="empty-sample-note">
                    Sample data: loads a ₹30,000 example budget locally.
                  </span>
                </>
              )
            )}
          </div>
        </div>
      </main>

      <nav className="dash-bottom-nav" aria-label="Primary navigation">
        <button type="button" className="dash-nav-btn active">
          <Home size={18} />
          <span>Home</span>
        </button>
        <button type="button" className="dash-nav-btn" onClick={() => onNavigate('analysis')}>
          <TrendingUp size={18} />
          <span>Analysis</span>
        </button>
        <button type="button" className="dash-nav-btn" onClick={onCreatePlan}>
          <Wallet size={18} />
          <span>Plan</span>
        </button>
        <button type="button" className="dash-nav-btn" onClick={() => onNavigate('settings')}>
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </nav>
    </div>
  );
}
