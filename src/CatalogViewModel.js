
import { getProducts } from "./CatalogModel.js";

export function useCatalog() {
  const [products, setProducts] = React.useState([]);
  const [search, setSearch] = React.useState("");
  const [appliedSearch, setAppliedSearch] = React.useState("");
  const [status, setStatus] = React.useState("loading");
  const [error, setError] = React.useState("");

  const loadProducts = React.useCallback(async (term = "") => {
    setStatus("loading");
    setError("");

    try {
      const rows = await getProducts(term);

      // The one computed field required by the assignment.
      const viewProducts = rows.map(product => ({
        ...product,
        stockStatus:
          product.stock === 0
            ? "Sold out"
            : product.stock <= 2
              ? "Low stock"
              : "Available"
      }));

      setProducts(viewProducts);
      setAppliedSearch(term);
      setStatus(viewProducts.length === 0 ? "empty" : "ready");
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setStatus("error");
    }
  }, []);

  React.useEffect(() => {
    loadProducts("");
  }, [loadProducts]);

  function searchWorkshops() {
    loadProducts(search);
  }

  function retry() {
    loadProducts(appliedSearch);
  }

  return {
    products,
    search,
    setSearch,
    status,
    error,
    searchWorkshops,
    retry
  };
}
