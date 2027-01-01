-- ==============================================================================
-- Migration 003: Update Product #32 with Rudraksha 2 (Lab-Tested 5-Mukhi Mala)
-- ==============================================================================

UPDATE products
SET
  slug = 'natural-5-mukhi-rudraksha-mala-lab-tested',
  name = 'Natural 5-Mukhi Rudraksha Mala (Lab Tested)',
  short_description = 'RGRTL Lab-Tested Natural 5-Mukhi Rudraksha Mala (8.0–9.0 mm, Round, Brown) — ideal for Mantra Jaap and peace of mind.',
  description = 'Lab Tested by RGRTL (Rudraksha & Gems Research Testing Lab, ISO 9001:2015 Certified Lab). Shape: Round, Color: Brown, Measurement: 8.0–9.0 mm, Faces: Five (5). Multiplies the effect of mantra chanting, protects against negativity, and promotes calm.',
  image_url = '/assets/rudraksha-2-front.jpg'
WHERE id = 32;
