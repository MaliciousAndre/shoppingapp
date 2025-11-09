const express = require('express');
const db = require('../db/connection');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const result = await db.query(
      'SELECT id, name, address, map_config, created_at FROM stores ORDER BY name'
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      'SELECT * FROM stores WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Store not found', code: 'STORE_NOT_FOUND' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.get('/:id/aisles', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      'SELECT * FROM aisles WHERE store_id = $1 AND is_blocked = FALSE ORDER BY aisle_number',
      [id]
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
