import React, { useState } from 'react';
import '../styles/StatsTracker.css';

export default function StatsTracker({ leagueData }) {
  const [activeTab, setActiveTab] = useState('benchPoints');

  const benchData = leagueData?.stats?.benchPoints || [];
  const weeklyData = leagueData?.stats?.weekly || [];

  return (
    <div className="stats-tracker">
      <div className="stats-tabs">
        <button
          className={`tab ${activeTab === 'benchPoints' ? 'active' : ''}`}
          onClick={() => setActiveTab('benchPoints')}
        >
          🪑 Bench Points
        </button>
        <button
          className={`tab ${activeTab === 'weekly' ? 'active' : ''}`}
          onClick={() => setActiveTab('weekly')}
        >
          📊 Weekly Highlights
        </button>
      </div>

      {activeTab === 'benchPoints' && (
        <div className="stats-content">
          <h3>Points Left on the Bench (2025 Season)</h3>
          <p className="subtitle">Total points that could have been scored if optimal lineup decisions were made</p>

          <div className="bench-grid">
            {benchData.map((team, idx) => (
              <div key={team.rank} className="bench-card">
                <div className="bench-rank">{team.rank}</div>
                <div className="bench-team">{team.team}</div>
                <div className="bench-stats">
                  <div className="stat-item">
                    <span className="label">Total Bench Points</span>
                    <span className="value">{team.total}</span>
                  </div>
                  <div className="stat-item">
                    <span className="label">Weekly Average</span>
                    <span className="value">{team.avg}</span>
                  </div>
                </div>
                <div className="weekly-breakdown">
                  {[1, 2, 3, 4, 5, 6].map(week => {
                    const points = parseFloat(team[`week${week}`] || 0);
                    return (
                      <div
                        key={week}
                        className="week-bar"
                        style={{
                          backgroundColor: points > 50 ? '#c41e3a' : points > 30 ? '#d4af37' : '#e0e0e0',
                          height: `${Math.min(points / 100 * 100, 100)}%`
                        }}
                        title={`W${week}: ${points} pts`}
                      />
                    );
                  })}
                </div>
                <div className="week-labels">
                  {[1, 2, 3, 4, 5, 6].map(w => <span key={w}>W{w}</span>)}
                </div>
              </div>
            ))}
          </div>

          <div className="insights">
            <h4>📌 Key Insights</h4>
            <ul>
              <li>🔴 <strong>Most Bench Points (Season)</strong>: Jay Darji (394.42 pts) - Strategic depth paid off</li>
              <li>⚡ <strong>Most Cost-Effective Roster</strong>: Harrison Phillips (91.2 pts) - Best lineup management</li>
              <li>🎯 <strong>Most Bench Points (Avg/Week)</strong>: Jay Darji (63.8) - Shows roster management approach</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'weekly' && (
        <div className="stats-content">
          <h3>Weekly Highlights & Awards (2025 Season)</h3>

          <div className="weekly-list">
            {weeklyData.map((week, idx) => (
              <div key={idx} className="week-card">
                <div className="week-header">
                  <h4>Week {week.week}</h4>
                  <span className="high-score">High Score: {week.mostPoints} ({week.pointsScored})</span>
                </div>

                <div className="week-awards">
                  <div className="award">
                    <span className="award-icon">🌟</span>
                    <div className="award-content">
                      <strong>Best Individual Performance</strong>
                      <p>{week.bestPerformance}</p>
                    </div>
                  </div>

                  <div className="award">
                    <span className="award-icon">⚔️</span>
                    <div className="award-content">
                      <strong>Matchup of the Week</strong>
                      <p>{week.matchupOfWeek}</p>
                    </div>
                  </div>

                  <div className="award">
                    <span className="award-icon">📈</span>
                    <div className="award-content">
                      <strong>Best Midweek Pickup</strong>
                      <p>{week.bestPickup}</p>
                    </div>
                  </div>

                  <div className="award">
                    <span className="award-icon">📉</span>
                    <div className="award-content">
                      <strong>Worst Performance</strong>
                      <p>{week.worstPerformance}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
