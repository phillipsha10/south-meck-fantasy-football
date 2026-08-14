import React from 'react';
import './StandingsTable.css';

function StandingsTable({ standings }) {
  return (
    <div className="standings-table">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Team</th>
            <th>Owner</th>
            <th>Record</th>
            <th>Points For</th>
            <th>Points Against</th>
            <th>Strength</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((team, index) => (
            <tr key={team.id} className={`rank-${index + 1}`}>
              <td className="rank">
                <span className="rank-badge">{index + 1}</span>
              </td>
              <td className="team-name">
                <div className="team-info">
                  {team.teamLogo && <img src={team.teamLogo} alt={team.teamName} />}
                  <span>{team.teamName || `Team ${team.id}`}</span>
                </div>
              </td>
              <td className="owner">{team.owner}</td>
              <td className="record">
                <span className="wins">{team.record.wins}</span>-
                <span className="losses">{team.record.losses}</span>
              </td>
              <td className="pf">{team.pointsFor.toFixed(1)}</td>
              <td className="pa">{team.pointsAgainst.toFixed(1)}</td>
              <td className="strength">
                <div className="strength-bar">
                  <div
                    className="strength-fill"
                    style={{
                      width: `${Math.min((team.pointsFor / 1500) * 100, 100)}%`,
                    }}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Stats Summary */}
      <div className="standings-stats">
        <div className="stat">
          <strong>{standings[0]?.owner}</strong>
          <p>First Place</p>
        </div>
        <div className="stat">
          <strong>{standings[standings.length - 1]?.owner}</strong>
          <p>Last Place</p>
        </div>
        <div className="stat">
          <strong>
            {standings.reduce((max, team) => (team.pointsFor > max ? team.pointsFor : max), 0).toFixed(1)}
          </strong>
          <p>Highest Points For</p>
        </div>
      </div>
    </div>
  );
}

export default StandingsTable;
