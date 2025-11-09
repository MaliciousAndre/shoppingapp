require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./connection');
const { v4: uuidv4 } = require('uuid');

async function seed() {
  try {
    console.log('Seeding database...');

    const adminPassword = await bcrypt.hash('admin123', 10);
    const shopperPassword = await bcrypt.hash('shopper123', 10);

    const adminUser = await db.query(
      `INSERT INTO users (email, password_hash, role)
       VALUES ($1, $2, $3)
       ON CONFLICT (email) DO UPDATE SET password_hash = $2
       RETURNING id`,
      ['admin@example.com', adminPassword, 'admin']
    );

    const shopperUser = await db.query(
      `INSERT INTO users (email, password_hash, role)
       VALUES ($1, $2, $3)
       ON CONFLICT (email) DO UPDATE SET password_hash = $2
       RETURNING id`,
      ['shopper@example.com', shopperPassword, 'shopper']
    );

    console.log('Users created');

    const store = await db.query(
      `INSERT INTO stores (name, address, map_config)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [
        'Downtown Grocery',
        '123 Main St, City, State 12345',
        JSON.stringify({
          width: 1000,
          height: 800,
          entrance: { x: 50, y: 400 }
        })
      ]
    );

    const storeId = store.rows[0].id;
    console.log('Store created:', storeId);

    const aisles = [];
    for (let i = 1; i <= 10; i++) {
      const result = await db.query(
        `INSERT INTO aisles (store_id, aisle_number, name, position)
         VALUES ($1, $2, $3, $4)
         RETURNING id`,
        [
          storeId,
          `A${i}`,
          `Aisle ${i}`,
          JSON.stringify({ x: 100 + i * 80, y: 400 })
        ]
      );
      aisles.push(result.rows[0].id);
    }

    console.log('Aisles created');

    const categories = await db.query(
      `INSERT INTO categories (name)
       VALUES ('Produce'), ('Dairy'), ('Meat'), ('Bakery'), ('Canned Goods'),
              ('Snacks'), ('Beverages'), ('Frozen'), ('Cleaning'), ('Personal Care')
       RETURNING id`
    );

    const categoryIds = categories.rows.map(r => r.id);
    console.log('Categories created');

    const items = [
      { sku: 'PROD001', name: 'Bananas', category: 0, aisle: 0 },
      { sku: 'PROD002', name: 'Apples', category: 0, aisle: 0 },
      { sku: 'PROD003', name: 'Lettuce', category: 0, aisle: 0 },
      { sku: 'DAIRY001', name: 'Milk', category: 1, aisle: 1 },
      { sku: 'DAIRY002', name: 'Eggs', category: 1, aisle: 1 },
      { sku: 'DAIRY003', name: 'Cheese', category: 1, aisle: 1 },
      { sku: 'MEAT001', name: 'Chicken Breast', category: 2, aisle: 2 },
      { sku: 'MEAT002', name: 'Ground Beef', category: 2, aisle: 2 },
      { sku: 'BAKERY001', name: 'Bread', category: 3, aisle: 3 },
      { sku: 'BAKERY002', name: 'Bagels', category: 3, aisle: 3 },
      { sku: 'CAN001', name: 'Tomato Sauce', category: 4, aisle: 4 },
      { sku: 'CAN002', name: 'Black Beans', category: 4, aisle: 4 },
      { sku: 'CAN003', name: 'Soup', category: 4, aisle: 4 },
      { sku: 'SNACK001', name: 'Chips', category: 5, aisle: 5 },
      { sku: 'SNACK002', name: 'Cookies', category: 5, aisle: 5 },
      { sku: 'BEV001', name: 'Orange Juice', category: 6, aisle: 6 },
      { sku: 'BEV002', name: 'Soda', category: 6, aisle: 6 },
      { sku: 'FROZ001', name: 'Ice Cream', category: 7, aisle: 7 },
      { sku: 'FROZ002', name: 'Frozen Pizza', category: 7, aisle: 7 },
      { sku: 'CLEAN001', name: 'Dish Soap', category: 8, aisle: 8 },
      { sku: 'CLEAN002', name: 'Laundry Detergent', category: 8, aisle: 8 },
      { sku: 'CARE001', name: 'Shampoo', category: 9, aisle: 9 },
      { sku: 'CARE002', name: 'Toothpaste', category: 9, aisle: 9 }
    ];

    for (const item of items) {
      const itemResult = await db.query(
        `INSERT INTO items (sku, name, category_id)
         VALUES ($1, $2, $3)
         RETURNING id`,
        [item.sku, item.name, categoryIds[item.category]]
      );

      const itemId = itemResult.rows[0].id;
      const aisleId = aisles[item.aisle];

      await db.query(
        `INSERT INTO item_locations (item_id, store_id, aisle_id, bay, shelf, position, is_available, stock_level)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          itemId,
          storeId,
          aisleId,
          'B1',
          'S1',
          JSON.stringify({ x: 100 + item.aisle * 80, y: 400 }),
          true,
          Math.floor(Math.random() * 100) + 10
        ]
      );
    }

    console.log('Items and locations created');

    const shoppingList = await db.query(
      `INSERT INTO shopping_lists (user_id, name, store_id)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [shopperUser.rows[0].id, 'Weekly Shopping', storeId]
    );

    const listId = shoppingList.rows[0].id;

    const sampleItems = items.slice(0, 5);
    for (const item of sampleItems) {
      await db.query(
        `INSERT INTO list_items (list_id, item_name, quantity)
         VALUES ($1, $2, $3)`,
        [listId, item.name, Math.floor(Math.random() * 3) + 1]
      );
    }

    console.log('Sample shopping list created');

    console.log('\n=== SEED DATA SUMMARY ===');
    console.log('Admin user: admin@example.com / admin123');
    console.log('Shopper user: shopper@example.com / shopper123');
    console.log(`Store: ${storeId}`);
    console.log(`Items created: ${items.length}`);
    console.log(`Sample list: ${listId}`);
    console.log('=========================\n');

    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();
