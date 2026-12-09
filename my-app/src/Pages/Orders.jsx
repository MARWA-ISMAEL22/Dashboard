import { useState } from "react";

export default function Orders({ orders = [] }) {
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [statusOverrides, setStatusOverrides] = useState({});

  const statusClass = (status) => `badge badge-${status.toLowerCase()}`;

  const statusOptions = ["Pending", "Shipped", "Delivered", "Cancelled"];
  const displayedOrders = orders.map((order) => ({
    ...order,
    status: statusOverrides[order.id] ?? order.status,
  }));
  const statuses = [
    "All",
    ...new Set(displayedOrders.map((order) => order.status)),
  ];
  const filteredOrders =
    selectedStatus === "All"
      ? displayedOrders
      : displayedOrders.filter((order) => order.status === selectedStatus);
  const selectedOrder = displayedOrders.find(
    (order) => order.id === selectedOrderId,
  );

  const changeOrderStatus = (status) => {
    setStatusOverrides((currentOverrides) => ({
      ...currentOverrides,
      [selectedOrderId]: status,
    }));
  };

  return (
    <div className="page">
      <h1>Orders</h1>

      <div className="toolbar" aria-label="Filter orders by status">
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            className={`chip ${selectedStatus === status ? "active" : ""}`}
            onClick={() => setSelectedStatus(status)}
            aria-pressed={selectedStatus === status}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="split">
        <table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr
                key={order.id}
                className={selectedOrderId === order.id ? "selected" : ""}
                onClick={() => setSelectedOrderId(order.id)}
              >
                <td>#{order.id}</td>
                <td>{order.customer}</td>
                <td>
                  <span className={statusClass(order.status)}>
                    {order.status}
                  </span>
                </td>
                <td>${order.total}</td>
                <td>{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {selectedOrder && (
          <aside className="details">
            <h2>Order #{selectedOrder.id}</h2>

            <p>
              <strong>Customer:</strong> {selectedOrder.customer}
            </p>
            <p>
              <strong>Date:</strong> {selectedOrder.date}
            </p>

            <h3>Items</h3>
            <ul>
              {selectedOrder.items.map((item, index) => (
                <li key={`${item.name}-${index}`}>
                  {item.name} — Qty: {item.qty} — ${item.price}
                </li>
              ))}
            </ul>

            <p className="total">Total: ${selectedOrder.total}</p>

            <label htmlFor="order-status">
              <strong>Status</strong>
            </label>
            <select
              id="order-status"
              className="select"
              value={selectedOrder.status}
              onChange={(event) => changeOrderStatus(event.target.value)}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="close-btn"
              onClick={() => setSelectedOrderId(null)}
            >
              Close
            </button>
          </aside>
        )}
      </div>

      {filteredOrders.length === 0 && (
        <p className="muted">No orders available for this status.</p>
      )}
    </div>
  );
}
