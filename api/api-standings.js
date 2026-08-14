// api/standings.js - Vercel serverless function
// Endpoint: /api/standings/current

import leagueData from '../data/leagueData.json';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Current season (2025)
    const currentStandings = leagueData.standings['2025'];

    // Sort by wins, then by points for
    const sorted = [...currentStandings].sort((a, b) => {
      if (b.record.wins !== a.record.wins) {
        return b.record.wins - a.record.wins;
      }
      return b.pointsFor - a.pointsFor;
    });

    res.status(200).json(sorted);
  } catch (error) {
    console.error('Error fetching standings:', error);
    res.status(500).json({ error: 'Failed to fetch standings' });
  }
}
