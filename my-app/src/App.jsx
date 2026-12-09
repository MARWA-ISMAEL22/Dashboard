import { useEffect, useState } from "react";
import "./App.css";
import "./responsive.css";
import SideBar from "./Components/SideBar";
import Dashboard from "./Pages/Dashboard";
import Orders from "./Pages/Orders";
import Products from "./Pages/Products";
import Customers from "./Pages/Customers";

function App() {
  const [page, setPage] = useState("dashboard");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const ProductsRes = await fetch(
          `${import.meta.env.BASE_URL}api/proudcts.json`,
        );
        const OrdersRes = await fetch(
          `${import.meta.env.BASE_URL}api/orders.json`,
        );
        if (!ProductsRes.ok || !OrdersRes.ok) {
          throw new Error("Request faild");
        }
        setProducts(await ProductsRes.json());
        setOrders(await OrdersRes.json());
      } catch (err) {
        console.error(err);
        setError("Could not get data");
      }
      setLoading(false);
    }
    loadData();
  }, []);

  let content = <Dashboard products={products} orders={orders} />;

  if (page === "orders") content = <Orders orders={orders} />;
  if (page === "products") content = <Products products={products} />;
  if (page === "customers") content = <Customers orders={orders} />;
  if (error) content = <p className="message error">{error}</p>;
  if (loading)
    content = (
      <p className="message loading-message">
        <span className="loader" /> Loading...
      </p>
    );

  const pageTitles = {
    dashboard: "Dashboard",
    products: "Products",
    orders: "Orders",
    customers: "Customers",
  };

  return (
    <div className="app">
      <SideBar page={page} setPage={setPage} />
      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Shop management</p>
            <p className="topbar-title">{pageTitles[page]}</p>
          </div>
        </header>
        <div className="page-content">{content}</div>
      </main>
    </div>
  );
}

export default App;
