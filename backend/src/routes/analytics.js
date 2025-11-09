const express = require('express');
const db = require('../db/connection');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

router.post('/events', async (req, res, next) => {
  try {
    const { event_type, store_id, route_id, list_id, metadata } = req.body;

    if (!event_type) {
      return res.status(400).json({ error: 'Event type required', code: 'MISSING_EVENT_TYPE' });
    }

    const user_id = req.user?.userId || null;

    await db.query(
      'INSERT INTO analytics_events (event_type, user_id, store_id, route_id, list_id, metadata) VALUES ($1, $2, $3, $4, $5, $6)',
      [event_type, user_id, store_id, route_id, list_id, JSON.stringify(metadata || {})]
    );

    res.status(201).json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.get('/summary', authenticate, requireRole('admin'), async (req, res, next) => {
  try {
    const { store_id, start_date, end_date } = req.query;

    let query = 'SELECT event_type, COUNT(*) as count FROM analytics_events WHERE 1=1';
    const params = [];

    if (store_id) {
      params.push(store_id);
      query += ` AND store_id = $${params.length}`;
    }

    if (start_date) {
      params.push(start_date);
      query += ` AND created_at >= $${params.length}`;
    }

    if (end_date) {
      params.push(end_date);
      query += ` AND created_at <= $${params.length}`;
    }

    query += ' GROUP BY event_type ORDER BY count DESC';

    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
