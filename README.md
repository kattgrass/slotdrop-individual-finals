SlotDrop - INDIVIDUAL FINALS

Empty slot, better price.
SlotDrop is a sample storefront for discovering creative workshops with discounted demo prices. It features pottery and painting sessions from studios around Metro Manila.

This is an individual academic project. The workshop listings and stock values are sample data adapted from the SlotDrop group business concept. They do not represent live availability, studio partnerships, real bookings, or actual payments.

Features
- Home page with a value proposition and featured workshops.
- Browse page that retrieves workshop records from Supabase.
- Search workshops by name using a query parameter.
- Detail page that retrieves one workshop by its ID.
- Loading, empty, error, and ready states.
- Retry actions when a request fails.
- Responsive layout for smaller screens.
- Sold-out and stock-status labels.

Technology
- React
- JavaScript
- Supabase REST API
- HTML and CSS

Project Structure
- src/CatalogModel.js — handles Supabase requests and retrieves workshop data.
- src/CatalogViewModel.js — manages catalog state, search, and the computed stock status.
- src/Catalog.js — renders the browse screen.
- src/DetailViewModel.js — manages detail-screen data and states.
- src/Detail.js — renders workshop details.
- src/Home.js — renders the home screen.
- src/App.js — handles the main application screens and navigation.
- db/schema.sql — creates the database tables and security policies.
- db/seed.sql — inserts sample workshop records.
- config.example.js — example configuration file.

Setup
1. Create a Supabase project.
2. Run db/schema.sql in the Supabase SQL Editor.
3. Run db/seed.sql to insert the sample data.
4. Copy config.example.js to config.js.
5. Add your Supabase project URL and publishable key to config.js.
6. Serve the project over HTTP from its root folder: python -m http.server 3000
7. Open http://localhost:3000 in your browser.

The private `config.js` file is excluded from Git using `.gitignore`. Only the Supabase publishable key should be used in the browser. Database access is controlled through Row Level Security.

Sample Data
The database contains eight sample workshop listings across pottery and painting categories. Prices and stock quantities are for demonstration only.

Limitations
This version is a storefront prototype. It does not process payments, create real bookings, or verify live workshop availability.
