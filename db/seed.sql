
-- SlotDrop Individual Finals
-- Sample workshop listings. All inventory is simulated demo data.

insert into public.products
(sku, name, category, description, provider_name, location,
 price, original_price, duration_minutes, stock)
values
(
  'SD001',
  'Mug-making + Painting',
  'Pottery',
  'Create and paint your own ceramic mug.',
  'Laro Ceramics',
  'Katipunan, Quezon City',
  2700.00, 3000.00, 180, 4
),
(
  'SD002',
  'Beginner''s Wheel-Throwing',
  'Pottery',
  'Explore the basics of shaping clay on a pottery wheel.',
  'Laro Ceramics',
  'Katipunan, Quezon City',
  2880.00, 3200.00, 180, 3
),
(
  'SD003',
  'Mug-making Workshop',
  'Pottery',
  'Learn basic handbuilding techniques while making a mug.',
  'Bumi & Ashe',
  'Cubao Expo, Quezon City',
  2385.00, 2650.00, 120, 2
),
(
  'SD004',
  'Free Form Pottery + Paint',
  'Pottery',
  'Shape a free-form pottery piece and add your own painted design.',
  'Bumi & Ashe',
  'Cubao Expo, Quezon City',
  2880.00, 3200.00, 180, 4
),
(
  'SD005',
  'Hand-Building — Single Session',
  'Pottery',
  'Try a beginner-friendly handbuilding pottery session.',
  'AMT Ceramics',
  'Tandang Sora, Quezon City',
  2610.00, 2900.00, 180, 1
),
(
  'SD006',
  'Wheel-Throwing Exploratory',
  'Pottery',
  'Explore wheel-throwing techniques in a single session.',
  'AMT Ceramics',
  'Tandang Sora, Quezon City',
  2610.00, 2900.00, 180, 0
),
(
  'SD007',
  'Open Painting Session',
  'Painting',
  'Enjoy a guided painting session and create your own artwork.',
  'Sip & Gogh',
  'Century City, Makati',
  1260.00, 1400.00, 180, 3
),
(
  'SD008',
  'Exploratory Wheel Workshop',
  'Pottery',
  'Get an introduction to pottery wheel techniques.',
  'Tahanan Pottery Shop & Studio',
  'Scout Tobias, Quezon City',
  2250.00, 2500.00, 180, 2
);
