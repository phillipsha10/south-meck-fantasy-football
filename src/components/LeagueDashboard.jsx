import React, { useState, useEffect } from 'react';
import StandingsTable from '../components/StandingsTable';
import Storylines from '../components/Storylines';
import AwardTracker from '../components/AwardTracker';
import ChampionshipHistory from '../components/ChampionshipHistory';
import StatsTracker from '../components/StatsTracker';

function LeagueDashboard({ user }) {
  const [standings, setStandings] = useState([]);
  const [awards, setAwards] = useState([]);
  const [stories, setStories] = useState([]);
  const [champions, setChampions] = useState([]);
  const [leagueData, setLeagueData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('standings');

  useEffect(() => {
    fetchLeagueData();
  }, []);

  const fetchLeagueData = async () => {
    try {
      setLoading(true);

      // Fetch all league data including stats
      const leagueRes = await fetch('/data/leagueData.json');
      const leagueFullData = await leagueRes.json();
      setLeagueData(leagueFullData);

      // Fetch standings
      const standingsRes = await fetch('/api/standings/current');
      const standingsData = await standingsRes.json();
      setStandings(standingsData);

      // Fetch this week's awards
      const awardsRes = await fetch('/api/awards/current-week');
      const awardsData = await awardsRes.json();
      setAwards(awardsData);

      // Fetch storylines
      const storiesRes = await fetch('/api/stories/current-week');
      const storiesData = await storiesRes.json();
      setStories(storiesData);

      // Fetch championship history
      const champRes = await fetch('/api/history/champions');
      const champData = await champRes.json();
      setChampions(champData);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching league data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container"><p>Loading league data...</p></div>;
  }

  return (
    <div className="league-dashboard">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header">
          <h1>⚡ League Central</h1>
          <p>South Meck Fantasy Football League</p>
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-btn ${activeTab === 'standings' ? 'active' : ''}`}
            onClick={() => setActiveTab('standings')}
          >
            📊 Standings
          </button>
          <button
            className={`tab-btn ${activeTab === 'stories' ? 'active' : ''}`}
            onClick={() => setActiveTab('stories')}
          >
            📰 Storylines
          </button>
          <button
            className={`tab-btn ${activeTab === 'awards' ? 'active' : ''}`}
            onClick={() => setActiveTab('awards')}
          >
            🏆 Awards
          </button>
          <button
            className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            📈 Stats
          </button>
          <button
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            📚 History
          </button>
        </div>

        {/* Standings Tab */}
        {activeTab === 'standings' && (
          <div className="tab-content">
            <div className="section-card">
              <h2>Current Standings</h2>
              <StandingsTable standings={standings} />
            </div>
          </div>
        )}

        {/* Storylines Tab */}
        {activeTab === 'stories' && (
          <div className="tab-content">
            <div className="section-card">
              <h2>This Week's Storylines</h2>
              <Storylines stories={stories} />
            </div>
          </div>
        )}

        {/* Awards Tab */}
        {activeTab === 'awards' && (
          <div className="tab-content">
            <div className="section-card">
              <h2>Weekly Awards</h2>
              <AwardTracker awards={awards} />
            </div>
          </div>
        )}

        {/* Stats Tab */}
        {activeTab === 'stats' && leagueData && (
          <div className="tab-content">
            <div className="section-card">
              <h2>Season Stats & Insights</h2>
              <StatsTracker leagueData={leagueData} />
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="tab-content">
            <div className="section-card">
              <h2>Championship History (2014-2025)</h2>
              <ChampionshipHistory champions={champions} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LeagueDashboard;
