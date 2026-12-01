
export default function Home({ onBrowse }) {
  const h = React.createElement;

  return h(
    "main",
    { className: "container" },
    h(
      "section",
      { className: "hero" },
      h("p", null, "EMPTY SLOT, BETTER PRICE."),
      h("h1", null, "Make room for your next creative adventure."),
      h(
        "p",
        null,
        "Discover pottery and painting workshops at special demo prices through SlotDrop."
      ),
      h("button", {
        className: "primary-button",
        onClick: onBrowse
      }, "Browse workshops")
    ),
    h(
      "section",
      null,
      h("h2", null, "Featured workshops"),
      h(
        "div",
        { className: "grid" },
        h(
          "article",
          { className: "product-card" },
          h("h3", null, "Mug-making + Painting"),
          h("p", null, "Laro Ceramics"),
          h("p", null, "₱2,700")
        ),
        h(
          "article",
          { className: "product-card" },
          h("h3", null, "Free Form Pottery + Paint"),
          h("p", null, "Bumi & Ashe"),
          h("p", null, "₱2,880")
        ),
        h(
          "article",
          { className: "product-card" },
          h("h3", null, "Open Painting Session"),
          h("p", null, "Sip & Gogh"),
          h("p", null, "₱1,260")
        )
      )
    )
  );
}
