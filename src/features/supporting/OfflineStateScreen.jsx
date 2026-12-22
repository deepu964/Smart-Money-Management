import React, { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import './OfflineState.css';

export default function OfflineStateScreen({
  hasValidPlan = false,
  onGoToDashboard,
  onGoToEmpty,
  onBackToPrevious,
}) {
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setStatusMessage('Connection restored.');
    };
    const handleOffline = () => {
      setIsOnline(false);
      setStatusMessage('No internet connection detected.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleCheckConnection = () => {
    const online = typeof navigator !== 'undefined' ? navigator.onLine : true;
    setIsOnline(online);
    setStatusMessage(
      online ? 'Browser reports an active network connection.' : 'Still offline.',
    );
  };

  return (
    <div className="offline-page">
      <PageHeader onBack={onBackToPrevious} backLabel="Back" />

      <main className="offline-main">
        <div className="offline-card">
          <div className="offline-icon" aria-hidden="true">
            {isOnline ? <Wifi size={26} /> : <WifiOff size={26} />}
          </div>

          <h1 className="offline-title">
            {isOnline ? 'Connection available' : "You're offline"}
          </h1>
          <p className="offline-subtitle">Continue with available local budget data.</p>

          <div className="offline-status" role="status">
            {statusMessage ||
              'This app has no offline page cache. Already-loaded screens can still read and update your local browser budget data.'}
          </div>

          <div className="offline-actions">
            {hasValidPlan ? (
              <Button variant="primary" fullWidth onClick={onGoToDashboard}>
                Go to dashboard
              </Button>
            ) : (
              <Button variant="primary" fullWidth onClick={onGoToEmpty}>
                View budget setup
              </Button>
            )}

            <Button id="btn-offline-retry" variant="secondary" fullWidth onClick={handleCheckConnection}>
              Check connection
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
