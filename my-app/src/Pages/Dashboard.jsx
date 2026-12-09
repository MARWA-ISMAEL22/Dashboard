import BarChart from "../Components/BarChart";
import StateCard from "../Components/StateCard";
import {
  CircleDollarSign,
  ShoppingBag,
  Clock3,
  PackageMinus,
} from "lucide-react";

function Dashboard({ products, orders }) {
  const filteredOrders = orders.filter((order) => order.status !== "Cancelled");
  const revenu = filteredOrders.reduce((sum, order) => sum + order.total, 0);
  const pending = orders.filter((order) => order.status === "Pending");
  const lowStock = products.filter((product) => product.stock < 10);
  const statuses = ["Pending", "Shipped", "Delivered", "Cancelled"];
  const ordersByStatus = statuses.map((status) => ({
    label: status,
    value: orders.filter((order) => order.status === status).length,
  }));

  const categories = ["Electronics", "Clothing", "Home", "Beauty"];
  const ordersByCategory = categories.map((category) => ({
    label: category,
    value: products.filter((product) => product.category === category).length,
  }));

  // Create the last 7-day range relative to the latest order date.
  const latestOrderDate = filteredOrders.reduce(
    (latest, order) => (order.date > latest ? order.date : latest),
    filteredOrders[0]?.date ?? new Date().toISOString().split("T")[0],
  );
  const anchorDate = new Date(`${latestOrderDate.slice(0, 10)}T00:00:00`);
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(anchorDate);
    date.setDate(anchorDate.getDate() - (6 - i));
    return date.toISOString().split("T")[0];
  });

  const revenueByDate = last7Days.map((date) => {
    const dayRevenue = filteredOrders
      .filter((order) => order.date.split("T")[0] === date)
      .reduce((sum, order) => sum + order.total, 0);

    return {
      label: date.slice(5),
      value: dayRevenue,
    };
  });

  const maxRevenue = Math.max(...revenueByDate.map((item) => item.value), 1);

  return (
    <div className="page">
      {/* <h1>Dashboard</h1> */}
      <div className="stat-grid">
        <StateCard
          label="Revenu"
          value={revenu}
          icon={CircleDollarSign}
          tone="orange"
        />
        <StateCard
          label="Orders"
          value={orders.length}
          icon={ShoppingBag}
          tone="blue"
        />
        <StateCard
          label="Pending Orders"
          value={pending.length}
          icon={Clock3}
          tone="amber"
        />
        <StateCard
          label="Low stock"
          value={lowStock.length}
          icon={PackageMinus}
          tone="red"
        />
      </div>
      <div className="chart-grid">
        <BarChart
          title="orders by status"
          data={ordersByStatus}
          total={orders.length}
        />
        <BarChart
          title="products by category"
          data={ordersByCategory}
          total={products.length}
        />
        <BarChart
          title="Revenue last 7 days"
          data={revenueByDate}
          total={maxRevenue}
          valuePrefix="$"
          layout="line"
        />
      </div>
    </div>
  );
}

export default Dashboard;
