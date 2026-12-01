
import { useDetail } from "./DetailViewModel.js";

export default function Detail({ productId, onBack }) {
  const detail = useDetail(productId);
  const h = React.createElement;

  let content;

  if (detail.status === "loading") {
    content = h("p", { className: "status" }, "Loading workshop details...");
  } else if (detail.status === "error") {
    content = h(
      "section",
      { className: "status" },
      h("p", null, "We couldn't load this workshop."),
      h("p", null, detail.error),
      h("button", {
        className: "primary-button",
        onClick: detail.retry
      }, "Retry")
    );
  } else if (detail.status === "empty") {
    content = h(
      "section",
      { className: "status" },
      h("h2", null, "Workshop not found"),
      h("p", null, "This workshop may no longer exist or the link is incorrect.")
    );
  } else if (detail.status === "ready") {
    const product = detail.product;

    content = h(
      "article",
      { className: "product-card" },
      h("p", null, product.category),
      h("h1", null, product.name),
      h("p", null, product.description),
      h("p", null, h("strong", null, "Studio: "), product.provider_name),
      h("p", null, h("strong", null, "Location: "), product.location),
      h("p", null, h("strong", null, "Duration: "), `${product.duration_minutes} minutes`),
      h("h2", null, `₱${Number(product.price).toLocaleString("en-PH")}`),
      h("p", null, `Original price: ₱${Number(product.original_price).toLocaleString("en-PH")}`),
      h(
        "p",
        null,
        product.stock > 0
          ? `${product.stock} demo slot(s) shown`
          : "This workshop is sold out."
      )
    );
  }

  return h(
    "main",
    { className: "container" },
    h("button", { onClick: onBack }, "← Back to workshops"),
    content
  );
}
