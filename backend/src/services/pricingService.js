export function calculateShraddhaTotal({ services = [], otherServiceDetail = '', foodArrangement = 'no', rates }) {
  const catalog = {
    asthi_visarjan: { label: 'Asthi Visarjan', price: Number(rates.asthi_visarjan || 0) },
    brahmin_bhojan_5: { label: '5 Brahmin Bhojan', price: Number(rates.brahmin_bhojan_5 || 0) },
    gau_daan: { label: 'Gau Daan', price: Number(rates.gau_daan || 0) },
    pind_daan: { label: 'Pind Daan', price: 0 },
    accommodation_assistance: { label: 'Accommodation Assistance', price: 0 },
    other: { label: `Other: ${otherServiceDetail}`, price: 0 },
  };

  let calculatedTotal = 0;
  const selectedBreakdown = [];

  for (const key of services) {
    if (catalog[key]) {
      const price = catalog[key].price;
      calculatedTotal += price;
      selectedBreakdown.push({
        key,
        label: catalog[key].label,
        price,
      });
    }
  }

  if (Number(rates.enable_food_pricing)) {
    if (foodArrangement === 'yes_traditional_bhojan' && Number(rates.food_traditional) > 0) {
      calculatedTotal += Number(rates.food_traditional);
    } else if (foodArrangement === 'family_only' && Number(rates.food_family_only) > 0) {
      calculatedTotal += Number(rates.food_family_only);
    }
  }

  return { selectedBreakdown, calculatedTotal };
}

export function calculateOrderTotals(items = [], couponCode = '', promo = { coupon: 'SHIVA10', discountPercent: 10 }) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);
  const normalizedCoupon = String(couponCode || '').trim().toUpperCase();
  const expectedCoupon = String(promo?.coupon || 'SHIVA10').toUpperCase();
  const discountPercent = Number(promo?.discountPercent || 10);

  let discountAmount = 0;
  let appliedCoupon = '';
  if (normalizedCoupon && normalizedCoupon === expectedCoupon) {
    discountAmount = Number(((subtotal * discountPercent) / 100).toFixed(2));
    appliedCoupon = expectedCoupon;
  }

  const total = Math.max(0, Number((subtotal - discountAmount).toFixed(2)));
  return { subtotal, couponCode: appliedCoupon, discountAmount, total };
}
