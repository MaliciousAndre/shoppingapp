const express = require('express');
const db = require('../db/connection');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);
router.use(requireRole('admin'));

router.post('/stores', async (req, res, next) => {
  try {
    const { name, address, map_config } = req.body;

    const result = await db.query(
      'INSERT INTO stores (name, address, map_config) VALUES ($1, $2, $3) RETURNING *',
      [name, address, JSON.stringify(map_config || {})]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.post('/aisles', async (req, res, next) => {
  try {
    const { store_id, aisle_number, name, position } = req.body;

    const result = await db.query(
      'INSERT INTO aisles (store_id, aisle_number, name, position) VALUES ($1, $2, $3, $4) RETURNING *',
      [store_id, aisle_number, name, JSON.stringify(position || {})]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.put('/aisles/:id/block', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { is_blocked } = req.body;

    const result = await db.query(
      'UPDATE aisles SET is_blocked = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [is_blocked, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.post('/items', async (req, res, next) => {
  try {
    const { sku, name, description, category_id, image_url } = req.body;

    const result = await db.query(
      'INSERT INTO items (sku, name, description, category_id, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [sku, name, description, category_id, image_url]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.post('/item-locations', async (req, res, next) => {
  try {
    const { item_id, store_id, aisle_id, bay, shelf, position, is_available, stock_level } = req.body;

    const result = await db.query(
      'INSERT INTO item_locations (item_id, store_id, aisle_id, bay, shelf, position, is_available, stock_level) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (item_id, store_id) DO UPDATE SET aisle_id = $3, bay = $4, shelf = $5, position = $6, is_available = $7, stock_level = $8, updated_at = NOW() RETURNING *',
      [item_id, store_id, aisle_id, bay, shelf, JSON.stringify(position || {}), is_available, stock_level]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.put('/item-locations/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { is_available, stock_level } = req.body;

    const result = await db.query(
      'UPDATE item_locations SET is_available = COALESCE($1, is_available), stock_level = COALESCE($2, stock_level), updated_at = NOW() WHERE id = $3 RETURNING *',
      [is_available, stock_level, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
