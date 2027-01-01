import { getDb } from '../database/connection.js';
import { currentMysqlTimestamp } from '../utils/sanitizer.js';
import { generateReferenceCode } from '../utils/referenceCode.js';

export const OrderModel = {
  create({ customerName, customerEmail, customerPhone, shippingAddress, items, subtotal, couponCode, discountAmount, total }) {
    const db = getDb();
    const now = currentMysqlTimestamp();
    const orderNumber = generateReferenceCode('ORD');

    const info = db
      .prepare(`
        INSERT INTO orders (
          order_number, customer_name, customer_email, customer_phone,
          shipping_address, items, subtotal, coupon_code, discount_amount,
          total, payment_status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_gateway', ?)
      `)
      .run(
        orderNumber,
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        JSON.stringify(items),
        subtotal,
        couponCode || '',
        discountAmount,
        total,
        now
      );

    return {
      id: Number(info.lastInsertRowid),
      order_number: orderNumber,
      subtotal,
      coupon_code: couponCode || '',
      discount_amount: discountAmount,
      total,
      payment_status: 'pending_gateway',
      created_at: now,
    };
  },

  listAll() {
    const db = getDb();
    return db
      .prepare('SELECT * FROM orders ORDER BY created_at DESC, id DESC')
      .all()
      .map((row) => ({
        ...row,
        items: JSON.parse(row.items || '[]'),
      }));
  },
};
