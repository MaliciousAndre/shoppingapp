const express = require('express');
const db = require('../db/connection');

const router = express.Router();

router.get('/search', async (req, res, next) => {
  try {
    const { q, store_id } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Query parameter required', code: 'MISSING_QUERY' });
    }

    let query = `
      SELECT i.*, c.name as category_name,
             il.aisle_id, il.bay, il.shelf, il.is_available, il.stock_level
      FROM items i
      LEFT JOIN categories c ON i.category_id = c.id
      LEFT JOIN item_locations il ON i.id = il.item_id
      WHERE LOWER(i.name) LIKE LOWER($1)
    `;

    const params = [`%${q}%`];

    if (store_id) {
      query += ' AND (il.store_id = $2 OR il.store_id IS NULL)';
      params.push(store_id);
    }

    query += ' LIMIT 20';

    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.get('/:id/location/:storeId', async (req, res, next) => {
  try {
    const { id, storeId } = req.params;

    const result = await db.query(`
      SELECT il.*, a.aisle_number, a.name as aisle_name
      FROM item_locations il
      JOIN aisles a ON il.aisle_id = a.id
      WHERE il.item_id = $1 AND il.store_id = $2
    `, [id, storeId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item location not found', code: 'LOCATION_NOT_FOUND' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.get('/:id/alternatives', async (req, res, next) => {
  try {
    const { id } = req.params;

    const itemResult = await db.query(
      'SELECT category_id FROM items WHERE id = $1',
      [id]
    );

    if (itemResult.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found', code: 'ITEM_NOT_FOUND' });
    }

    const categoryId = itemResult.rows[0].category_id;

    const result = await db.query(`
      SELECT i.* FROM items i
      WHERE i.category_id = $1 AND i.id != $2
      LIMIT 5
    `, [categoryId, id]);

    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
