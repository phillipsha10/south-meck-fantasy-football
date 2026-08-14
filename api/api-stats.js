const leagueData = require('../data/leagueData.json');

export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { type = 'all' } = req.query;

  try {
    const stats = leagueData?.stats || {};

    if (type === 'benchPoints') {
      return res.status(200).json({
        success: true,
        data: stats.benchPoints || []
      });
    }

    if (type === 'weekly') {
      return res.status(200).json({
        success: true,
        data: stats.weekly || []
      });
    }

    // Return all stats
    return res.status(200).json({
      success: true,
      data: stats,
      season: 2025
    });

  } catch (error) {
    console.error('Stats API Error:', error);
    return res.status(500).json({
      error: 'Failed to fetch stats data',
      message: error.message
    });
  }
}
