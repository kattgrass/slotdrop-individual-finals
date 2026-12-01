
import Home from "./src/Home.js";
import Catalog from "./src/Catalog.js";
import Detail from "./src/Detail.js";

function App() {
  const [screen, setScreen] = React.useState("home");
  const [selectedProductId, setSelectedProductId] = React.useState(null);

  function openProduct(id) {
    setSelectedProductId(id);
    setScreen("detail");
  }

  function goBack() {
    setScreen("catalog");
  }

  return (
    <>
      <header>
        <nav className="container">
          <span className="logo">SlotDrop.</span>
          <button onClick={() => setScreen("home")}>Home</button>
          <button onClick={() => setScreen("catalog")}>Browse</button>
        </nav>
      </header>

      {screen === "home" && (
        <Home onBrowse={() => setScreen("catalog")} />
      )}

      {screen === "catalog" && (
        <Catalog onOpenProduct={openProduct} />
      )}

      {screen === "detail" && (
        <Detail productId={selectedProductId} onBack={goBack} />
      )}

      <footer className="container">
        <p>SlotDrop — Sample storefront for ITMGT 45.03.</p>
        <p>Workshop listings and inventory are simulated demo data.</p>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
