const express = require('express');
const QRCode = require('qrcode');
const db = require('../db/connection');
const { authenticate } = require('../middleware/auth');
const RouteOptimizer = require('../services/routeOptimizer');

const router = express.Router();

router.post('/generate', async (req, res, next) => {
  try {
    const { list_id, store_id } = req.body;

    if (!list_id || !store_id) {
      return res.status(400).json({ error: 'List ID and Store ID required', code: 'MISSING_PARAMS' });
    }

    const listItemsResult = await db.query(`
      SELECT li.*, i.name, i.sku, il.aisle_id, il.bay, il.shelf, il.position, il.is_available,
             a.aisle_number, a.name as aisle_name, a.position as aisle_position
      FROM list_items li
      LEFT JOIN items i ON li.item_id = i.id
      LEFT JOIN item_locations il ON i.id = il.item_id AND il.store_id = $1
      LEFT JOIN aisles a ON il.aisle_id = a.id
      WHERE li.list_id = $2
    `, [store_id, list_id]);

    const itemsWithLocations = listItemsResult.rows.filter(item => item.position);

    if (itemsWithLocations.length === 0) {
      return res.status(400).json({
        error: 'No items with locations found',
        code: 'NO_LOCATIONS'
      });
    }

    const optimizer = new RouteOptimizer([], itemsWithLocations);
    const optimizedRoute = optimizer.optimize({ x: 0, y: 0 });

    const routeData = {
      list_id,
      store_id,
      items: optimizedRoute.route.map((item, index) => ({
        sequence: index + 1,
        item_name: item.item_name || item.name,
        aisle_number: item.aisle_number,
        aisle_name: item.aisle_name,
        bay: item.bay,
        shelf: item.shelf,
        position: item.position,
        is_available: item.is_available
      })),
      total_distance: optimizedRoute.totalDistance,
      estimated_time_minutes: optimizedRoute.estimatedTime
    };

    const routeResult = await db.query(
      'INSERT INTO routes (list_id, store_id, route_data, expires_at) VALUES ($1, $2, $3, NOW() + INTERVAL \'24 hours\') RETURNING id',
      [list_id, store_id, JSON.stringify(routeData)]
    );

    const routeId = routeResult.rows[0].id;

    const qrData = {
      route_id: routeId,
      type: 'shopping_route'
    };
    const qrCodeUrl = await QRCode.toDataURL(JSON.stringify(qrData));

    await db.query(
      'UPDATE routes SET qr_code = $1 WHERE id = $2',
      [qrCodeUrl, routeId]
    );

    await db.query(
      'INSERT INTO analytics_events (event_type, store_id, route_id, list_id, metadata) VALUES ($1, $2, $3, $4, $5)',
      ['route_generated', store_id, routeId, list_id, JSON.stringify({ item_count: itemsWithLocations.length })]
    );

    res.json({
      route_id: routeId,
      route_data: routeData,
      qr_code: qrCodeUrl
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      'SELECT * FROM routes WHERE id = $1 AND expires_at > NOW()',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Route not found or expired', code: 'ROUTE_NOT_FOUND' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
