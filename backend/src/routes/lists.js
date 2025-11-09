const express = require('express');
const db = require('../db/connection');
const { authenticate } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

const router = express.Router();

router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    const result = await db.query(
      'SELECT sl.*, s.name as store_name FROM shopping_lists sl LEFT JOIN stores s ON sl.store_id = s.id WHERE sl.user_id = $1 ORDER BY sl.updated_at DESC',
      [req.user.userId]
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.post('/',
  body('name').notEmpty(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, store_id } = req.body;

      const result = await db.query(
        'INSERT INTO shopping_lists (user_id, name, store_id) VALUES ($1, $2, $3) RETURNING *',
        [req.user.userId, name, store_id]
      );

      res.status(201).json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  }
);

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const listResult = await db.query(
      'SELECT sl.*, s.name as store_name FROM shopping_lists sl LEFT JOIN stores s ON sl.store_id = s.id WHERE sl.id = $1 AND sl.user_id = $2',
      [id, req.user.userId]
    );

    if (listResult.rows.length === 0) {
      return res.status(404).json({ error: 'List not found', code: 'LIST_NOT_FOUND' });
    }

    const itemsResult = await db.query(
      'SELECT li.*, i.name, i.sku FROM list_items li LEFT JOIN items i ON li.item_id = i.id WHERE li.list_id = $1',
      [id]
    );

    res.json({
      ...listResult.rows[0],
      items: itemsResult.rows
    });
  } catch (error) {
    next(error);
  }
});

router.post('/:id/items',
  body('item_name').notEmpty(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const { item_id, item_name, quantity = 1 } = req.body;

      const listCheck = await db.query(
        'SELECT id FROM shopping_lists WHERE id = $1 AND user_id = $2',
        [id, req.user.userId]
      );

      if (listCheck.rows.length === 0) {
        return res.status(404).json({ error: 'List not found', code: 'LIST_NOT_FOUND' });
      }

      const result = await db.query(
        'INSERT INTO list_items (list_id, item_id, item_name, quantity) VALUES ($1, $2, $3, $4) RETURNING *',
        [id, item_id, item_name, quantity]
      );

      res.status(201).json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  }
);

router.delete('/:id/items/:itemId', async (req, res, next) => {
  try {
    const { id, itemId } = req.params;

    const listCheck = await db.query(
      'SELECT id FROM shopping_lists WHERE id = $1 AND user_id = $2',
      [id, req.user.userId]
    );

    if (listCheck.rows.length === 0) {
      return res.status(404).json({ error: 'List not found', code: 'LIST_NOT_FOUND' });
    }

    await db.query(
      'DELETE FROM list_items WHERE id = $1 AND list_id = $2',
      [itemId, id]
    );

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      'DELETE FROM shopping_lists WHERE id = $1 AND user_id = $2',
      [id, req.user.userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'List not found', code: 'LIST_NOT_FOUND' });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
