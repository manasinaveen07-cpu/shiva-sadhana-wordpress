import { CatalogModel } from '../models/catalogModel.js';
import { OrderModel } from '../models/orderModel.js';
import { calculateOrderTotals } from '../services/pricingService.js';
import { validateOrder } from '../validators/submissionValidator.js';

export function createOrder(req, res) {
  const validation = validateOrder(req.body);
  if (!validation.ok) {
    return res.status(validation.status).json({
      success: false,
      message: validation.message,
      fields: validation.fields,
    });
  }

  const { customerName, customerEmail, customerPhone, shippingAddress, couponCode, items } = validation.data;
  const normalizedItems = items.map((item) => {
    const dbProduct = item.id ? CatalogModel.getProductById(item.id) : null;
    const price = dbProduct ? Number(dbProduct.price) : Number(item.price || 0);
    return {
      id: dbProduct ? dbProduct.id : Number(item.id || 0),
      name: dbProduct ? dbProduct.name : String(item.name || 'Sacred Offering'),
      price,
      quantity: Math.max(1, Number.parseInt(item.quantity, 10) || 1),
    };
  });

  const promo = CatalogModel.getSetting('promo', { coupon: 'SHIVA10', discountPercent: 10 });
  const totals = calculateOrderTotals(normalizedItems, couponCode, promo);

  const created = OrderModel.create({
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress,
    items: normalizedItems,
    subtotal: totals.subtotal,
    couponCode: totals.couponCode,
    discountAmount: totals.discountAmount,
    total: totals.total,
  });

  return res.status(201).json({
    success: true,
    data: {
      ...created,
      message: `Order ${created.order_number} recorded. Online Razorpay processing will be activated prior to production launch; no payment has been charged.`,
    },
  });
}
