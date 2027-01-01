-- ==============================================================================
-- Migration 005: Populate Travel Packages & Accommodation Categories with Real Assets
-- ==============================================================================

-- Update Varanasi & International Travel Packages (#34-#37) and add #42-#44
UPDATE travel_packages
SET
  title = 'Varanasi, Prayagraj, Ayodhya & Sarnath Combo Tour',
  country = 'Varanasi • Prayagraj • Ayodhya • Sarnath',
  description = '5 Nights / 6 Days sacred pilgrimage combo including Transportation, Meals, Flight Tickets, Accommodation, and Sightseeing.',
  price_label = 'Contact us for the best price',
  image_url = '/assets/travel/varanasi.jpg'
WHERE id = 34;

UPDATE travel_packages
SET
  title = 'Dubai Tour Package',
  country = 'Dubai',
  description = 'Welcome to Dubai — curated skyline, desert, and cultural getaway with Shiva Sadhana travel support.',
  price_label = 'Contact for Package Price',
  image_url = '/assets/travel/dubai-1.jpg'
WHERE id = 35;

UPDATE travel_packages
SET
  title = 'Malaysia Group Tour Package',
  country = 'Malaysia',
  description = 'Genting Highlands & Kuala Lumpur Group Tour Package — 5 Days / 4 Nights (2 Days in GH, 2 Days in KL).',
  price_label = 'Contact for Package Price',
  image_url = '/assets/travel/malaysia-1.jpg'
WHERE id = 36;

UPDATE travel_packages
SET
  title = 'Singapore Tour Package',
  country = 'Singapore',
  description = '4 Nights stay in Singapore, Night Safari, Universal Studio, Half Day City Tour, Return Airport Transfer, Singapore Visa & Daily Breakfast.',
  price_label = 'Contact for Package Price',
  image_url = '/assets/travel/singapore-1.jpg'
WHERE id = 37;

INSERT OR IGNORE INTO travel_packages (id, scope, title, country, description, price_label, image_url, sort_order) VALUES
(42, 'international', 'Sri Lanka Group Tour', 'Sri Lanka', '5 Days & 4 Nights group tour including Flights, Accommodation, Breakfast & Dinner, Ella Train Ride, Transportation & Tour Guide.', 'Contact for Package Price', '/assets/travel/srilanka-1.jpg', 5),
(43, 'international', 'Thailand Tour Package', 'Thailand', 'Explore the beauty of Thailand with special promotional benefits and curated temple & cultural sightseeing.', 'Contact for Package Price', '/assets/travel/thailand-1.jpg', 6),
(44, 'international', 'Philippines Island Package', 'Philippines', 'A whole world on a single island — curated coastal retreat and family holiday in the Philippines.', 'Contact for Package Price', '/assets/travel/philippines-1.jpg', 7);

-- Update Shiva Sadhana Guest House (#38-#41) and add #45 + PM Resort (#46-#49)
UPDATE room_categories
SET
  title = 'Deluxe AC Room',
  description = 'Shiva Sadhana Guest House — spacious air-conditioned room with calm lighting and peaceful ambiance.',
  facilities = '["Air conditioning","Comfortable double bed & fresh linens","Private attached bathroom","Satvik meal option available"]',
  image_url = '/assets/rooms/deluxe-ac/1.jpg'
WHERE id = 38;

UPDATE room_categories
SET
  title = 'Modern Double AC Room',
  description = 'Shiva Sadhana Guest House — modern double-bed AC room tailored for couples and pilgrims.',
  facilities = '["Air conditioning","Double bed with fresh bedding","Clean private bath","Satvik meal option available"]',
  image_url = '/assets/rooms/modern-double/1.jpg'
WHERE id = 39;

UPDATE room_categories
SET
  title = 'Modern Single AC Room',
  description = 'Shiva Sadhana Guest House — quiet single-occupancy AC room ideal for solo sadhaks and travelers.',
  facilities = '["Air conditioning","Single bed for solo seekers","Quiet peaceful stay","Satvik meal option available"]',
  image_url = '/assets/rooms/modern-single/1.jpg'
WHERE id = 40;

UPDATE room_categories
SET
  title = 'Non AC Room',
  description = 'Shiva Sadhana Guest House — clean, well-ventilated non-AC room with wardrobe storage and natural light.',
  facilities = '["Natural ventilation & ceiling fan","Double bed & wardrobe storage","Calm homely environment","Satvik meal option available"]',
  image_url = '/assets/rooms/non-ac/1.jpg'
WHERE id = 41;

INSERT OR IGNORE INTO room_categories (id, title, description, price_label, facilities, image_url, sort_order) VALUES
(45, 'Dormitory Room', 'Shiva Sadhana Guest House — comfortable group dormitory ideal for pilgrim groups and retreat participants.', '', '["Multiple individual beds","Individual bedside lighting & power","Clean shared facilities","Ideal for yatris & groups"]', '/assets/rooms/dormitory/1.jpg', 5),
(46, 'Maharaja Suite — PM Resort', 'PM Resort partner luxury suite featuring ornate ceiling artwork, royal bed, and seating area.', '', '["King-size royal bed","Private sitting lounge","Heritage decor & AC","LED TV & kettle service"]', '/assets/rooms/maharaja-suite/1.jpg', 6),
(47, 'Palace House — PM Resort', 'PM Resort partner suite featuring traditional indoor wooden swing, carved screen, and serene comfort.', '', '["Traditional indoor jhula swing","Air conditioning & mini-fridge","LED TV & tea service","Private seating chairs"]', '/assets/rooms/palace-house/1.jpg', 7),
(48, 'Village House — PM Resort', 'PM Resort bamboo-crafted cottages offering an authentic, peaceful countryside retreat experience.', '', '["Handcrafted bamboo cottage","Private veranda seating","Surrounded by resort lawns","Peaceful evening lighting"]', '/assets/rooms/village-house/1.avif', 8),
(49, 'PM Resort Outdoor & Grounds', 'Open sandstone courtyards, pavilions, and tranquil resort grounds at PM Resort.', '', '["Marble chhatri pavilions","Landscaped courtyard pathways","Event & gathering spaces","Serene open-air ambiance"]', '/assets/rooms/pm-outdoor/1.avif', 9);
