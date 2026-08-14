import React from 'react';
import './BrandedFooter.css';

function BrandedFooter() {
  return (
    <footer className="branded-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>🔴⚫ SOUTH MECK FANTASY</h4>
          <p>Where legends are made and dreams are tested</p>
          <p className="footer-year">Est. 2014 • Charlotte, NC</p>
        </div>

        <div className="footer-section">
          <h4>The League</h4>
          <ul>
            <li><a href="#standings">Standings</a></li>
            <li><a href="#awards">Awards</a></li>
            <li><a href="#history">History</a></li>
            <li><a href="#storylines">Storylines</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>12 Teams</h4>
          <p className="teams-list">
            Red & Black Dynasty
            <br />
            Est. 2014
            <br />
            12 Seasons of Glory
            <br />
            ∞ Legends
          </p>
        </div>

        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-links">
            <a href="/" className="social-icon">📧</a>
            <a href="/" className="social-icon">💬</a>
            <a href="/" className="social-icon">📱</a>
          </div>
        </div>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-bottom">
        <p className="copyright">
          © 2014-2025 South Mecklenburg Fantasy Football League • Red & Black Never Going Back
        </p>
        <p className="footer-tagline">
          🏆 Where Every Champion Is Made 🏆
        </p>
      </div>
    </footer>
  );
}

export default BrandedFooter;
