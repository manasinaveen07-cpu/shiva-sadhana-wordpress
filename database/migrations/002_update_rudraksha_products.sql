-- ==============================================================================
-- Migration 002: Populate Shop Products with Uploaded Rudraksha Mala Assets
-- ==============================================================================

UPDATE products
SET
  slug = 'shiva-sadhana-rudraksha-mala',
  name = 'Shiva Sadhana Original Rudraksha Mala',
  short_description = 'Good for health, wealth and prosperity. Original Rudraksha Mala by Shiva Sadhana.',
  description = 'Authentic Shiva Sadhana Original Rudraksha Mala packaged in a protective keepsake case. Contact team@shivasadhana.in for bulk enquiries.',
  image_url = '/assets/rudraksha-1.jpg'
WHERE id = 31 AND slug = 'sacred-offering-1';

UPDATE products
SET
  slug = 'rudraksha-mala-tassel-edition',
  name = 'Rudraksha Mala — Traditional Tassel',
  short_description = 'Original Rudraksha Mala with sacred yellow tassel for daily japa and meditation.',
  description = 'Original Shiva Sadhana Rudraksha Mala finished with a traditional yellow tassel. Good for health, wealth and prosperity.',
  image_url = '/assets/rudraksha-2.jpg'
WHERE id = 32 AND slug = 'sacred-offering-2';

UPDATE products
SET
  slug = 'rudraksha-mala-gift-box',
  name = 'Rudraksha Mala — Keepsake Box Set',
  short_description = 'Original Rudraksha Mala beads presented in the Shiva Sadhana keepsake box.',
  description = 'Original Rudraksha Mala stored in a clear Shiva Sadhana presentation box for safe travel and daily sadhana.',
  image_url = '/assets/rudraksha-3.jpg'
WHERE id = 33 AND slug = 'sacred-offering-3';
