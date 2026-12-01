import { getProductById } from "./CatalogModel.js";

export function useDetail(productId) {
  const [product, setProduct] = React.useState(null);
  const [status, setStatus] = React.useState("loading");
  const [error, setError] = React.useState("");

  const loadProduct = React.useCallback(async () => {
    if (!productId) {
      setProduct(null);
      setStatus("empty");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      const result = await getProductById(productId);
      setProduct(result);
      setStatus(result ? "ready" : "empty");
    } catch (err) {
      setError(err.message || "Could not load this workshop.");
      setStatus("error");
    }
  }, [productId]);

  React.useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  return { product, status, error, retry: loadProduct };
}