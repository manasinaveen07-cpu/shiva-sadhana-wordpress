# Razorpay Integration Requirements — Shiva Sadhana

Per client instruction, **no live Razorpay credentials or active payment gateways have been configured** in this build. WooCommerce checkout is kept compatible for seamless activation by the client's team.

## Integration Steps for the Client Team

1. **Install Official Plugin**:
   - Install and activate **Razorpay for WooCommerce** (`woo-razorpay`) from the WordPress Plugin Directory.
2. **Configure API Credentials** (in `WooCommerce > Settings > Payments > Razorpay`):
   - Enter your **Key ID** and **Key Secret** from the Razorpay Dashboard (Test Mode first, then Live Mode after verification).
   - Configure the **Webhook Secret** and set the Webhook URL (`https://yourdomain.com/?wc-api=wc_razorpay`) in Razorpay Dashboard for `payment.captured` and `order.paid` events.
3. **Currency & Coupon Compatibility**:
   - WooCommerce currency is pre-configured to **INR (₹)**.
   - Native WooCommerce coupon `SHIVA10` (10% discount) applies automatically to cart totals before passing the final payable amount to Razorpay.
4. **Caching Exclusion Rule**:
   - Ensure `/cart/`, `/checkout/`, and `/my-account/` remain excluded from any page caching plugin added in production.
5. **Remove Readiness Notice**:
   - Once Razorpay is live, remove or update `ss_checkout_razorpay_readiness_notice()` in `wp-content/themes/shiva-sadhana-child/inc/woocommerce.php`.
