
import { useCatalog } from "./CatalogViewModel.js";

export default function Catalog({ onOpenProduct }) {
  const catalog = useCatalog();
  const h = React.createElement;

  const searchForm = h(
    "form",
    {
      onSubmit: event => {
        event.preventDefault();
        catalog.searchWorkshops();
      }
    },
    h("label", { htmlFor: "workshop-search" }, "Search workshops"),
    h("input", {
      id: "workshop-search",
      type: "search",
      placeholder: "Try pottery or painting...",
      value: catalog.search,
      onChange: event => catalog.setSearch(event.target.value)
    }),
    h("button", { className: "primary-button", type: "submit" }, "Search")
  );

  let results;

  if (catalog.status === "loading") {
    results = h("p", null, "Loading workshops...");
  } else if (catalog.status === "error") {
    results = h(
      "div",
      null,
      h("p", null, "We couldn't load the workshops."),
      h("p", null, catalog.error),
      h("button", {
        className: "primary-button",
        onClick: catalog.retry
      }, "Retry")
    );
  } else if (catalog.status === "empty") {
    results = h(
      "div",
      null,
      h(
        "p",
        null,
        `No workshops found${catalog.search ? ` for "${catalog.search}".` : "."}`
      ),
      h("button", {
        className: "primary-button",
        onClick: catalog.retry
      }, "Try again")
    );
  } else if (catalog.status === "ready") {
    results = h(
      React.Fragment,
      null,
      h(
        "p",
        null,
        `Showing ${catalog.products.length} workshop(s)${catalog.search ? ` for "${catalog.search}"` : ""}.`
      ),
      h(
        "div",
        { className: "grid" },
        catalog.products.map(product =>
          h(
            "article",
            { className: "product-card", key: product.id },
            h("p", null, product.category),
            h("h3", null, product.name),
            h("p", null, product.provider_name),
            h("p", null, product.location),
            h("p", null, `${product.duration_minutes} minutes`),
            h(
              "p",
              null,
              h(
                "strong",
                null,
                `₱${Number(product.price).toLocaleString("en-PH")}`
              ),
              " ",
              h(
                "del",
                null,
                `₱${Number(product.original_price).toLocaleString("en-PH")}`
              )
            ),
            h("p", null, product.stockStatus),
            product.stock === 0
              ? h("button", {
                  className: "primary-button",
                  disabled: true
                }, "Sold out")
              : h("button", {
                  className: "primary-button",
                  onClick: () => onOpenProduct(product.id)
                }, "View details")
          )
        )
      )
    );
  }

  return h(
    "main",
    { className: "container" },
    h(
      "section",
      { className: "hero" },
      h("h1", null, "Find your next creative experience."),
      h("p", null, "Discover workshops with better prices through SlotDrop.")
    ),
    h(
      "section",
      null,
      h("h2", null, "Browse workshops"),
      searchForm
    ),
    h(
      "section",
      { className: "status", "aria-live": "polite" },
      results
    )
  );
}
