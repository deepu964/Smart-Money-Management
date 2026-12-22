import React from 'react';
import { ArrowLeft } from 'lucide-react';
import './components.css';

export default function PageHeader({
  onBack,
  backLabel = 'Back',
  onBrandClick,
  user,
  rightContent,
}) {
  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : null;

  return (
    <header className="v12-header">
      <div className="v12-header-inner">
        <div className="v12-header-left">
          {onBack && (
            <button
              type="button"
              className="v12-back-btn"
              onClick={onBack}
              aria-label={backLabel}
            >
              <ArrowLeft size={18} />
            </button>
          )}

          {onBrandClick ? (
            <button type="button" className="v12-brand" onClick={onBrandClick}>
              <span className="v12-brand-mark" aria-hidden="true">₹</span>
              <span className="v12-brand-name">Smart Money</span>
            </button>
          ) : (
            <div className="v12-brand">
              <span className="v12-brand-mark" aria-hidden="true">₹</span>
              <span className="v12-brand-name">Smart Money</span>
            </div>
          )}
        </div>

        <div className="v12-header-right">
          {rightContent}
          {userInitial && !rightContent && (
            <div className="v12-avatar" title={user.name} aria-hidden="true">
              {userInitial}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
