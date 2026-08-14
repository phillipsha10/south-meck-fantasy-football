// api/stories.js - Vercel serverless function
// Endpoint: /api/stories/current-week

import leagueData from '../data/leagueData.json';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const currentStandings = leagueData.standings['2025'];
    const previousStandings = leagueData.standings['2024'];
    const matchups = leagueData.matchups['week_1_2025'] || [];

    const stories = [];

    // Story 1: Upsets
    matchups.forEach((matchup) => {
      const awayTeam = currentStandings.find((t) => t.id === matchup.awayTeam);
      const homeTeam = currentStandings.find((t) => t.id === matchup.homeTeam);

      if (awayTeam && homeTeam) {
        const awayRank = currentStandings.findIndex((t) => t.id === matchup.awayTeam) + 1;
        const homeRank = currentStandings.findIndex((t) => t.id === matchup.homeTeam) + 1;

        if (matchup.winner === 'away' && awayRank > homeRank) {
          stories.push({
            type: 'upset',
            icon: '🔥',
            title: `${awayTeam.owner} Upsets ${homeTeam.owner}`,
            description: `${awayTeam.owner} pulled off a stunning upset over ${homeTeam.owner}, winning ${matchup.awayScore}-${matchup.homeScore}.`,
            teams: [awayTeam.owner, homeTeam.owner],
            margin: Math.abs(matchup.awayScore - matchup.homeScore),
          });
        }
      }
    });

    // Story 2: Winning Streaks
    currentStandings.forEach((team) => {
      const streak = team.recentRecord || [];
      const wins = streak.filter((w) => w === 'W').length;

      if (wins >= 3) {
        stories.push({
          type: 'streak',
          icon: '🚀',
          title: `${team.owner} on Fire!`,
          description: `${team.owner} has won ${wins} straight games. Look out, league!`,
          team: team.owner,
        });
      }
    });

    // Story 3: High Scoring Performance
    const highScorer = currentStandings.reduce((prev, current) =>
      prev.pointsFor > current.pointsFor ? prev : current
    );

    stories.push({
      type: 'milestone',
      icon: '⭐',
      title: `${highScorer.owner} Torches League`,
      description: `${highScorer.owner} put up ${highScorer.pointsFor.toFixed(1)} points this week, the highest score of the season so far.`,
      team: highScorer.owner,
      value: highScorer.pointsFor,
    });

    // Story 4: Close Calls
    const closeMatchups = matchups.filter((m) => Math.abs(m.awayScore - m.homeScore) < 1.5);

    if (closeMatchups.length > 0) {
      const closest = closeMatchups[0];
      const awayTeam = currentStandings.find((t) => t.id === closest.awayTeam);
      const homeTeam = currentStandings.find((t) => t.id === closest.homeTeam);

      stories.push({
        type: 'close',
        icon: '⚔️',
        title: 'Nail Biter!',
        description: `${awayTeam.owner} barely edged out ${homeTeam.owner} in the closest matchup of the week, ${closest.awayScore}-${closest.homeScore}.`,
        teams: [awayTeam.owner, homeTeam.owner],
        margin: Math.abs(closest.awayScore - closest.homeScore),
      });
    }

    // Story 5: Trending Teams
    currentStandings.slice(0, 5).forEach((team) => {
      const trend = calculateTrend(team);

      if (trend === 'up') {
        stories.push({
          type: 'projection',
          icon: '📈',
          title: `${team.owner} Making Moves`,
          description: `${team.owner} is trending upward with recent improvements to their roster. Watch out!`,
          team: team.owner,
        });
      }
    });

    res.status(200).json(stories);
  } catch (error) {
    console.error('Error generating stories:', error);
    res.status(500).json({ error: 'Failed to generate stories' });
  }
}

// Helper function to calculate team trend
function calculateTrend(team) {
  const recentRecord = team.recentRecord || [];
  const recentWins = recentRecord.filter((w) => w === 'W').length;

  if (recentWins >= 2) return 'up';
  if (recentWins === 0) return 'down';
  return 'stable';
}
