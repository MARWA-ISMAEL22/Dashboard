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
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState("");

  useEffect(() => {
    async function loadData() {
      const ProductsRes = await fetch("../public/api/proudcts.json");
      const OrdersRes = await fetch("../public/api/orders.json");
      setProducts(await ProductsRes.json());
      setOrders(await OrdersRes.json());
    }
    loadData()
  }, []);

  let content = <Dashboard />;

  if (page === "orders") content = <Orders orders={orders} />;
  if (page === "products") content = <Products products={products} />;

  return (
    <div className="app">
      <SideBar page={page} setPage={setPage} />
      <main className="main">{content}</main>
    </div>
  );
}

export default App;
