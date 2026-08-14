import React from 'react';
import './BrandedHeader.css';

/**
 * South Mecklenburg Fantasy Football - Branded Header
 * Features school colors (Black & Red) and South Meck branding
 */

function BrandedHeader() {
  return (
    <div className="branded-header">
      {/* Logo Section */}
      <div className="header-logo-section">
        <div className="logo-badge">
          <div className="logo-inner">
            <span className="logo-emoji">🔴</span>
            <span className="logo-emoji">⚫</span>
          </div>
        </div>

        <div className="logo-text">
          <h1 className="league-title">
            SOUTH MECK<br />FANTASY FOOTBALL
          </h1>
          <p className="league-tagline">Est. 2014 • Charlotte, NC</p>
          <p className="league-motto">Red & Black Dynasty</p>
        </div>
      </div>

      {/* Stats Banner */}
      <div className="header-stats">
        <div className="stat-item">
          <span className="stat-label">Seasons</span>
          <span className="stat-value">12</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-label">Teams</span>
          <span className="stat-value">12</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-label">Champions</span>
          <span className="stat-value">12</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-label">Legends</span>
          <span className="stat-value">∞</span>
        </div>
      </div>
    </div>
  );
}

export default BrandedHeader;
