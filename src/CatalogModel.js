
import {
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
} from "../config.js";

const PRODUCTS_URL = `${SUPABASE_URL}/rest/v1/products`;

async function requestProducts(parameters) {
  const url = `${PRODUCTS_URL}?${parameters.toString()}`;

  const response = await fetch(url, {
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY
    }
  });

  if (!response.ok) {
    throw new Error(`Could not load workshops (${response.status}).`);
  }

  return response.json();
}

// Retrieve workshops, optionally narrowed by search.
export async function getProducts(search = "") {
  const parameters = new URLSearchParams({
    select: "id,sku,name,category,description,provider_name,location,price,original_price,duration_minutes,stock",
    order: "name"
  });

  if (search.trim()) {
    parameters.set("name", `ilike.*${search.trim()}*`);
  }

  return requestProducts(parameters);
}

// Retrieve one workshop using its database ID.
export async function getProductById(id) {
  const parameters = new URLSearchParams({
    select: "*",
    id: `eq.${id}`
  });

  const rows = await requestProducts(parameters);
  return rows.length > 0 ? rows[0] : null;
}
