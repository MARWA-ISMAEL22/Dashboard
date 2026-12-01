import { useEffect, useState } from "react";
import "./App.css";
import SideBar from "./Components/SideBar";
import Dashboard from "./Pages/Dashboard";
import Orders from "./Pages/Orders";
import Products from "./Pages/Products";

function App() {
  const [page, setPage] = useState("dashboard");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const ProductsRes = await fetch("../public/api/proudcts.json");
        const OrdersRes = await fetch("../public/api/orders.json");
        if (!ProductsRes.ok || !OrdersRes.ok) {
          throw new Error("Request faild");
        }
        setProducts(await ProductsRes.json());
        setOrders(await OrdersRes.json());
      } catch (err) {
        console.error(err);
        setError("could not get data");
      }
      setLoading(false);
    }
    loadData();
  }, []);

  let content = <Dashboard products={products} orders={orders}/>;

  if (page === "orders") content = <Orders orders={orders} />;
  if (page === "products") content = <Products products={products} />;
  if (error) content = <p className="message error">{error}</p>;
  if (loading) content = <p className="message">Loading...</p>;
  return (
    <div className="app">
      <SideBar page={page} setPage={setPage} />
      <main className="main">{content}</main>
    </div>
  );
}

export default App;
