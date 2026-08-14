// api/awards.js - Vercel serverless function
// Endpoint: /api/awards/current-week

import leagueData from '../data/leagueData.json';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Get current week's awards
    const currentWeekAwards = leagueData.awards['week_1_2025'] || [];

    // Define award structure with icons
    const awardsList = [
      {
        name: 'High Score',
        icon: '🔥',
        winner: currentWeekAwards.highScore?.winner || 'TBD',
        value: currentWeekAwards.highScore?.value || 0,
        type: 'scoring',
      },
      {
        name: 'Bench Blaster',
        icon: '🪑',
        winner: currentWeekAwards.benchBlaster?.winner || 'TBD',
        value: currentWeekAwards.benchBlaster?.value || 0,
        type: 'bench',
      },
      {
        name: 'Upset of the Week',
        icon: '😱',
        winner: currentWeekAwards.upset?.winner || 'TBD',
        teams: currentWeekAwards.upset?.teams || [],
        margin: currentWeekAwards.upset?.margin || 0,
        type: 'upset',
      },
      {
        name: 'Closest Matchup',
        icon: '⚔️',
        teams: currentWeekAwards.closest?.teams || [],
        margin: currentWeekAwards.closest?.margin || 0,
        type: 'close',
      },
    ];

    res.status(200).json(awardsList);
  } catch (error) {
    console.error('Error fetching awards:', error);
    res.status(500).json({ error: 'Failed to fetch awards' });
  }
}
