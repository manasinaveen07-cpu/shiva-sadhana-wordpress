-- ==============================================================================
-- Migration 004: Update Product #33 with Shiva Sadhana Mahakumbh Kit (₹499)
-- ==============================================================================

UPDATE products
SET
  slug = 'shiva-sadhana-mahakumbh-kit',
  name = 'Shiva Sadhana Mahakumbh Kit',
  short_description = 'Sacred kit containing MahaKumbh Triveni Sangam Water, Kashi Vishwanath Bhasma/Vibhuti, Maha Kumbh Pooja Mitti & Kaal Bhairav Raksha Sutra.',
  description = 'Shiva Sadhana Mahakumbh Kit (MRP ₹499). Inside the box: MahaKumbh Triveni Sangam Water, Kashi Vishwanath Bhasma / Vibhuti, Maha Kumbh Pooja Mitti, and Kaal Bhairav Raksha Sutra.',
  price = 499,
  image_url = '/assets/mahakumbh-kit-contents.jpg'
WHERE id = 33;
